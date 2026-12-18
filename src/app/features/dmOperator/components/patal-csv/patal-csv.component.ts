import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import * as XLSX from 'xlsx';
import * as Papa from 'papaparse';
import { dmOperatorPrivate } from '../../../../core/base/dmOperator-private-base.component';
@Component({
  selector: 'app-patal-csv',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patal-csv.component.html',
  styleUrls: ['./patal-csv.component.css']
})
export class PatalCsvComponent
  extends dmOperatorPrivate
  implements OnInit {

  // =========================================================
  // PATAL TYPES
  // =========================================================

  patalTypeName: any[] = [];


  // =========================================================
  // FORM
  // =========================================================

  applicantForm!: FormGroup;


  // =========================================================
  // FILE
  // =========================================================

  csvFile: File | null = null;
  csvFileName = '';
  isUploading = false;
  uploadCompleted = false;


  // =========================================================
  // PARSED ROWS
  // =========================================================

  csvRows: any[] = [];


  // =========================================================
  // REQUIRED COLUMNS
  // VALIDATION TEMPORARILY DISABLED
  // =========================================================

  requiredColumns = [
    'sno',
    'nature',
    'computerno',
    'fileno',
    'subject',
    'sentby',
    'senton',
    'receivedby',
    'receivedon',
    'remarks'
  ];
  patalForm: any;


  // =========================================================
  // INIT
  // =========================================================

  ngOnInit(): void {

    this.inisitilizeForm();

    this.loadPatalTypes();

  }


  // =========================================================
  // FORM INITIALIZATION
  // =========================================================

  inisitilizeForm(): void {

    this.applicantForm = this.fb.group({

      srNo: [''],
      nature: [''],
      computerNo: [''],
      fileNo: [''],
      subject: [''],
      sentBy: [''],
      sentOn: [''],
      receivedBy: [''],
      receivedOn: [''],
      remarks: [''],

      // VALIDATION TEMPORARILY DISABLED
       patalTypeId: ['', Validators.required]

     // patalTypeId: ['']

    });

  }


  // =========================================================
  // LOAD PATAL TYPES
  // =========================================================

  loadPatalTypes(): void {

    const payload = {
      procedureNo: 1,
      FilterNo: 1
    };

    this.apiCommonService
      .getWithGet(
        payload,
        {
          action: 'getFilterForAllRole'
        }
      )
      .subscribe({

        next: (res: any) => {

          console.log(
            'Patal Types:',
            res
          );

          this.patalTypeName =
            res?.data || [];

          this.applicantForm
            .get('patalTypeId')
            ?.setValue('');

        },

        error: () => {

          this.patalTypeName = [];

          this.toastr.error(
            'Failed to load Patal Types.'
          );

        }

      });

  }


  // =========================================================
  // FILE UPLOAD
  // =========================================================

  onFileUpload(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (!input.files?.length) {
      return;
    }

    const file =
      input.files[0];

    const extension =
      file.name
        .split('.')
        .pop()
        ?.toLowerCase();


    // =======================================================
    // FILE EXTENSION VALIDATION
    // KEEPING THIS VALIDATION
    // =======================================================

    const allowedExtensions = [
      'csv',
      'xls',
      'xlsx'
    ];

    if (
      !extension ||
      !allowedExtensions.includes(extension)
    ) {

      this.toastr.warning(
        'Only CSV, XLS and XLSX files are allowed.'
      );

      input.value = '';

      return;
    }


    // =======================================================
    // SET FILE
    // =======================================================

    this.csvFile = file;

    this.csvFileName = file.name;

    this.isUploading = true;

    this.uploadCompleted = false;

    this.csvRows = [];


    // =======================================================
    // PROCESSING TOAST
    // =======================================================

    const toast =
      this.toastr.info(
        'Please wait, file is being processed...',
        'Processing',
        {
          disableTimeOut: true,
          tapToDismiss: false,
          closeButton: false
        }
      );


    // =======================================================
    // CSV
    // =======================================================

    if (extension === 'csv') {

      this.parseCsvFile(
        file,
        toast
      );

      return;
    }


    // =======================================================
    // XLS / XLSX
    // =======================================================

    this.parseExcelFile(
      file,
      toast
    );

  }


  // =========================================================
  // CSV PARSER
  // =========================================================

  private parseCsvFile(
    file: File,
    toast: any
  ): void {

    Papa.parse(
      file,
      {

        header: true,

        skipEmptyLines: true,

        transformHeader: (
          header: string
        ) => this.normalizeKey(header),


        // ===================================================
        // COMPLETE
        // ===================================================

        complete: (
          result: Papa.ParseResult<any>
        ) => {

          this.toastr.clear(
            toast.toastId
          );

          this.isUploading = false;


          // =================================================
          // VALIDATION TEMPORARILY DISABLED
          // =================================================

          this.processUploadedRows(
            result.data as any[]
          );

        },


        // ===================================================
        // ERROR
        // ===================================================

        error: (
          error: any
        ) => {

          this.toastr.clear(
            toast.toastId
          );

          this.isUploading = false;

          this.uploadCompleted = false;

          console.error(
            'CSV ERROR:',
            error
          );

          this.toastr.error(
            'Unable to read CSV file.'
          );

        }

      }
    );

  }


  // =========================================================
  // EXCEL PARSER
  // =========================================================

  private parseExcelFile(
    file: File,
    toast: any
  ): void {

    const reader =
      new FileReader();


    reader.onload = (
      e: ProgressEvent<FileReader>
    ) => {

      try {

        const arrayBuffer =
          e.target?.result;


        if (!arrayBuffer) {

          throw new Error(
            'Unable to read Excel file.'
          );

        }


        // ===================================================
        // READ WORKBOOK
        // ===================================================

        const workbook =
          XLSX.read(
            arrayBuffer,
            {
              type: 'array',
              cellDates: true
            }
          );


        // ===================================================
        // SHEET CHECK
        // ===================================================

        if (
          !workbook.SheetNames.length
        ) {

          throw new Error(
            'Excel file does not contain any sheet.'
          );

        }


        // ===================================================
        // FIRST SHEET
        // ===================================================

        const worksheet =
          workbook.Sheets[
            workbook.SheetNames[0]
          ];


        // ===================================================
        // CONVERT EXCEL TO JSON
        // ===================================================

        const rows =
          XLSX.utils.sheet_to_json(
            worksheet,
            {
              defval: '',
              raw: false
            }
          );


        this.toastr.clear(
          toast.toastId
        );

        this.isUploading = false;


        // ===================================================
        // VALIDATION TEMPORARILY DISABLED
        // IMPORTANT: DO NOT COMMENT THIS
        // ===================================================

        this.processUploadedRows(
          rows as any[]
        );

      }
      catch (error) {

        this.toastr.clear(
          toast.toastId
        );

        this.isUploading = false;

        this.uploadCompleted = false;

        console.error(
          'EXCEL ERROR:',
          error
        );

        this.toastr.error(
          'Unable to read Excel file.'
        );

      }

    };


    // =======================================================
    // FILE READER ERROR
    // =======================================================

    reader.onerror = () => {

      this.toastr.clear(
        toast.toastId
      );

      this.isUploading = false;

      this.uploadCompleted = false;

      this.toastr.error(
        'Unable to read Excel file.'
      );

    };


    reader.readAsArrayBuffer(file);

  }


  // =========================================================
  // COMMON FILE PROCESSING
  // =========================================================

  private processUploadedRows(
    rows: any[]
  ): void {

    // =======================================================
    // EMPTY FILE CHECK
    // KEEPING BASIC CHECK
    // =======================================================

    if (
      !rows ||
      !rows.length
    ) {

      this.csvRows = [];

      this.uploadCompleted = false;

      this.toastr.error(
        'File is empty.'
      );

      return;
    }


    // =======================================================
    // NORMALIZE ROWS
    // =======================================================

    const normalizedRows =
      rows.map(
        (row: any) => {

          const newRow: any = {};

          Object.keys(row)
            .forEach(
              key => {

                newRow[
                  this.normalizeKey(key)
                ] = row[key];

              }
            );

          return newRow;

        }
      );


    console.log(
      'NORMALIZED ROWS:',
      normalizedRows
    );


    // =======================================================
    // VALIDATION TEMPORARILY DISABLED
    // =======================================================

    /*
    if (
      !this.validateCsv(
        normalizedRows
      )
    ) {

      this.csvRows = [];

      this.uploadCompleted = false;

      return;
    }
    */


    // =======================================================
    // DIRECTLY ACCEPT DATA
    // =======================================================

    this.csvRows =
      normalizedRows;

    this.uploadCompleted = true;


    this.toastr.success(
      `${this.csvRows.length} records loaded successfully.`,
      'Upload Complete'
    );

  }


  // =========================================================
  // NORMALIZE HEADER
  // =========================================================

  private normalizeKey(
    key: string
  ): string {

    return String(key ?? '')
      .trim()
      .replace(/\./g, '')
      .replace(/[\s_-]+/g, '')
      .toLowerCase();

  }



  // =========================================================
  // GET VALUE
  // =========================================================

  getValue(
    row: any,
    key: string
  ): string {

    const actualKey =
      Object.keys(row)
        .find(
          k =>
            this.normalizeKey(k) ===
            this.normalizeKey(key)
        );


    if (
      actualKey === undefined
    ) {

      return '';

    }


    return String(
      row[actualKey] ?? ''
    ).trim();

  }


  // =========================================================
  // POPULATE FORM DATA
  // =========================================================

  // populateForms(
  //   rows: any[]
  // ): void {

  //   const formData =
  //     new FormData();


  //   // =======================================================
  //   // FILE
  //   // =======================================================

  //   if (this.csvFile) {

  //     formData.append(
  //       'patalCsvFile',
  //       this.csvFile
  //     );

  //   }


  //   // =======================================================
  //   // DOCUMENT PATH
  //   // =======================================================

  //   formData.append(
  //     'patalDocumentPath',
  //     ''
  //   );


  //   // =======================================================
  //   // PATAL TYPE
  //   // =======================================================

  //   const patalTypeId =
  //     this.applicantForm
  //       .get('patalTypeId')
  //       ?.value;


  //   formData.append(
  //     'PatalTypeId',
  //     String(patalTypeId ?? '')
  //   );


  //   // =======================================================
  //   // RECORDS
  //   // =======================================================

  //   rows.forEach(
  //     (
  //       row,
  //       index
  //     ) => {

  //       formData.append(
  //         `Records[${index}].SrNo`,
  //         this.getValue(
  //           row,
  //           'sno'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].Nature`,
  //         this.getValue(
  //           row,
  //           'nature'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].ComputerNo`,
  //         this.getValue(
  //           row,
  //           'computerno'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].FileNo`,
  //         this.getValue(
  //           row,
  //           'fileno'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].Subject`,
  //         this.getValue(
  //           row,
  //           'subject'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].SentBy`,
  //         this.getValue(
  //           row,
  //           'sentby'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].SentOn`,
  //         this.getValue(
  //           row,
  //           'senton'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].ReceivedBy`,
  //         this.getValue(
  //           row,
  //           'receivedby'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].ReceivedOn`,
  //         this.getValue(
  //           row,
  //           'receivedon'
  //         )
  //       );


  //       formData.append(
  //         `Records[${index}].Remarks`,
  //         this.getValue(
  //           row,
  //           'remarks'
  //         )
  //       );

  //     }
  //   );


  //   // =======================================================
  //   // DEBUG
  //   // =======================================================

  //   for (
  //     const pair of formData.entries()
  //   ) {

  //     console.log(
  //       `${pair[0]} => ${pair[1]}`
  //     );

  //   }


  //   // =======================================================
  //   // API
  //   // =======================================================

  //   this.isUploading = true;


  //   this.dmOperatorService
  //     .postDataWithFileUsingFromFormData(
  //       formData,
  //       {
  //         action: 'patalCsvFile'
  //       }
  //     )
  //     .subscribe({

  //       next: (
  //         res: any
  //       ) => {

  //         this.isUploading = false;

  //         console.log(
  //           'API RESPONSE:',
  //           res
  //         );


  //         this.toastr.success(
  //           'File uploaded successfully.'
  //         );


  //         this.router.navigate([
  //           '/dmOperator/patalReport'
  //         ]);

  //       },


  //       error: (
  //         err: any
  //       ) => {

  //         this.isUploading = false;

  //         console.error(
  //           'API ERROR:',
  //           err
  //         );


  //         this.toastr.error(
  //           'File upload failed.'
  //         );

  //       }

  //     });

  // }
populateForms(): void {

  const formData =
    new FormData();

  // =========================================
  // ORIGINAL FILE
  // =========================================

  if (!this.csvFile) {

    this.toastr.warning(
      'Please select a file.'
    );

    return;
  }

  formData.append(
    'patalCsvFile',
    this.csvFile
  );

  // =========================================
  // PATAL TYPE
  // =========================================

  const patalTypeId =
    this.applicantForm
      .get('patalTypeId')
      ?.value;

  formData.append(
    'patalTypeId',
    String(
      patalTypeId ?? ''
    )
  );

  // =========================================
  // DO NOT APPEND RECORDS
  // =========================================

  this.isUploading = true;

  this.dmOperatorService
    .postDataWithFileUsingFromFormData(
      formData,
      {
        action: 'patalCsvFile'
      }
    )
    .subscribe({

      next: (res: any) => {

        this.isUploading = false;

        console.log(
          'API RESPONSE:',
          res
        );

        this.toastr.success(
          'File uploaded successfully. Records updated successfully.',
          'Upload Complete'
        );

        this.router.navigate([
          '/dmOperator/patalReport'
        ]);
      },

      error: (err: any) => {

        this.isUploading = false;

        console.error(
          'API ERROR:',
          err
        );

        this.toastr.error(
          err?.error?.message ??
          'File upload failed.'
        );
      }
    });
}

  // =========================================================
  // SUBMIT
  // =========================================================

  // submit(): void {

  //   // =======================================================
  //   // FILE / ROW VALIDATION TEMPORARILY DISABLED
  //   // =======================================================

  //   /*
  //   if (
  //     !this.csvFile ||
  //     !this.csvRows.length
  //   ) {

  //     this.toastr.warning(
  //       'Please upload a CSV or Excel file.'
  //     );

  //     return;
  //   }
  //   */


  //   // =======================================================
  //   // PATAL TYPE VALIDATION TEMPORARILY DISABLED
  //   // =======================================================

  //   /*
  //   const patalTypeControl =
  //     this.applicantForm
  //       .get('patalTypeId');

  //   const patalTypeId =
  //     patalTypeControl?.value;

  //   if (
  //     patalTypeId === null ||
  //     patalTypeId === undefined ||
  //     patalTypeId === ''
  //   ) {

  //     patalTypeControl
  //       ?.markAsTouched();

  //     this.toastr.warning(
  //       'Please choose Patal Type.'
  //     );

  //     return;
  //   }
  //   */


  //   // =======================================================
  //   // CONFIRMATION
  //   // =======================================================

  //   this.Swal.fire({

  //     title: 'Are you sure?',

  //     text:
  //       'Do you want to upload and save all records?',

  //     icon: 'question',

  //     showCancelButton: true,

  //     confirmButtonText: 'Yes, Upload',

  //     cancelButtonText: 'Cancel',

  //     confirmButtonColor: '#2563eb'

  //   }).then(
  //     (
  //       result
  //     ) => {

  //       if (
  //         !result.isConfirmed
  //       ) {

  //         return;

  //       }


  //       this.populateForms(
  //         this.csvRows
  //       );

  //     }
  //   );

  // }



submit(): void {

  // All fields touched
  this.applicantForm.markAllAsTouched();
  this.applicantForm.updateValueAndValidity();

  // Form validation
  if (this.applicantForm.invalid) {
    this.toastr.warning(
      'Please fill all required fields.',
      'Validation Required'
    );
    return;
  }

  // File validation
  if (!this.csvFile) {
    this.toastr.warning(
      'Please upload a CSV or Excel file.',
      'File Required'
    );
    return;
  }

  // Upload validation
  if (!this.uploadCompleted) {
    this.toastr.warning(
      'Please upload a valid 13-column file.',
      'Invalid File'
    );
    return;
  }

  // Confirmation
  this.Swal.fire({
    title: 'Are you sure?',
    text: 'Do you want to upload and save all records?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Yes, Upload',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#2563eb'
  }).then((result) => {

    if (!result.isConfirmed) {
      return;
    }

    this.populateForms();
  });
}

}











// import { CommonModule } from '@angular/common';
// import { Component, inject, OnInit } from '@angular/core';
// import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// import * as XLSX from 'xlsx';
// import * as Papa from 'papaparse';
// import { dmOperatorPrivate } from '../../../../core/base/dmOperator-private-base.component';
// @Component({
//   selector: 'app-patal-csv',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './patal-csv.component.html',
//   styleUrls: ['./patal-csv.component.css']
// })
// // export class PatalCsvComponent
// //   extends dmOperatorPrivate
// //   implements OnInit {

// //   // PATAL TYPES
// //   patalTypeName: any[] = [];

// //   // FORM
// //   applicantForm!: FormGroup;

// //   // FILE
// //   csvFile: File | null = null;
// //   csvFileName = '';
// //   isUploading = false;
// //   uploadCompleted = false;

// //   // PARSED ROWS
// //   csvRows: any[] = [];

// //   // REQUIRED COLUMNS
// // requiredColumns = [
// //   'sno',
// //   'nature',
// //   'computerno',
// //   'fileno',
// //   'subject',
// //   'sentby',
// //   'senton',
// //   'receivedby',
// //   'receivedon',
// //   'remarks'
// // ];


// //   // INIT
// //   ngOnInit(): void {
// //     this.inisitilizeForm();
// //     this.loadPatalTypes();
// //   }


// //   // FORM INITIALIZATION
// //   inisitilizeForm(): void {

// //     this.applicantForm = this.fb.group({

// //       srNo: [''],
// //       nature: [''],
// //       computerNo: [''],
// //       fileNo: [''],
// //       subject: [''],
// //       sentBy: [''],
// //       sentOn: [''],
// //       receivedBy: [''],
// //       receivedOn: [''],
// //       remarks: [''],

// //       patalTypeId: ['', Validators.required]

// //     });

// //   }


// //   // LOAD PATAL TYPES
// //   loadPatalTypes(): void {

// //     const payload = {
// //       procedureNo: 1,
// //       FilterNo: 1
// //     };

// //     this.apiCommonService
// //       .getWithGet(
// //         payload,
// //         {
// //           action: 'getFilterForAllRole'
// //         }
// //       )
// //       .subscribe({

// //         next: (res: any) => {

// //           console.log('Patal Types:', res);

// //           this.patalTypeName =
// //             res?.data || [];

// //           this.applicantForm
// //             .get('patalTypeId')
// //             ?.setValue('');

// //         },

// //         error: () => {

// //           this.patalTypeName = [];

// //           this.toastr.error(
// //             'Failed to load Patal Types.'
// //           );

// //         }

// //       });

// //   }


// //   // FILE UPLOAD
// //   onFileUpload(event: Event): void {

// //     const input =
// //       event.target as HTMLInputElement;

// //     if (!input.files?.length) {
// //       return;
// //     }

// //     const file =
// //       input.files[0];

// //     const extension =
// //       file.name
// //         .split('.')
// //         .pop()
// //         ?.toLowerCase();

// //     const allowedExtensions = [
// //       'csv',
// //       'xls',
// //       'xlsx'
// //     ];

// //     if (
// //       !extension ||
// //       !allowedExtensions.includes(extension)
// //     ) {

// //       this.toastr.warning(
// //         'Only CSV, XLS and XLSX files are allowed.'
// //       );

// //       input.value = '';

// //       return;
// //     }

// //     this.csvFile = file;
// //     this.csvFileName = file.name;
// //     this.isUploading = true;
// //     this.uploadCompleted = false;
// //     this.csvRows = [];

// //     const toast =
// //       this.toastr.info(
// //         'Please wait, file is being processed...',
// //         'Processing',
// //         {
// //           disableTimeOut: true,
// //           tapToDismiss: false,
// //           closeButton: false
// //         }
// //       );

// //     if (extension === 'csv') {

// //       this.parseCsvFile(
// //         file,
// //         toast
// //       );

// //       return;
// //     }

// //     this.parseExcelFile(
// //       file,
// //       toast
// //     );

// //   }


// //   // CSV PARSER
// //   private parseCsvFile(
// //     file: File,
// //     toast: any
// //   ): void {

// //     Papa.parse(
// //       file,
// //       {

// //         header: true,

// //         skipEmptyLines: true,

// //         transformHeader: (
// //           header: string
// //         ) => this.normalizeKey(header),

// //         complete: (
// //           result: Papa.ParseResult<any>
// //         ) => {

// //           this.toastr.clear(
// //             toast.toastId
// //           );

// //           this.isUploading = false;

// //           this.processUploadedRows(
// //             result.data as any[]
// //           );

// //         },

// //         error: (
// //           error: any
// //         ) => {

// //           this.toastr.clear(
// //             toast.toastId
// //           );

// //           this.isUploading = false;
// //           this.uploadCompleted = false;

// //           console.error(
// //             'CSV ERROR:',
// //             error
// //           );

// //           this.toastr.error(
// //             'Unable to read CSV file.'
// //           );

// //         }

// //       }
// //     );

// //   }


// //   // EXCEL PARSER
// //   private parseExcelFile(
// //     file: File,
// //     toast: any
// //   ): void {

// //     const reader =
// //       new FileReader();

// //     reader.onload = (
// //       e: ProgressEvent<FileReader>
// //     ) => {

// //       try {

// //         const arrayBuffer =
// //           e.target?.result;

// //         if (!arrayBuffer) {
// //           throw new Error(
// //             'Unable to read Excel file.'
// //           );
// //         }

// //         const workbook =
// //           XLSX.read(
// //             arrayBuffer,
// //             {
// //               type: 'array',
// //               cellDates: true
// //             }
// //           );

// //         if (
// //           !workbook.SheetNames.length
// //         ) {

// //           throw new Error(
// //             'Excel file does not contain any sheet.'
// //           );

// //         }

// //         const worksheet =
// //           workbook.Sheets[
// //             workbook.SheetNames[0]
// //           ];

// //         const rows =
// //           XLSX.utils.sheet_to_json(
// //             worksheet,
// //             {
// //               defval: '',
// //               raw: false
// //             }
// //           );

// //         this.toastr.clear(
// //           toast.toastId
// //         );

// //         this.isUploading = false;

// //         this.processUploadedRows(
// //           rows as any[]
// //         );

// //       }
// //       catch (error) {

// //         this.toastr.clear(
// //           toast.toastId
// //         );

// //         this.isUploading = false;
// //         this.uploadCompleted = false;

// //         console.error(
// //           'EXCEL ERROR:',
// //           error
// //         );

// //         this.toastr.error(
// //           'Unable to read Excel file.'
// //         );

// //       }

// //     };

// //     reader.onerror = () => {

// //       this.toastr.clear(
// //         toast.toastId
// //       );

// //       this.isUploading = false;
// //       this.uploadCompleted = false;

// //       this.toastr.error(
// //         'Unable to read Excel file.'
// //       );

// //     };

// //     reader.readAsArrayBuffer(file);

// //   }


// //   // COMMON FILE PROCESSING
// //   private processUploadedRows(
// //     rows: any[]
// //   ): void {

// //     if (
// //       !rows ||
// //       !rows.length
// //     ) {

// //       this.csvRows = [];
// //       this.uploadCompleted = false;

// //       this.toastr.error(
// //         'File is empty.'
// //       );

// //       return;
// //     }

// //     const normalizedRows =
// //       rows.map(
// //         (row: any) => {

// //           const newRow: any = {};

// //           Object.keys(row)
// //             .forEach(
// //               key => {

// //                 newRow[
// //                   this.normalizeKey(key)
// //                 ] = row[key];

// //               }
// //             );

// //           return newRow;

// //         }
// //       );

// //     console.log(
// //       'NORMALIZED ROWS:',
// //       normalizedRows
// //     );

// //     if (
// //       !this.validateCsv(
// //         normalizedRows
// //       )
// //     ) {

// //       this.csvRows = [];
// //       this.uploadCompleted = false;

// //       return;
// //     }

// //     this.csvRows =
// //       normalizedRows;

// //     this.uploadCompleted = true;

// //     this.toastr.success(
// //       `${this.csvRows.length} records loaded successfully.`,
// //       'Upload Complete'
// //     );

// //   }


// //   // NORMALIZE HEADER
// //   private normalizeKey(
// //     key: string
// //   ): string {

// //     return String(key ?? '')
// //       .trim()
// //       .replace(/\./g, '')
// //       .replace(/[\s_-]+/g, '')
// //       .toLowerCase();

// //   }


// //   // VALIDATE HEADERS
// //   validateCsv(
// //     rows: any[]
// //   ): boolean {

// //     if (
// //       !rows ||
// //       !rows.length
// //     ) {

// //       this.toastr.error(
// //         'File is empty.'
// //       );

// //       return false;
// //     }

// //     const headers =
// //       Object.keys(
// //         rows[0]
// //       ).map(
// //         h =>
// //           this.normalizeKey(h)
// //       );

// //     console.log(
// //       'FILE HEADERS:',
// //       headers
// //     );

// //     const missingColumns =
// //       this.requiredColumns.filter(
// //         col =>
// //           !headers.includes(col)
// //       );

// //     if (
// //       missingColumns.length
// //     ) {

// //       console.error(
// //         'Missing Columns:',
// //         missingColumns
// //       );

// //       this.toastr.error(
// //         `Missing Columns: ${missingColumns.join(', ')}`
// //       );

// //       return false;
// //     }

// //     return this.validateRows(rows);

// //   }


// //   // VALIDATE ROWS
// //   validateRows(
// //     rows: any[]
// //   ): boolean {

// //     const errors: any[] = [];

// //     rows.forEach(
// //       (
// //         row,
// //         index
// //       ) => {

// //         const rowNo =
// //           index + 2;

// //         this.requiredColumns.forEach(
// //           col => {

// //             const value =
// //               this.getValue(
// //                 row,
// //                 col
// //               );

// //             if (
// //               !String(value).trim()
// //             ) {

// //               errors.push({

// //                 row: rowNo,

// //                 column: col,

// //                 message:
// //                   `Row ${rowNo} -> ${col} is blank`

// //               });

// //             }

// //           }
// //         );

// //       }
// //     );

// //     if (
// //       errors.length
// //     ) {

// //       console.table(errors);

// //       this.toastr.error(
// //         `${errors.length} validation errors found.`
// //       );

// //       return false;
// //     }

// //     return true;

// //   }


// //   // GET VALUE
// //  getValue(
// //   row: any,
// //   key: string
// // ): string {

// //   const actualKey =
// //     Object.keys(row)
// //       .find(
// //         k =>
// //           this.normalizeKey(k) ===
// //           this.normalizeKey(key)
// //       );

// //   if (
// //     actualKey === undefined
// //   ) {
// //     return '';
// //   }

// //   return String(
// //     row[actualKey] ?? ''
// //   ).trim();
// // }


// //   // POPULATE FORM DATA
// //   populateForms(
// //     rows: any[]
// //   ): void {

// //     const formData =
// //       new FormData();

// //     if (this.csvFile) {

// //       formData.append(
// //         'patalCsvFile',
// //         this.csvFile
// //       );

// //     }

// //     formData.append(
// //       'patalDocumentPath',
// //       ''
// //     );

// //     const patalTypeId =
// //       this.applicantForm
// //         .get('patalTypeId')
// //         ?.value;

// //     formData.append(
// //       'PatalTypeId',
// //       String(patalTypeId)
// //     );


// //     rows.forEach(
// //       (
// //         row,
// //         index
// //       ) => {

// //         formData.append(
// //           `Records[${index}].SrNo`,
// //           this.getValue(row, 'sno')
// //         );

// //         formData.append(
// //           `Records[${index}].Nature`,
// //           this.getValue(row, 'nature')
// //         );

// //         formData.append(
// //           `Records[${index}].ComputerNo`,
// //           this.getValue(row, 'computerno')
// //         );

// //         formData.append(
// //           `Records[${index}].FileNo`,
// //           this.getValue(row, 'fileno')
// //         );

// //         formData.append(
// //           `Records[${index}].Subject`,
// //           this.getValue(row, 'subject')
// //         );

// //         formData.append(
// //           `Records[${index}].SentBy`,
// //           this.getValue(row, 'sentby')
// //         );

// //         formData.append(
// //           `Records[${index}].SentOn`,
// //           this.getValue(row, 'senton')
// //         );

// //         formData.append(
// //           `Records[${index}].ReceivedBy`,
// //           this.getValue(row, 'receivedby')
// //         );

// //         formData.append(
// //           `Records[${index}].ReceivedOn`,
// //           this.getValue(row, 'receivedon')
// //         );

// //         formData.append(
// //           `Records[${index}].Remarks`,
// //           this.getValue(row, 'remarks')
// //         );

// //       }
// //     );


// //     // DEBUG
// //     for (
// //       const pair of formData.entries()
// //     ) {

// //       console.log(
// //         `${pair[0]} => ${pair[1]}`
// //       );

// //     }


// //     // API
// //     this.isUploading = true;

// //     this.dmOperatorService
// //       .postDataWithFileUsingFromFormData(
// //         formData,
// //         {
// //           action: 'patalCsvFile'
// //         }
// //       )
// //       .subscribe({

// //         next: (
// //           res: any
// //         ) => {

// //           this.isUploading = false;

// //           console.log(
// //             'API RESPONSE:',
// //             res
// //           );

// //           this.toastr.success(
// //             'File uploaded successfully.'
// //           );

// //           this.router.navigate([
// //             '/dmOperator/patalReport'
// //           ]);

// //         },

// //         error: (
// //           err: any
// //         ) => {

// //           this.isUploading = false;

// //           console.error(
// //             'API ERROR:',
// //             err
// //           );

// //           this.toastr.error(
// //             'File upload failed.'
// //           );

// //         }

// //       });

// //   }


// //   // SUBMIT
// //   submit(): void {

// //     if (
// //       !this.csvFile ||
// //       !this.csvRows.length
// //     ) {

// //       this.toastr.warning(
// //         'Please upload a CSV or Excel file.'
// //       );

// //       return;
// //     }

// //     const patalTypeControl =
// //       this.applicantForm
// //         .get('patalTypeId');

// //     const patalTypeId =
// //       patalTypeControl?.value;

// //     if (
// //       patalTypeId === null ||
// //       patalTypeId === undefined ||
// //       patalTypeId === ''
// //     ) {

// //       patalTypeControl
// //         ?.markAsTouched();

// //       this.toastr.warning(
// //         'Please choose Patal Type.'
// //       );

// //       return;
// //     }

// //     this.Swal.fire({

// //       title: 'Are you sure?',

// //       text:
// //         'Do you want to upload and save all records?',

// //       icon: 'question',

// //       showCancelButton: true,

// //       confirmButtonText: 'Yes, Upload',

// //       cancelButtonText: 'Cancel',

// //       confirmButtonColor: '#2563eb'

// //     })
// //       .then(
// //         (
// //           result
// //         ) => {

// //           if (
// //             !result.isConfirmed
// //           ) {
// //             return;
// //           }

// //           this.populateForms(
// //             this.csvRows
// //           );

// //         }
// //       );

// //   }
// // }


// export class PatalCsvComponent
//   extends dmOperatorPrivate
//   implements OnInit {

//   // =========================================================
//   // PATAL TYPES
//   // =========================================================

//   patalTypeName: any[] = [];


//   // =========================================================
//   // FORM
//   // =========================================================

//   applicantForm!: FormGroup;


//   // =========================================================
//   // FILE
//   // =========================================================

//   csvFile: File | null = null;
//   csvFileName = '';
//   isUploading = false;
//   uploadCompleted = false;


//   // =========================================================
//   // PARSED ROWS
//   // =========================================================

//   csvRows: any[] = [];


//   // =========================================================
//   // REQUIRED COLUMNS
//   // VALIDATION TEMPORARILY DISABLED
//   // =========================================================

//   requiredColumns = [
//     'sno',
//     'nature',
//     'computerno',
//     'fileno',
//     'subject',
//     'sentby',
//     'senton',
//     'receivedby',
//     'receivedon',
//     'remarks'
//   ];


//   // =========================================================
//   // INIT
//   // =========================================================

//   ngOnInit(): void {

//     this.inisitilizeForm();

//     this.loadPatalTypes();

//   }


//   // =========================================================
//   // FORM INITIALIZATION
//   // =========================================================

//   inisitilizeForm(): void {

//     this.applicantForm = this.fb.group({

//       srNo: [''],
//       nature: [''],
//       computerNo: [''],
//       fileNo: [''],
//       subject: [''],
//       sentBy: [''],
//       sentOn: [''],
//       receivedBy: [''],
//       receivedOn: [''],
//       remarks: [''],

//       // VALIDATION TEMPORARILY DISABLED
//       // patalTypeId: ['', Validators.required]

//       patalTypeId: ['']

//     });

//   }


//   // =========================================================
//   // LOAD PATAL TYPES
//   // =========================================================

//   loadPatalTypes(): void {

//     const payload = {
//       procedureNo: 1,
//       FilterNo: 1
//     };

//     this.apiCommonService
//       .getWithGet(
//         payload,
//         {
//           action: 'getFilterForAllRole'
//         }
//       )
//       .subscribe({

//         next: (res: any) => {

//           console.log(
//             'Patal Types:',
//             res
//           );

//           this.patalTypeName =
//             res?.data || [];

//           this.applicantForm
//             .get('patalTypeId')
//             ?.setValue('');

//         },

//         error: () => {

//           this.patalTypeName = [];

//           this.toastr.error(
//             'Failed to load Patal Types.'
//           );

//         }

//       });

//   }


//   // =========================================================
//   // FILE UPLOAD
//   // =========================================================

//   onFileUpload(event: Event): void {

//     const input =
//       event.target as HTMLInputElement;

//     if (!input.files?.length) {
//       return;
//     }

//     const file =
//       input.files[0];

//     const extension =
//       file.name
//         .split('.')
//         .pop()
//         ?.toLowerCase();


//     // =======================================================
//     // FILE EXTENSION VALIDATION
//     // KEEPING THIS VALIDATION
//     // =======================================================

//     const allowedExtensions = [
//       'csv',
//       'xls',
//       'xlsx'
//     ];

//     if (
//       !extension ||
//       !allowedExtensions.includes(extension)
//     ) {

//       this.toastr.warning(
//         'Only CSV, XLS and XLSX files are allowed.'
//       );

//       input.value = '';

//       return;
//     }


//     // =======================================================
//     // SET FILE
//     // =======================================================

//     this.csvFile = file;

//     this.csvFileName = file.name;

//     this.isUploading = true;

//     this.uploadCompleted = false;

//     this.csvRows = [];


//     // =======================================================
//     // PROCESSING TOAST
//     // =======================================================

//     const toast =
//       this.toastr.info(
//         'Please wait, file is being processed...',
//         'Processing',
//         {
//           disableTimeOut: true,
//           tapToDismiss: false,
//           closeButton: false
//         }
//       );


//     // =======================================================
//     // CSV
//     // =======================================================

//     if (extension === 'csv') {

//       this.parseCsvFile(
//         file,
//         toast
//       );

//       return;
//     }


//     // =======================================================
//     // XLS / XLSX
//     // =======================================================

//     this.parseExcelFile(
//       file,
//       toast
//     );

//   }


//   // =========================================================
//   // CSV PARSER
//   // =========================================================

//   private parseCsvFile(
//     file: File,
//     toast: any
//   ): void {

//     Papa.parse(
//       file,
//       {

//         header: true,

//         skipEmptyLines: true,

//         transformHeader: (
//           header: string
//         ) => this.normalizeKey(header),


//         // ===================================================
//         // COMPLETE
//         // ===================================================

//         complete: (
//           result: Papa.ParseResult<any>
//         ) => {

//           this.toastr.clear(
//             toast.toastId
//           );

//           this.isUploading = false;


//           // =================================================
//           // VALIDATION TEMPORARILY DISABLED
//           // =================================================

//           this.processUploadedRows(
//             result.data as any[]
//           );

//         },


//         // ===================================================
//         // ERROR
//         // ===================================================

//         error: (
//           error: any
//         ) => {

//           this.toastr.clear(
//             toast.toastId
//           );

//           this.isUploading = false;

//           this.uploadCompleted = false;

//           console.error(
//             'CSV ERROR:',
//             error
//           );

//           this.toastr.error(
//             'Unable to read CSV file.'
//           );

//         }

//       }
//     );

//   }


//   // =========================================================
//   // EXCEL PARSER
//   // =========================================================

//   private parseExcelFile(
//     file: File,
//     toast: any
//   ): void {

//     const reader =
//       new FileReader();


//     reader.onload = (
//       e: ProgressEvent<FileReader>
//     ) => {

//       try {

//         const arrayBuffer =
//           e.target?.result;


//         if (!arrayBuffer) {

//           throw new Error(
//             'Unable to read Excel file.'
//           );

//         }


//         // ===================================================
//         // READ WORKBOOK
//         // ===================================================

//         const workbook =
//           XLSX.read(
//             arrayBuffer,
//             {
//               type: 'array',
//               cellDates: true
//             }
//           );


//         // ===================================================
//         // SHEET CHECK
//         // ===================================================

//         if (
//           !workbook.SheetNames.length
//         ) {

//           throw new Error(
//             'Excel file does not contain any sheet.'
//           );

//         }


//         // ===================================================
//         // FIRST SHEET
//         // ===================================================

//         const worksheet =
//           workbook.Sheets[
//           workbook.SheetNames[0]
//           ];


//         // ===================================================
//         // CONVERT EXCEL TO JSON
//         // ===================================================

//         const rows =
//           XLSX.utils.sheet_to_json(
//             worksheet,
//             {
//               defval: '',
//               raw: false
//             }
//           );


//         this.toastr.clear(
//           toast.toastId
//         );

//         this.isUploading = false;


//         // ===================================================
//         // VALIDATION TEMPORARILY DISABLED
//         // IMPORTANT: DO NOT COMMENT THIS
//         // ===================================================

//         this.processUploadedRows(
//           rows as any[]
//         );

//       }
//       catch (error) {

//         this.toastr.clear(
//           toast.toastId
//         );

//         this.isUploading = false;

//         this.uploadCompleted = false;

//         console.error(
//           'EXCEL ERROR:',
//           error
//         );

//         this.toastr.error(
//           'Unable to read Excel file.'
//         );

//       }

//     };


//     // =======================================================
//     // FILE READER ERROR
//     // =======================================================

//     reader.onerror = () => {

//       this.toastr.clear(
//         toast.toastId
//       );

//       this.isUploading = false;

//       this.uploadCompleted = false;

//       this.toastr.error(
//         'Unable to read Excel file.'
//       );

//     };


//     reader.readAsArrayBuffer(file);

//   }


//   // =========================================================
//   // COMMON FILE PROCESSING
//   // =========================================================

//   private processUploadedRows(
//     rows: any[]
//   ): void {

//     // =======================================================
//     // EMPTY FILE CHECK
//     // KEEPING BASIC CHECK
//     // =======================================================

//     if (
//       !rows ||
//       !rows.length
//     ) {

//       this.csvRows = [];

//       this.uploadCompleted = false;

//       this.toastr.error(
//         'File is empty.'
//       );

//       return;
//     }


//     // =======================================================
//     // NORMALIZE ROWS
//     // =======================================================

//     const normalizedRows =
//       rows.map(
//         (row: any) => {

//           const newRow: any = {};

//           Object.keys(row)
//             .forEach(
//               key => {

//                 newRow[
//                   this.normalizeKey(key)
//                 ] = row[key];

//               }
//             );

//           return newRow;

//         }
//       );


//     console.log(
//       'NORMALIZED ROWS:',
//       normalizedRows
//     );


//     // =======================================================
//     // VALIDATION TEMPORARILY DISABLED
//     // =======================================================

//     /*
//     if (
//       !this.validateCsv(
//         normalizedRows
//       )
//     ) {

//       this.csvRows = [];

//       this.uploadCompleted = false;

//       return;
//     }
//     */


//     // =======================================================
//     // DIRECTLY ACCEPT DATA
//     // =======================================================

//     this.csvRows =
//       normalizedRows;

//     this.uploadCompleted = true;


//     this.toastr.success(
//       `${this.csvRows.length} records loaded successfully.`,
//       'Upload Complete'
//     );

//   }


//   // =========================================================
//   // NORMALIZE HEADER
//   // =========================================================

//   private normalizeKey(
//     key: string
//   ): string {

//     return String(key ?? '')
//       .trim()
//       .replace(/\./g, '')
//       .replace(/[\s_-]+/g, '')
//       .toLowerCase();

//   }


//   // =========================================================
//   // VALIDATE HEADERS
//   // TEMPORARILY DISABLED
//   // =========================================================

//   /*
//   private validateCsv(
//     rows: any[]
//   ): boolean {

//     if (
//       !rows ||
//       !rows.length
//     ) {

//       this.toastr.error(
//         'File is empty.'
//       );

//       return false;
//     }

//     const headers =
//       Object.keys(
//         rows[0]
//       ).map(
//         h =>
//           this.normalizeKey(h)
//       );

//     console.log(
//       'FILE HEADERS:',
//       headers
//     );

//     const missingColumns =
//       this.requiredColumns.filter(
//         col =>
//           !headers.includes(col)
//       );

//     if (
//       missingColumns.length
//     ) {

//       console.error(
//         'Missing Columns:',
//         missingColumns
//       );

//       this.toastr.error(
//         `Missing Columns: ${missingColumns.join(', ')}`
//       );

//       return false;
//     }

//     return this.validateRows(rows);

//   }
//   */


//   // =========================================================
//   // VALIDATE ROWS
//   // TEMPORARILY DISABLED
//   // =========================================================

//   /*
//   private validateRows(
//     rows: any[]
//   ): boolean {

//     const errors: any[] = [];

//     rows.forEach(
//       (
//         row,
//         index
//       ) => {

//         const rowNo =
//           index + 2;

//         this.requiredColumns.forEach(
//           col => {

//             const value =
//               this.getValue(
//                 row,
//                 col
//               );

//             if (
//               !String(value).trim()
//             ) {

//               errors.push({

//                 row: rowNo,

//                 column: col,

//                 message:
//                   `Row ${rowNo} -> ${col} is blank`

//               });

//             }

//           }
//         );

//       }
//     );


//     if (
//       errors.length
//     ) {

//       console.table(errors);

//       this.toastr.error(
//         `${errors.length} validation errors found.`
//       );

//       return false;
//     }


//     return true;

//   }
//   */


//   // =========================================================
//   // GET VALUE
//   // =========================================================

//   getValue(
//     row: any,
//     key: string
//   ): string {

//     const actualKey =
//       Object.keys(row)
//         .find(
//           k =>
//             this.normalizeKey(k) ===
//             this.normalizeKey(key)
//         );


//     if (
//       actualKey === undefined
//     ) {

//       return '';

//     }


//     return String(
//       row[actualKey] ?? ''
//     ).trim();

//   }


//   // =========================================================
//   // POPULATE FORM DATA
//   // =========================================================

//   populateForms(
//     rows: any[]
//   ): void {

//     const formData =
//       new FormData();


//     // =======================================================
//     // FILE
//     // =======================================================

//     if (this.csvFile) {

//       formData.append(
//         'patalCsvFile',
//         this.csvFile
//       );

//     }


//     // =======================================================
//     // DOCUMENT PATH
//     // =======================================================

//     formData.append(
//       'patalDocumentPath',
//       ''
//     );


//     // =======================================================
//     // PATAL TYPE
//     // =======================================================

//     const patalTypeId =
//       this.applicantForm
//         .get('patalTypeId')
//         ?.value;


//     formData.append(
//       'PatalTypeId',
//       String(patalTypeId ?? '')
//     );


//     // =======================================================
//     // RECORDS
//     // =======================================================

//     rows.forEach(
//       (
//         row,
//         index
//       ) => {

//         formData.append(
//           `Records[${index}].SrNo`,
//           this.getValue(
//             row,
//             'sno'
//           )
//         );


//         formData.append(
//           `Records[${index}].Nature`,
//           this.getValue(
//             row,
//             'nature'
//           )
//         );


//         formData.append(
//           `Records[${index}].ComputerNo`,
//           this.getValue(
//             row,
//             'computerno'
//           )
//         );


//         formData.append(
//           `Records[${index}].FileNo`,
//           this.getValue(
//             row,
//             'fileno'
//           )
//         );


//         formData.append(
//           `Records[${index}].Subject`,
//           this.getValue(
//             row,
//             'subject'
//           )
//         );


//         formData.append(
//           `Records[${index}].SentBy`,
//           this.getValue(
//             row,
//             'sentby'
//           )
//         );


//         formData.append(
//           `Records[${index}].SentOn`,
//           this.getValue(
//             row,
//             'senton'
//           )
//         );


//         formData.append(
//           `Records[${index}].ReceivedBy`,
//           this.getValue(
//             row,
//             'receivedby'
//           )
//         );


//         formData.append(
//           `Records[${index}].ReceivedOn`,
//           this.getValue(
//             row,
//             'receivedon'
//           )
//         );


//         formData.append(
//           `Records[${index}].Remarks`,
//           this.getValue(
//             row,
//             'remarks'
//           )
//         );

//       }
//     );


//     // =======================================================
//     // DEBUG
//     // =======================================================

//     for (
//       const pair of formData.entries()
//     ) {

//       console.log(
//         `${pair[0]} => ${pair[1]}`
//       );

//     }


//     // =======================================================
//     // API
//     // =======================================================

//     this.isUploading = true;


//     this.dmOperatorService
//       .postDataWithFileUsingFromFormData(
//         formData,
//         {
//           action: 'patalCsvFile'
//         }
//       )
//       .subscribe({

//         next: (
//           res: any
//         ) => {

//           this.isUploading = false;

//           console.log(
//             'API RESPONSE:',
//             res
//           );


//           this.toastr.success(
//             'File uploaded successfully.'
//           );


//           this.router.navigate([
//             '/dmOperator/patalReport'
//           ]);

//         },


//         error: (
//           err: any
//         ) => {

//           this.isUploading = false;

//           console.error(
//             'API ERROR:',
//             err
//           );


//           this.toastr.error(
//             'File upload failed.'
//           );

//         }

//       });

//   }


//   // =========================================================
//   // SUBMIT
//   // =========================================================

//   submit(): void {

//     // =======================================================
//     // FILE / ROW VALIDATION TEMPORARILY DISABLED
//     // =======================================================

//     /*
//     if (
//       !this.csvFile ||
//       !this.csvRows.length
//     ) {

//       this.toastr.warning(
//         'Please upload a CSV or Excel file.'
//       );

//       return;
//     }
//     */


//     // =======================================================
//     // PATAL TYPE VALIDATION TEMPORARILY DISABLED
//     // =======================================================

//     /*
//     const patalTypeControl =
//       this.applicantForm
//         .get('patalTypeId');

//     const patalTypeId =
//       patalTypeControl?.value;

//     if (
//       patalTypeId === null ||
//       patalTypeId === undefined ||
//       patalTypeId === ''
//     ) {

//       patalTypeControl
//         ?.markAsTouched();

//       this.toastr.warning(
//         'Please choose Patal Type.'
//       );

//       return;
//     }
//     */


//     // =======================================================
//     // CONFIRMATION
//     // =======================================================

//     this.Swal.fire({

//       title: 'Are you sure?',

//       text:
//         'Do you want to upload and save all records?',

//       icon: 'question',

//       showCancelButton: true,

//       confirmButtonText: 'Yes, Upload',

//       cancelButtonText: 'Cancel',

//       confirmButtonColor: '#2563eb'

//     }).then(
//       (
//         result
//       ) => {

//         if (
//           !result.isConfirmed
//         ) {

//           return;

//         }


//         this.populateForms(
//           this.csvRows
//         );

//       }
//     );

//   }

// }



