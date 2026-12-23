import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CriarEmprestimoDto,
  Emprestimo,
  RenovarEmprestimoDto
} from '../models/emprestimo.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmprestimoService {
  private apiUrl = `${environment.apiUrl}/emprestimos`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Emprestimo[]> {
    return this.http.get<Emprestimo[]>(this.apiUrl);
  }

  getById(id: number): Observable<Emprestimo> {
    return this.http.get<Emprestimo>(`${this.apiUrl}/${id}`);
  }

  create(dto: CriarEmprestimoDto): Observable<Emprestimo> {
    return this.http.post<Emprestimo>(this.apiUrl, dto);
  }

  devolver(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/devolver`, {});
  }

  renovar(id: number, diasExtras = 7): Observable<void> {
    const body: RenovarEmprestimoDto = { diasExtras };
    return this.http.patch<void>(`${this.apiUrl}/${id}/renovar`, body);
  }
}