import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import * as pdfjsLib from 'pdfjs-dist';
import * as XLSX from 'xlsx';
import * as mammoth from 'mammoth';

(pdfjsLib as any).GlobalWorkerOptions.workerSrc =
  `${document.baseURI}pdfjs/pdf.worker.min.mjs`;

// (pdfjsLib as any).GlobalWorkerOptions.workerSrc =
//   '/estTestA/pdfjs/pdf.worker.min.mjs';

@Injectable({
  providedIn: 'root'
})
export class FileExtractorService {

  
  // EXTRACT FILE
  

  extractFile(
    file: File
  ): Observable<string> {

    return from(
      this.extract(file)
    );
  }

  
  // MAIN EXTRACT METHOD
  

  private async extract(
    file: File
  ): Promise<string> {

    const extension =
      file.name
        .split('.')
        .pop()
        ?.toLowerCase();

    switch (extension) {

      
      // TEXT FILES
      

      case 'txt':
      case 'csv':
      case 'json':
      case 'xml':
      case 'html':
      case 'md':

        return this.readText(
          file
        );

      
      // PDF FILE
      

      case 'pdf':

        return this.readPdf(
          file
        );

      
      // DOCX FILE
      

      case 'docx':

        return this.readDocx(
          file
        );

      
      // EXCEL FILE
      

      case 'xls':
      case 'xlsx':

        return this.readExcel(
          file
        );

      
      // UNSUPPORTED FILE
      

      default:

        throw new Error(

          `Unsupported File Type : ${extension}`

        );
    }
  }

  
  // READ TEXT FILE
  

  private readText(
    file: File
  ): Promise<string> {

    return new Promise(

      (
        resolve,
        reject
      ) => {

        const reader =
          new FileReader();

        // SUCCESS

        reader.onload =
          () => {

            resolve(
              reader.result as string
            );
          };

        // ERROR

        reader.onerror =
          reject;

        // READ FILE

        reader.readAsText(
          file
        );
      }
    );
  }

  
  // READ PDF FILE
  

  private async readPdf(
    file: File
  ): Promise<string> {

    try {

      // FILE BUFFER

      const buffer =
        await file.arrayBuffer();

      // LOAD PDF

      const loadingTask =
        pdfjsLib.getDocument({

          data: buffer
        });

      const pdf =
        await loadingTask.promise;

      let text = '';

      // LOOP ALL PAGES

      for (

        let pageNumber = 1;

        pageNumber <= pdf.numPages;

        pageNumber++

      ) {

        const page =
          await pdf.getPage(
            pageNumber
          );

        const content =
          await page.getTextContent();

        const pageText =
          content.items
            .map(
              (item: any) =>
                item.str
            )
            .join(' ');

        text +=
          pageText + '\n';
      }

      return text;

    } catch (error) {

      console.error(
        'PDF EXTRACTION ERROR:',
        error
      );

      throw error;
    }
  }

  
  // READ DOCX FILE
  

  private async readDocx(
    file: File
  ): Promise<string> {

    const buffer =
      await file.arrayBuffer();

    const result =
      await mammoth.extractRawText({

        arrayBuffer:
          buffer
      });

    return result.value;
  }

  
  // READ EXCEL FILE
  

  private async readExcel(
    file: File
  ): Promise<string> {

    const buffer =
      await file.arrayBuffer();

    const workbook =
      XLSX.read(
        buffer,
        {
          type: 'array'
        }
      );

    let output = '';

    // LOOP ALL SHEETS

    workbook.SheetNames.forEach(

      sheetName => {

        const sheet =
          workbook.Sheets[
            sheetName
          ];

        const data =
          XLSX.utils.sheet_to_json(
            sheet,
            {
              header: 1
            }
          );

        output +=
          `Sheet : ${sheetName}\n`;

        output +=
          JSON.stringify(
            data,
            null,
            2
          );

        output +=
          '\n\n';
      }
    );

    return output;
  }
}