import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private apiUrl = 'http://localhost:3000/api/usuarios'; // URL de tu servidor

  constructor(private http: HttpClient) { }

  guardarUsuario(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  listarUsuarios(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}