// ===============================================
// Forgot Password
// ===============================================

export interface ForgotPasswordRequest {
  mobileNo: string;
  userNameOrEmail: string;
  captcha: string;
  captchaId: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  msg?: any;
}

// ===============================================
// Verify OTP
// ===============================================

export interface VerifyOtpRequest {
  mobileNo: string;
  userNameOrEmail: string;
  otp: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  msg: VerifyOtpData;
}

export interface VerifyOtpData {
  token: string;
}

// ===============================================
// Reset Password
// ===============================================

export interface ResetPasswordRequest {
  mobileNo: string;
  userNameOrEmail: string;
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordResponse {
  success: boolean;
  message: string;
  msg?: any;
}