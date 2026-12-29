import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MultaService } from '../../services/multa';
import { Multa } from '../../models/multa.model';

@Component({
  selector: 'app-multas',
  imports: [CommonModule, FormsModule, DatePipe, DecimalPipe],
  templateUrl: './multas.html',
  styleUrl: './multas.scss'
})
export class Multas implements OnInit {
  private multaService = inject(MultaService);

  multas = signal<Multa[]>([]);
  filtro = signal<'todas' | 'pendentes'>('todas');

  editandoId = signal<number | null>(null);
  novoValor = 0;

  mensagem = signal('');
  erro = signal('');

  ngOnInit(): void {
    this.carregarMultas();
  }

  carregarMultas(): void {
    const req =
      this.filtro() === 'pendentes'
        ? this.multaService.getPendentes()
        : this.multaService.getAll();

    req.subscribe({
      next: (dados) => this.multas.set(dados),
      error: () => this.erro.set('Erro ao carregar multas.')
    });
  }

  mudarFiltro(tipo: 'todas' | 'pendentes'): void {
    this.filtro.set(tipo);
    this.mensagem.set('');
    this.erro.set('');
    this.carregarMultas();
  }

  iniciarEdicao(multa: Multa): void {
    this.editandoId.set(multa.id);
    this.novoValor = multa.valor;
    this.mensagem.set('');
    this.erro.set('');
  }

  cancelarEdicao(): void {
    this.editandoId.set(null);
  }

  salvarValor(id: number): void {
    this.mensagem.set('');
    this.erro.set('');

    if (this.novoValor <= 0) {
      this.erro.set('O valor da multa deve ser maior que zero.');
      return;
    }

    this.multaService.atualizarValor(id, Number(this.novoValor)).subscribe({
      next: () => {
        this.mensagem.set('Valor da multa atualizado!');
        this.editandoId.set(null);
        this.carregarMultas();
      },
      error: (err) => this.erro.set(err.error || 'Erro ao atualizar valor.')
    });
  }

  pagar(id: number): void {
    this.mensagem.set('');
    this.erro.set('');

    this.multaService.pagar(id).subscribe({
      next: () => {
        this.mensagem.set('Multa marcada como paga!');
        this.carregarMultas();
      },
      error: (err) => this.erro.set(err.error || 'Erro ao pagar multa.')
    });
  }

  cancelar(id: number): void {
    this.mensagem.set('');
    this.erro.set('');

    this.multaService.cancelar(id).subscribe({
      next: () => {
        this.mensagem.set('Multa cancelada!');
        this.carregarMultas();
      },
      error: (err) => this.erro.set(err.error || 'Erro ao cancelar multa.')
    });
  }
}