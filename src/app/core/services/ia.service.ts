import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IaService {

  private api = 'http://localhost:8080/api/ia';

  constructor(private http: HttpClient) {}

  getOpcao(objetivo: number, tipo: string, date?: string): Observable<any> {
    const params: any = { objetivo, tipo };
    if (date) params.date = date;
    return this.http.get(`${this.api}/opcao`, { params });
  }

  getMelhoresDoDia(prob_min: number, mercado?: string, date?: string): Observable<any> {
    const params: any = { prob_min };
    if (mercado) params.mercado = mercado;
    if (date) params.date = date;
    return this.http.get(`${this.api}/melhores-do-dia`, { params });
  }

  getValue(threshold: number = 0.05, date?: string): Observable<any> {
    const params: any = { threshold };
    if (date) params.date = date;
    return this.http.get(`${this.api}/value`, { params });
  }

}
