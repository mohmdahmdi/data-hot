import { BadRequestException, Injectable } from '@nestjs/common';
import * as duckdb from 'duckdb';
import * as fs from 'fs';
import * as fsp from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import { randomUUID } from 'crypto';
import { StorageService } from '../storage/storage.service';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';

export interface InferredColumn {
  name: string;
  type: DataType;
}

export interface ConversionResult {
  parquetObjectKey: string;
  rawObjectKey: string;
  rowCount: number;
  fileSize: number;
  schema: InferredColumn[];
}

export interface PreviewResult {
  columns: InferredColumn[];
  rows: Record<string, unknown>[];
}

const SUPPORTED_EXTENSIONS = ['csv', 'json', 'jsonl', 'parquet'];

const DUCKDB_TYPE_MAP: Record<string, DataType> = {
  BIGINT: DataType.INT,
  HUGEINT: DataType.INT,
  UBIGINT: DataType.INT,
  INTEGER: DataType.INT,
  UINTEGER: DataType.INT,
  SMALLINT: DataType.INT,
  USMALLINT: DataType.INT,
  TINYINT: DataType.INT,
  UTINYINT: DataType.INT,
  DOUBLE: DataType.FLOAT,
  FLOAT: DataType.FLOAT,
  REAL: DataType.FLOAT,
  DECIMAL: DataType.FLOAT,
  BOOLEAN: DataType.BOOLEAN,
  VARCHAR: DataType.STRING,
};

function mapDuckType(duckType: string): DataType {
  const base = duckType.split('(')[0].trim().toUpperCase();
  return DUCKDB_TYPE_MAP[base] ?? DataType.STRING;
}

// DuckDB returns BIGINT/HUGEINT columns as native JS BigInt, and DATE/TIMESTAMP as Date —
// neither survives JSON.stringify / Nest's response serializer untouched.
function sanitize(value: unknown): unknown {
  if (typeof value === 'bigint') {
    return Number.isSafeInteger(Number(value)) ? Number(value) : value.toString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (Array.isArray(value)) {
    return value.map(sanitize);
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      out[key] = sanitize((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

const toPosix = (p: string) => p.replace(/\\/g, '/');

@Injectable()
export class ParquetService {
  private readonly db = new duckdb.Database(':memory:');

  constructor(private readonly storageService: StorageService) {}

  private all(con: duckdb.Connection, sql: string): Promise<Record<string, unknown>[]> {
    return new Promise((resolve, reject) => {
      con.all(sql, (err, rows) =>
        err ? reject(err) : resolve(sanitize(rows) as Record<string, unknown>[]),
      );
    });
  }

  private run(con: duckdb.Connection, sql: string): Promise<void> {
    return new Promise((resolve, reject) => {
      con.run(sql, (err) => (err ? reject(err) : resolve()));
    });
  }

  private sourceExpr(ext: string, localPath: string): string {
    const p = toPosix(localPath);
    if (ext === 'csv') return `read_csv_auto('${p}')`;
    if (ext === 'json' || ext === 'jsonl') return `read_json_auto('${p}')`;
    return `read_parquet('${p}')`;
  }

  async convertToParquet(params: {
    datasetId: string;
    versionNumber: string;
    buffer: Buffer;
    originalName: string;
  }): Promise<ConversionResult> {
    const { datasetId, versionNumber, buffer, originalName } = params;

    if (!buffer || buffer.length === 0) {
      throw new BadRequestException('Uploaded file is empty');
    }

    const ext = path.extname(originalName).toLowerCase().replace('.', '');
    if (!SUPPORTED_EXTENSIONS.includes(ext)) {
      throw new BadRequestException(
        `Unsupported file type ".${ext}". Accepted: ${SUPPORTED_EXTENSIONS.join(', ')}`,
      );
    }

    const rawUpload = await this.storageService.uploadFile(
      buffer,
      originalName,
      undefined,
      `datasets/${datasetId}/raw`,
    );

    const tmpId = randomUUID();
    const sourcePath = path.join(os.tmpdir(), `dh-${tmpId}-src.${ext}`);
    const parquetPath = path.join(os.tmpdir(), `dh-${tmpId}.parquet`);
    await fsp.writeFile(sourcePath, buffer);

    const con = this.db.connect();
    try {
      const source = this.sourceExpr(ext, sourcePath);

      let described: Record<string, unknown>[];
      try {
        described = await this.all(con, `DESCRIBE SELECT * FROM ${source}`);
      } catch (err) {
        throw new BadRequestException(`Could not parse file as .${ext}: ${(err as Error).message}`);
      }

      if (described.length === 0) {
        throw new BadRequestException('Could not infer any columns from the uploaded file');
      }

      if (ext === 'parquet') {
        await fsp.copyFile(sourcePath, parquetPath);
      } else {
        await this.run(
          con,
          `COPY (SELECT * FROM ${source}) TO '${toPosix(parquetPath)}' (FORMAT PARQUET)`,
        );
      }

      const countRes = await this.all(con, `SELECT count(*) as c FROM ${source}`);
      const rowCount = Number(countRes[0]?.c ?? 0);

      const schema: InferredColumn[] = described.map((d) => ({
        name: String(d.column_name),
        type: mapDuckType(String(d.column_type)),
      }));

      const parquetBuffer = await fsp.readFile(parquetPath);
      const versionUpload = await this.storageService.uploadFile(
        parquetBuffer,
        `${versionNumber}.parquet`,
        'application/octet-stream',
        `datasets/${datasetId}/versions`,
      );

      return {
        parquetObjectKey: versionUpload.objectName,
        rawObjectKey: rawUpload.objectName,
        rowCount,
        fileSize: parquetBuffer.length,
        schema,
      };
    } finally {
      await Promise.allSettled([fsp.unlink(sourcePath), fsp.unlink(parquetPath)]);
    }
  }

  async previewParquet(objectKey: string, limit = 50): Promise<PreviewResult> {
    const localPath = path.join(os.tmpdir(), `dh-${randomUUID()}-preview.parquet`);

    const objectStream = await this.storageService.getFile(objectKey);
    await new Promise<void>((resolve, reject) => {
      const writeStream = fs.createWriteStream(localPath);
      objectStream.on('error', reject);
      writeStream.on('error', reject);
      writeStream.on('finish', () => resolve());
      objectStream.pipe(writeStream);
    });

    const con = this.db.connect();
    try {
      const source = `read_parquet('${toPosix(localPath)}')`;
      const described = await this.all(con, `DESCRIBE SELECT * FROM ${source}`);
      const rows = await this.all(con, `SELECT * FROM ${source} LIMIT ${Number(limit) || 50}`);

      const columns: InferredColumn[] = described.map((d) => ({
        name: String(d.column_name),
        type: mapDuckType(String(d.column_type)),
      }));

      return { columns, rows };
    } finally {
      await fsp.unlink(localPath).catch(() => undefined);
    }
  }
}
