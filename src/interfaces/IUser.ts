export interface IUser {
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  password: string;
  is_active: boolean;
  department: string;
  job_title: string;
  city: string;
  region: string;
  hiring_date: string;
  employee_code: string;
  photo: string;
  path: string;
}

export interface IUserInputDTO {
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  password: string;
  is_active: boolean;
  department: string;
  job_title: string;
  city: string;
  region: string;
  hiring_date: string;
  employee_code: string;
  photo: string;
  path: string;
}
