import React from 'react';
import { FaLock } from 'react-icons/fa';
import Button from '../Button';

const ROWS: {
  encounterId: string;
  patientHash: string;
  admissionTs: string;
  hospitalId: string;
  countryIso: string;
  icd10Primary: string;
  losDays: string;
  readmit90d: boolean;
  totalChargeUsd: string;
}[] = [
  {
    encounterId: 'ENC-00481920',
    patientHash: 'a8f3c2d91...',
    admissionTs: '2026-01-03 08:14:22',
    hospitalId: 'HSP-DE-0042',
    countryIso: 'DEU',
    icd10Primary: 'I21.0',
    losDays: '4.50',
    readmit90d: false,
    totalChargeUsd: '12,840.00',
  },
  {
    encounterId: 'ENC-00481921',
    patientHash: 'b7e2a1c84...',
    admissionTs: '2026-01-03 09:02:11',
    hospitalId: 'HSP-US-1187',
    countryIso: 'USA',
    icd10Primary: 'J18.9',
    losDays: '2.00',
    readmit90d: false,
    totalChargeUsd: '8,310.50',
  },
  {
    encounterId: 'ENC-00481922',
    patientHash: 'c4d9f7b22...',
    admissionTs: '2026-01-03 10:45:08',
    hospitalId: 'HSP-JP-0281',
    countryIso: 'JPN',
    icd10Primary: 'K80.2',
    losDays: '3.25',
    readmit90d: false,
    totalChargeUsd: '6,720.00',
  },
  {
    encounterId: 'ENC-00481923',
    patientHash: 'd1a8e573...',
    admissionTs: '2026-01-03 11:30:44',
    hospitalId: 'HSP-GB-0094',
    countryIso: 'GBR',
    icd10Primary: 'N18.3',
    losDays: '7.00',
    readmit90d: true,
    totalChargeUsd: '19,480.00',
  },
  {
    encounterId: 'ENC-00481924',
    patientHash: 'e9c3b6a11...',
    admissionTs: '2026-01-03 13:18:55',
    hospitalId: 'HSP-FR-0033',
    countryIso: 'FRA',
    icd10Primary: 'E11.9',
    losDays: '1.00',
    readmit90d: false,
    totalChargeUsd: '3,100.00',
  },
  {
    encounterId: 'ENC-00481925',
    patientHash: 'f2d7e9c44...',
    admissionTs: '2026-01-03 14:55:22',
    hospitalId: 'HSP-AU-0512',
    countryIso: 'AUS',
    icd10Primary: 'S72.0',
    losDays: '8.75',
    readmit90d: false,
    totalChargeUsd: '24,900.00',
  },
  {
    encounterId: 'ENC-00481926',
    patientHash: 'g5f1c8b77...',
    admissionTs: '2026-01-03 16:00:01',
    hospitalId: 'HSP-CA-0228',
    countryIso: 'CAN',
    icd10Primary: 'I63.4',
    losDays: '5.50',
    readmit90d: true,
    totalChargeUsd: '31,200.00',
  },
  {
    encounterId: 'ENC-00481927',
    patientHash: 'h8a4d2e66...',
    admissionTs: '2026-01-03 17:42:19',
    hospitalId: 'HSP-BR-0091',
    countryIso: 'BRA',
    icd10Primary: 'A90',
    losDays: '3.00',
    readmit90d: false,
    totalChargeUsd: '4,550.00',
  },
  {
    encounterId: 'ENC-00481928',
    patientHash: 'i3b6f9a55...',
    admissionTs: '2026-01-03 18:11:37',
    hospitalId: 'HSP-IN-0774',
    countryIso: 'IND',
    icd10Primary: 'O60',
    losDays: '2.00',
    readmit90d: false,
    totalChargeUsd: '1,820.00',
  },
  {
    encounterId: 'ENC-00481929',
    patientHash: 'j7c1e4b33...',
    admissionTs: '2026-01-03 19:29:05',
    hospitalId: 'HSP-ZA-0044',
    countryIso: 'ZAF',
    icd10Primary: 'B20',
    losDays: '14.00',
    readmit90d: false,
    totalChargeUsd: '2,240.00',
  },
  {
    encounterId: 'ENC-00481930',
    patientHash: 'k9d2f8c22...',
    admissionTs: '2026-01-03 20:00:44',
    hospitalId: 'HSP-US-0330',
    countryIso: 'USA',
    icd10Primary: 'C34.1',
    losDays: '12.00',
    readmit90d: true,
    totalChargeUsd: '48,720.00',
  },
  {
    encounterId: 'ENC-00481931',
    patientHash: 'l2e7a1d11...',
    admissionTs: '2026-01-03 21:14:09',
    hospitalId: 'HSP-KR-0119',
    countryIso: 'KOR',
    icd10Primary: 'M54.5',
    losDays: '1.00',
    readmit90d: false,
    totalChargeUsd: '2,960.00',
  },
  {
    encounterId: 'ENC-00481932',
    patientHash: 'm5f3b9e00...',
    admissionTs: '2026-01-03 22:07:31',
    hospitalId: 'HSP-MX-0068',
    countryIso: 'MEX',
    icd10Primary: 'G35',
    losDays: '9.00',
    readmit90d: false,
    totalChargeUsd: '7,650.00',
  },
  {
    encounterId: 'ENC-00481933',
    patientHash: 'n8g4c7a99...',
    admissionTs: '2026-01-03 23:55:48',
    hospitalId: 'HSP-IT-0204',
    countryIso: 'ITA',
    icd10Primary: 'I50.0',
    losDays: '6.00',
    readmit90d: true,
    totalChargeUsd: '16,400.00',
  },
];

const RecordsTable = () => {
  return (
    <>
      <div className="border border-gray-300">
        <div className="flex justify-between items-center bg-white p-2">
          <p className="text-xs text-gray-500">
            Showing rows 1-13 of 48,204,771 · 62 columns · Sample partition 2026-01
          </p>
          <div className="flex gap-x-2">
            <Button onClick={() => {}} style="neutral-outlined" className="py-0!">
              Filter
            </Button>
            <Button onClick={() => {}} style="neutral-outlined">
              Columns
            </Button>
            <Button onClick={() => {}} style="neutral-outlined">
              Copy
            </Button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-y-auto border border-gray-200">
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0 z-10 bg-black">
              <tr>
                {[
                  '#',
                  'ENCOUNTER_ID',
                  'PATIENT_HASH',
                  'ADMISSION_TS',
                  'HOSPITAL_ID',
                  'COUNTRY_ISO',
                  'ICD10_PRIMARY',
                  'LOS_DAYS',
                  'READMIT_90D',
                  'TOTAL_CHARGE_USD',
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-3 py-2 text-[10px] tracking-wide text-gray-50 font-medium whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr
                  key={r.encounterId}
                  className="border-b bg-white border-b-gray-200 hover:bg-gray-50"
                >
                  <td className="px-3 py-2 text-gray-400">{i + 1}</td>
                  <td className="px-3 py-2 text-blue-600 whitespace-nowrap">{r.encounterId}</td>
                  <td className="px-3 py-2 text-gray-500 whitespace-nowrap">{r.patientHash}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.admissionTs}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.hospitalId}</td>
                  <td className="px-3 py-2">{r.countryIso}</td>
                  <td className="px-3 py-2 text-blue-600">{r.icd10Primary}</td>
                  <td className="px-3 py-2">{r.losDays}</td>
                  <td className="px-3 py-2">{r.readmit90d ? 'true' : 'false'}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.totalChargeUsd}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="w-full flex items-center justify-center gap-x-2 py-3 text-xs text-gray-500 bg-gray-50 hover:bg-gray-100 border-t border-gray-200">
            <FaLock className="text-[10px]" />
            Load full dataset preview · 48M rows available
          </button>
        </div>
      </div>
    </>
  );
};

export default RecordsTable;
