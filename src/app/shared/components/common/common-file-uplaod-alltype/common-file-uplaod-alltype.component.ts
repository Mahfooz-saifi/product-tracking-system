// common-file-uplaod-alltype.component.ts

import { CommonModule } from '@angular/common';

import {
  Component,
  computed,
  forwardRef,
  input,
  output,
  signal
} from '@angular/core';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';


// FILE INTERFACE


export interface UploadFile {

  // original file object
  file: File;

  // image preview url
  preview: string | null;

  // file name
  name: string;

  // file size
  size: number;

  // file mime type
  type: string;

  // upload progress
  progress: number;

  // upload state
  uploading: boolean;
}

@Component({
  selector: 'app-common-file-uplaod-alltype',

  standalone: true,

  imports: [CommonModule],

  templateUrl:
    './common-file-uplaod-alltype.component.html',

  styleUrls: [
    './common-file-uplaod-alltype.component.css'
  ],

  
  // CONTROL VALUE ACCESSOR PROVIDER
  

  providers: [
    {
      provide: NG_VALUE_ACCESSOR,

      // current component ko formControl banane ke liye
      useExisting: forwardRef(
        () => CommonFileUplaodAlltypeComponent
      ),

      multi: true
    }
  ]
})

export class CommonFileUplaodAlltypeComponent
  implements ControlValueAccessor {

  
  // SIGNAL INPUTS
  

  // upload label
  label = input('Upload Files');

  // placeholder text
  placeholder = input(
    'Drag & Drop files here or click to browse'
  );

  // single/multiple upload
  multiple = input(false);

  // accepted file types
  accept = input('*');

  // disable state
  disabled = input(false);

  // max file size
  maxFileSizeMB = input(10);

  
  // OUTPUT EVENT
  

  // parent component ko files bhejne ke liye
  filesChanged = output<File[]>();

  
  // SIGNAL STATES
  

  // uploaded files store karega
  files = signal<UploadFile[]>([]);

  // drag active state
  isDragging = signal(false);

  // total files count
  totalFiles = computed(
    () => this.files().length
  );

  
  // CONTROL VALUE ACCESSOR METHODS
  

  // formControl change callback
  private onChange: any = () => {};

  // formControl touched callback
  private onTouched: any = () => {};

  
  // FORM VALUE SET
  

  writeValue(
    value: File[] | File | null
  ): void {

    // agar empty value hai
    if (!value) {

      this.files.set([]);

      return;
    }

    // single ko array me convert
    const arr = Array.isArray(value)
      ? value
      : [value];

    // files prepare
    this.prepareFiles(arr);
  }

  
  // REGISTER CHANGE
  

  registerOnChange(fn: any): void {

    this.onChange = fn;
  }

  
  // REGISTER TOUCHED
  

  registerOnTouched(fn: any): void {

    this.onTouched = fn;
  }

  
  // DISABLED STATE
  

  setDisabledState(
    isDisabled: boolean
  ): void {

    // optional
  }

  
  // FILE INPUT CHANGE
  

  onFileSelect(event: Event): void {

    // input element
    const input =
      event.target as HTMLInputElement;

    // agar files nahi hai
    if (!input.files?.length) {

      return;
    }

    // files handle
    this.handleFiles(
      Array.from(input.files)
    );

    // same file reselect allow
    input.value = '';
  }

  
  // DRAG DROP EVENTS
  

  onDrop(event: DragEvent): void {

    // default browser stop
    event.preventDefault();

    // drag state false
    this.isDragging.set(false);

    // agar files nahi hai
    if (
      !event.dataTransfer?.files.length
    ) {

      return;
    }

    // files handle
    this.handleFiles(
      Array.from(
        event.dataTransfer.files
      )
    );
  }

  
  // DRAG OVER
  

  onDragOver(event: DragEvent): void {

    // browser default stop
    event.preventDefault();

    // active drag state
    this.isDragging.set(true);
  }

  
  // DRAG LEAVE
  

  onDragLeave(): void {

    this.isDragging.set(false);
  }

  
  // HANDLE FILES
  

  handleFiles(
    selectedFiles: File[]
  ): void {

    // valid files array
    const validFiles: File[] = [];

    // loop files
    selectedFiles.forEach((file) => {

      // file size MB me
      const size =
        file.size / (1024 * 1024);

      // size validation
      if (
        size <= this.maxFileSizeMB()
      ) {

        validFiles.push(file);
      }
    });

    // agar single mode hai
    if (!this.multiple()) {

      validFiles.splice(1);
    }

    // files prepare
    this.prepareFiles(validFiles);
  }

  
  // PREPARE FILES
  

  prepareFiles(files: File[]): void {

    // mapped files
    const mappedFiles =
      files.map((file) => ({

        // original file
        file,

        // image preview
        preview:
          file.type.startsWith(
            'image/'
          )
            ? URL.createObjectURL(file)
            : null,

        // name
        name: file.name,

        // size
        size: file.size,

        // type
        type: file.type,

        // progress
        progress: 0,

        // uploading state
        uploading: true
      }));

    // signal update
    this.files.set(mappedFiles);

    
    // FAKE PROGRESS ANIMATION
    

    mappedFiles.forEach(
      (file, index) => {

        const interval =
          setInterval(() => {

            // current files
            const currentFiles = [
              ...this.files()
            ];

            // current file
            const currentFile =
              currentFiles[index];

            // agar file remove ho gayi
            if (!currentFile) {

              clearInterval(interval);

              return;
            }

            // progress increase
            currentFile.progress += 10;

            // complete upload
            if (
              currentFile.progress >= 100
            ) {

              currentFile.progress = 100;

              currentFile.uploading = false;

              clearInterval(interval);
            }

            // update signal
            this.files.set([
              ...currentFiles
            ]);

          }, 150);
      }
    );

    // original file array
    const output =
      mappedFiles.map(
        (x) => x.file
      );

    // formControl update
    this.onChange(
      this.multiple()
        ? output
        : output[0]
    );

    // touched state
    this.onTouched();

    // emit files
    this.filesChanged.emit(output);
  }

  
  // REMOVE FILE
  

  removeFile(index: number): void {

    // copy existing files
    const updated = [
      ...this.files()
    ];

    // remove file
    updated.splice(index, 1);

    // update signal
    this.files.set(updated);

    // original files
    const output =
      updated.map((x) => x.file);

    // formControl update
    this.onChange(
      this.multiple()
        ? output
        : output[0]
    );

    // emit updated files
    this.filesChanged.emit(output);
  }

  
  // CHECK IMAGE
  

  isImage(type: string): boolean {

    return type.startsWith(
      'image/'
    );
  }

  
  // FORMAT FILE SIZE
  

  formatBytes(bytes: number): string {

    // empty bytes
    if (bytes === 0) {

      return '0 Bytes';
    }

    const k = 1024;

    const sizes = [
      'Bytes',
      'KB',
      'MB',
      'GB'
    ];

    // size index
    const i = Math.floor(
      Math.log(bytes) /
      Math.log(k)
    );

    // formatted size
    return (
      parseFloat(
        (
          bytes /
          Math.pow(k, i)
        ).toFixed(2)
      ) +
      ' ' +
      sizes[i]
    );
  }

  
  // FILE ICON
  

  getFileIcon(type: string): string {

    // pdf
    if (
      type.includes('pdf')
    ) {

      return '📕';
    }

    // word
    if (
      type.includes('word') ||
      type.includes('document')
    ) {

      return '📘';
    }

    // excel
    if (
      type.includes('excel') ||
      type.includes('sheet')
    ) {

      return '📗';
    }

    // zip
    if (
      type.includes('zip') ||
      type.includes('rar')
    ) {

      return '🗜️';
    }

    // video
    if (
      type.includes('video')
    ) {

      return '🎥';
    }

    // audio
    if (
      type.includes('audio')
    ) {

      return '🎵';
    }

    // default
    return '📄';
  }
}