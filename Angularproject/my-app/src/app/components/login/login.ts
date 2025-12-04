import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username: string = "";
  password: string = "";

  // 👇 ADD THIS
  errorMessage: string = "";

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    const isValid = this.auth.login(this.username, this.password);

    if (isValid) {
      this.router.navigate(['/employees']);
    } else {
      this.errorMessage = "Invalid username or password";
    }
  }
}
