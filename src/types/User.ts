export interface Company { name: string }
export interface Address { street: string; suite?: string; city: string; zipcode?: string }
export interface User {
  id: string | number;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  company?: Company;
  address?: Address;
}
