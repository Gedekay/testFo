export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: any;
  token: string;
}