import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css',
})
export class RegistroComponent {
  registroForm: FormGroup;
  error: string = '';
  exito: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmar: ['', Validators.required]
    });
  }

  registrarse() {
    const { password, confirmar } = this.registroForm.value;

    if (password !== confirmar) {
      this.error = 'Las contraseñas no coinciden.';
      this.exito = '';
      return;
    }

    // Simulación de registro exitoso
    this.error = '';
    this.exito = '¡Registro exitoso!';
    setTimeout(() => this.router.navigate(['/login']), 1500);
  }
}
