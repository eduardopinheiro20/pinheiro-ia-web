import { Component } from '@angular/core';
import { IaService } from '../../../../core/services/ia.service';
import { NgIf, JsonPipe, NgFor, DecimalPipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-opcao',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgFor,
    JsonPipe,
    DecimalPipe,     // << ADICIONADO
    PercentPipe,     // << ADICIONADO
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './opcao.component.html',
  styleUrls: ['./opcao.component.scss']
})
export class OpcaoComponent {

  objetivo: number = 1.20;
  tipo: string = 'segura';
  resultado: any = null;
  errorMsg: string | null = null;
  loading = false;

  constructor(private ia: IaService) {}

  buscar() {
    this.loading = true;
    this.resultado = null;
    this.errorMsg = null;

    this.ia.getOpcao(this.objetivo, this.tipo).subscribe({
      next: res => {
        if (res?.error) {
          this.errorMsg = res.error;
        } else {
          this.resultado = res;
        }
        this.loading = false;
      },
      error: err => {
        this.errorMsg = 'Erro ao consultar o servidor.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
