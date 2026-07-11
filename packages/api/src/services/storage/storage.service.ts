import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from 'minio';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly minioClient: Client;
  private readonly bucketName: string;

  constructor(private readonly configService: ConfigService) {
    this.bucketName = this.configService.get<string>('MINIO_BUCKET') || 'datasets';

    this.minioClient = new Client({
      endPoint: this.configService.get<string>('MINIO_ENDPOINT') || 'localhost',

      port: Number(this.configService.get<string>('MINIO_PORT') || 9000),

      useSSL: this.configService.get<string>('MINIO_USE_SSL') === 'true',

      accessKey: this.configService.get<string>('MINIO_ACCESS_KEY'),

      secretKey: this.configService.get<string>('MINIO_SECRET_KEY'),
    });
  }

  async onModuleInit() {
    await this.ensureBucket();
  }

  private async ensureBucket() {
    const exists = await this.minioClient.bucketExists(this.bucketName);

    if (!exists) {
      await this.minioClient.makeBucket(this.bucketName);
    }
  }
  async uploadFile(buffer: Buffer, originalName: string, contentType?: string, folder = '') {
    const fileId = randomUUID();

    const objectName = folder ? `${folder}/${fileId}-${originalName}` : `${fileId}-${originalName}`;

    await this.minioClient.putObject(this.bucketName, objectName, buffer, buffer.length, {
      'Content-Type': contentType || 'application/octet-stream',
    });

    return {
      bucket: this.bucketName,
      objectName,
      size: buffer.length,
    };
  }

  async getPresignedUrl(objectName: string, expirySeconds = 3600) {
    return this.minioClient.presignedGetObject(this.bucketName, objectName, expirySeconds);
  }

  async getFile(objectName: string) {
    return this.minioClient.getObject(this.bucketName, objectName);
  }

  async deleteFile(objectName: string) {
    await this.minioClient.removeObject(this.bucketName, objectName);
  }

  async exists(objectName: string) {
    try {
      await this.minioClient.statObject(this.bucketName, objectName);

      return true;
    } catch {
      return false;
    }
  }

  // async listFiles(prefix = ''): Promise<string[]> {
  //   const objects = this.minioClient.listObjects(this.bucketName, prefix, true);

  //   const files: string[] = [];

  //   for await (const object of objects) {
  //     if (object.name) {
  //       files.push(object.name);
  //     }
  //   }

  //   return files;
  // }

  // async deleteFolder(prefix: string) {
  //   const objects = this.minioClient.listObjects(this.bucketName, prefix, true);

  //   const keys: string[] = [];

  //   for await (const object of objects) {
  //     if (object.name) {
  //       keys.push(object.name);
  //     }
  //   }

  //   if (keys.length) {
  //     await this.minioClient.removeObjects(this.bucketName, keys);
  //   }
  // }
}
