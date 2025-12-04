import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = "http://localhost:8080/api/employees";

  constructor(private http: HttpClient) { }

  // Get employees with pagination, sorting, search
  getEmployees(keyword: string, page: number, size: number, sortBy: string): Observable<any> {
    return this.http.get(`${this.baseUrl}?keyword=${keyword}&page=${page}&size=${size}&sortBy=${sortBy}`);
  }

  // Create employee
  addEmployee(employee: any): Observable<any> {
    return this.http.post(this.baseUrl, employee);
  }

  // Update employee
  updateEmployee(id: number, employee: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, employee);
  }

  // Delete employee
  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // Get employee by id (for editing)
  getEmployeeById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
}
