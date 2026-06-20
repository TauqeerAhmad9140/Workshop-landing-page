export interface WorkshopDetail {
  label: string;
  value: string;
  icon: 'age' | 'duration' | 'mode' | 'fee' | 'calendar';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
}

export interface EnquiryFormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';
