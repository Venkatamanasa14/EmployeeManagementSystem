import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = 'http://localhost:8080/api/employees';


  constructor(private http: HttpClient, private auth: AuthService) {}

  private getAuthOptions() {
    const { username, password } = this.auth.getCredentials();
    if (!username || !password) {
      return {};
    }
    const token = btoa(username + ':' + password);
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + token
    });
    return { headers };
  }

  getEmployees(keyword: string, page: number, size: number, sortBy: string): Observable<any> {
    return this.http.get(
      `${this.baseUrl}?keyword=${keyword}&page=${page}&size=${size}&sortBy=${sortBy}`,
      this.getAuthOptions()
    );
  }

  addEmployee(employee: any): Observable<any> {
    return this.http.post(this.baseUrl, employee, this.getAuthOptions());
  }

  updateEmployee(id: number, employee: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, employee, this.getAuthOptions());
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, this.getAuthOptions());
  }

  getEmployeeById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`, this.getAuthOptions());
  }
}
