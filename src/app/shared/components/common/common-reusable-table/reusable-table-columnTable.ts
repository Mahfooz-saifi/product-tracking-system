import { TemplateRef } from '@angular/core';

export interface TableColumn {

  key: string;

  title: string;

  sortable?: boolean;

  width?: string;

  wrapAfter?: number;

  class?: string;

  headerClass?: string;

  cellClass?: string;


rowClassFn?: (row: any) => string;

  // ==============================
  // CHECKBOX
  // ==============================

  checkbox?: {

    disabledFn?: (row: any) => boolean;

  };


  // ==============================
  // IMAGE
  // ==============================

  image?: {

    imagePath: string;

    alt?: string;

    class?: string;

  };


  // ==============================
  // DOWNLOAD
  // ==============================

  download?: {

    baseUrl?: string;

    buttonText?: string;

    buttonClass?: string;

  };


  // ==============================
  // COLUMN TYPE
  // ==============================

  type?:
    | 'checkbox'
    | 'aiResponse'
    | 'departmentActionRequest'
    | 'text'
    | 'html'
    | 'serialNo'
    | 'template'
    | 'image'
    | 'downloadPath'
    | 'delete'
    | 'viewDetails'
    | 'statusIcon'
    | 'badge';


  // ==============================
  // TEMPLATE
  // ==============================

  template?: TemplateRef<any>;


  // ==============================
  // VIEW DETAILS
  // ==============================

  viewDetails?: {

    route?: string;

    queryKey?: string;

    rowKey?: string;

    modal?: boolean;

    buttonText?: string;

    disabledFn?: (row: any) => boolean;

  };


  // ==============================
  // BADGE
  // ==============================

  badge?: {

    class?: string;

    classFn?: (row: any) => string;

    showNewFn?: (row: any) => boolean;

  };

}