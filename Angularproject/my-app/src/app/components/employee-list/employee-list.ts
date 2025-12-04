import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];
  keyword: string = '';
  page: number = 0;
  size: number = 5;
  sortBy: string = 'id';
  totalPages: number = 0;

  constructor(
    private employeeService: EmployeeService, 
    private auth: AuthService,                 // 👈 added
    private router: Router                     // 👈 added
  ) {}

  ngOnInit(): void {
  this.loadEmployees();
}

loadEmployees() {
  // existing API fetch logic...
}

deleteEmployee(id: number) {
  if (confirm('Are you sure you want to delete this employee?')) {
    this.employeeService.deleteEmployee(id).subscribe(() => {
      this.loadEmployees();
    });
  }
}

prevPage() {
  if (this.page > 0) {
    this.page--;
    this.loadEmployees();
  }
}

nextPage() {
  if (this.page < this.totalPages - 1) {
    this.page++;
    this.loadEmployees();
  }
}


  // 👇👇👇 ADD THIS **before the last closing brace**
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}  // <-- KEEP this closing bracket after logout()
