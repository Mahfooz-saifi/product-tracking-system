export interface ValidateDSCResponse {

  Status: string;

  Message: string;

  CertificateDetails?: CertificateDetails;

}

export interface CertificateDetails {

  Subject: string;

  Issuer: string;

  ValidFrom: string;

  ValidTo: string;

  Thumbprint: string;

  SerialNumber: string;

}