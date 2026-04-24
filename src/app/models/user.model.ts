export interface User {
  id?: number;
  role: string;
  username: string;
  password?: string;
  phone?: string;
  fullname?: string;
  voiture_type?: string;
  lat?: number;
  long?: number;
  status?: string;
}