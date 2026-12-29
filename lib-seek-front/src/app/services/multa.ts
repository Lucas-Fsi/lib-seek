import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Multa, UpdateMultaDto } from '../models/multa.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MultaService {
  private apiUrl = `${environment.apiUrl}/multas`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Multa[]> {
    return this.http.get<Multa[]>(this.apiUrl);
  }

  getById(id: number): Observable<Multa> {
    return this.http.get<Multa>(`${this.apiUrl}/${id}`);
  }

  getPendentes(): Observable<Multa[]> {
    return this.http.get<Multa[]>(`${this.apiUrl}/pendentes`);
  }

  atualizarValor(id: number, valor: number): Observable<void> {
    const body: UpdateMultaDto = { valor };
    return this.http.put<void>(`${this.apiUrl}/${id}`, body);
  }

  pagar(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/pagar`, {});
  }

  cancelar(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/cancelar`, {});
  }
}