export enum BloodGroup {
  APositive = 'A+',
  ANegative = 'A-',
  BPositive = 'B+',
  BNegative = 'B-',
  ABPositive = 'AB+',
  ABNegative = 'AB-',
  OPositive = 'O+',
  ONegative = 'O-',
}

export interface Donor {
  id: string;
  fullName: string;
  bloodGroup: BloodGroup;
  phoneNumber: string;
  city: string;
}

export enum ToastType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
}