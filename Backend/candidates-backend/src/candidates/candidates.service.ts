import { Injectable, BadRequestException } from '@nestjs/common';
import * as XLSX from 'xlsx';

@Injectable()
export class CandidatesService {
  processExcelAndCombine(body: { name: string; surname: string }, buffer: Buffer) {
    try {
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const rows: any[] = XLSX.utils.sheet_to_json(sheet, { defval: null, header: 1 });

      if (!rows || rows.length === 0) {
        throw new BadRequestException('Empty excel file');
      }

      let dataRow: any[] = [];
      const firstRow = rows[0];
      if (rows.length >= 2 && firstRow.some((c: any) => typeof c === 'string' && /seniority|years|availability/i.test(c))) {
        dataRow = rows[1];
      } else {
        dataRow = rows[0];
      }

      const headersRow = (rows.length >=2 && firstRow) ? firstRow.map((h:any)=> (h||'').toString().toLowerCase()) : null;

      let seniority: string | undefined;
      let years: number | undefined;
      let availability: boolean | undefined;

      if (headersRow) {
        const idxSen = headersRow.findIndex((h:string) => /seniority/.test(h));
        const idxYears = headersRow.findIndex((h:string) => /year/.test(h));
        const idxAvail = headersRow.findIndex((h:string) => /avail/i.test(h));

        if (idxSen >= 0) seniority = dataRow[idxSen];
        if (idxYears >= 0) years = Number(dataRow[idxYears]);
        if (idxAvail >= 0) {
          const v = dataRow[idxAvail];
          availability = (v === true || v === 'true' || v === 'TRUE' || v === 1 || v === '1' || v === 'yes');
        }
      }

      if (seniority === undefined) seniority = dataRow[0];
      if (years === undefined) years = Number(dataRow[1]);
      if (availability === undefined) {
        const v = dataRow[2];
        availability = (v === true || v === 'true' || v === 'TRUE' || v === 1 || v === '1' || v === 'yes');
      }

      const result = {
        name: body.name,
        surname: body.surname,
        seniority: (seniority || '').toString(),
        years: Number.isFinite(years) ? Number(years) : null,
        availability: Boolean(availability),
      };

      return result;
    } catch (err) {
      throw new BadRequestException('Error parsing excel: ' + (err.message || err.toString()));
    }
  }
}
