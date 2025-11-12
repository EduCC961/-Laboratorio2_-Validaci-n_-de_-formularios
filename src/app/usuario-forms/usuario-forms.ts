import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../services/usuario';

@Component({
  selector: 'app-usuario-forms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-forms.html',
  styleUrls: ['./usuario-forms.css'],
})
export class UsuarioForms implements OnInit {

  usuarioForm!: FormGroup;
  enviado = false;
  paises = ['Ecuador', 'Perú', 'Colombia', 'México', 'España'];
  captchaPregunta = '';
  captchaRespuestaCorrecta = 0;

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      nombre_completo: ['', [Validators.required, Validators.minLength(3)]],
      cedula: ['', [Validators.required, Validators.pattern('^[0-9]{5,15}$')]],
      fecha_nacimiento: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      pais: ['', Validators.required],
      sexo: ['', Validators.required],
      biografia: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      terminos_aceptados: [false, Validators.requiredTrue],
      captcha: ['', Validators.required]
    });
    
    // Generar el primer captcha
    this.generarCaptcha();
  }

  generarCaptcha() {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    this.captchaRespuestaCorrecta = a + b;
    this.captchaPregunta = `${a} + ${b} = ?`;
  }

  get f(): any { return this.usuarioForm.controls; }

  onSubmit() {
    this.enviado = true;

    // 1. Validar formulario
    if (this.usuarioForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    // 2. Validar captcha
    const respuesta = Number(this.usuarioForm.value.captcha);
    if (respuesta !== this.captchaRespuestaCorrecta) {
      alert('❌ CAPTCHA incorrecto. Intenta nuevamente.');
      this.generarCaptcha();
      this.usuarioForm.patchValue({ captcha: '' });
      return;
    }

    const datos = this.usuarioForm.value;
    
    // 3. Guardar en localStorage
    const key = 'usuarioSubmissions';
    const guardadosJson = localStorage.getItem(key);
    let guardados: any[] = [];
    try {
      guardados = guardadosJson ? JSON.parse(guardadosJson) : [];
      if (!Array.isArray(guardados)) { guardados = []; }
    } catch (e) {
      console.warn('No se pudo parsear localStorage, se recreará la lista.', e);
      guardados = [];
    }

    guardados.push({ ...datos, fecha: new Date().toISOString() });

    try {
      localStorage.setItem(key, JSON.stringify(guardados));
      console.log('✅ Datos guardados localmente:', datos);
    } catch (e) {
      console.error('Error guardando en localStorage', e);
    }

    // 4. Guardar en servidor (base de datos)
    this.usuarioService.guardarUsuario(datos).subscribe({
      next: (res) => {
        alert('✅ Datos guardados correctamente en SQLite y localStorage');
        this.usuarioForm.reset();
        this.generarCaptcha();
        this.enviado = false;
      },
      error: (err) => {
        console.error('Error al guardar en servidor:', err);
        alert('⚠️ Guardado en localStorage pero no en la base de datos');
        this.usuarioForm.reset();
        this.generarCaptcha();
        this.enviado = false;
      }
    });
  }
}
