import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})
export class EmployeeFormComponent {

  employee: any = {
    name: '',
    department: '',
    salary: '',
    email: ''
  };

  id: number | null = null;

  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const param = this.route.snapshot.paramMap.get('id');
    this.id = param ? Number(param) : null;

    if (this.id) {
      // editing existing employee
      this.employeeService.getEmployeeById(this.id).subscribe({
        next: (data) => {
          this.employee = data;
        },
        error: (err) => {
          console.error('Error loading employee', err);
          alert('Failed to load employee details');
        }
      });
    }
  }

  saveEmployee() {
    console.log('Save clicked', this.employee);

    // simple validation
    if (!this.employee.name || !this.employee.department || !this.employee.salary || !this.employee.email) {
      alert('Please fill all fields');
      return;
    }

    if (this.id) {
      // UPDATE
      this.employeeService.updateEmployee(this.id, this.employee).subscribe({
        next: () => {
          alert('Employee updated!');
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          console.error('Update error', err);
          alert('Error while updating employee. Check backend.');
        }
      });
    } else {
      // CREATE
      this.employeeService.addEmployee(this.employee).subscribe({
        next: () => {
          alert('Employee added!');
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          console.error('Create error', err);
          alert('Error while adding employee. Is backend running on http://localhost:8080?');
        }
      });
    }
  }
}
