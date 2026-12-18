import { Component, inject, OnInit } from '@angular/core';
import { patalOfficerPrivate } from '../../../../core/base/patalOfficer-private-base.component';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-patal-wise-upload-doc',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patal-wise-upload-doc.component.html',
  styleUrl: './patal-wise-upload-doc.component.css',
})
export class PatalWiseUploadDocComponent extends patalOfficerPrivate implements OnInit {

  private activatedRoute = inject(ActivatedRoute);

  patalForm!: FormGroup;

  selectedFile: File | null = null;

  ApplicationId: string = '';
  ngOnInit(): void {

    this.initializeForm();

    // Get Application Id from Query Params
    const encoded = this.activatedRoute.snapshot.queryParamMap.get('data');

    if (encoded) {

      const data = JSON.parse(
        atob(decodeURIComponent(encoded))
      );

      console.log('Decoded Data:', data);

      this.ApplicationId = data.applicationId;


      this.patalForm.patchValue({
        ApplicationId: String(data.applicationId ??
          data.ApplicationId ??
          '')
      });





      console.log('ApplicationId:', this.ApplicationId);
      console.log(this.patalForm.value);
      console.log(this.patalForm.get('ApplicationId')?.value);

    }

  }

  initializeForm(): void {

    this.patalForm = this.fb.group({
      ApplicationId: [''],
      procedureNo: ['1'],

      PatalResolutionDocumentFile: [''],


      PatalResolutionRemark: ['']

    });

  }

  onFileChange(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files?.length) {
      return;
    }

    this.selectedFile = input.files[0];

    this.patalForm.patchValue({
      PatalResolutionDocumentFile: this.selectedFile
    });

    this.patalForm.get('PatalResolutionDocumentFile')?.updateValueAndValidity();

    console.log('Selected File:', this.selectedFile);

  }

  sendToPatal(): void {

    if (this.patalForm.invalid) {
      this.patalForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    console.log('formData?????', formData)
    // Append all non-file fields
    Object.keys(this.patalForm.controls).forEach(key => {

      if (key !== 'PatalResolutionDocumentFile') {

        const value = this.patalForm.get(key)?.value;

        if (value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      }
    });

    // Append the file separately
    if (this.selectedFile) {
      formData.append(
        'PatalResolutionDocumentFile',
        this.selectedFile,
        this.selectedFile.name
      );
    }

    //formData.append('ApplicationId', this.ApplicationId.toString());

    console.log('========= FORM DATA =========');
    formData.forEach((value, key) => {
      console.log('?????????', key, value);
    });

    this.patalOfficerService
      .postDataWithFileUsingFromFormData(formData, {
        action: 'patalUploadResolutionFile'
      })
      .subscribe({
        next: (res: any) => {
          console.log('API Response:????????', res);

          this.toastr.success('Document uploaded successfully.');

          this.router.navigate(['/patalOfficer/assignedPatal']);
        },
        error: (err: any) => {
          console.error('API Error:', err);

          this.toastr.error('Document upload failed.');
        }
      });
  }






}