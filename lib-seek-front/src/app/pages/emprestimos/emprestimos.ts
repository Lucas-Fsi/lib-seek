import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { EmprestimoService } from '../../services/emprestimo';
import { LivroService } from '../../services/livro.service';
import { Emprestimo } from '../../models/emprestimo.model';
import { Livro } from '../../models/livro.model';
import { Usuario } from '../../models/usuario.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-emprestimos',
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './emprestimos.html',
  styleUrl: './emprestimos.scss'
})
export class Emprestimos implements OnInit {
  private emprestimoService = inject(EmprestimoService);
  private livroService = inject(LivroService);
  private http = inject(HttpClient);

  emprestimos = signal<Emprestimo[]>([]);
  livros = signal<Livro[]>([]);
  usuarios = signal<Usuario[]>([]);

  livroIdSelecionado: number | null = null;
  usuarioIdSelecionado: number | null = null;

  mensagem = signal('');
  erro = signal('');

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.emprestimoService.getAll().subscribe({
      next: (dados) => this.emprestimos.set(dados),
      error: () => this.erro.set('Erro ao carregar empréstimos.')
    });

    this.livroService.getAll().subscribe({
      next: (dados) => this.livros.set(dados),
      error: () => this.erro.set('Erro ao carregar livros.')
    });

    this.http.get<Usuario[]>(`${environment.apiUrl}/usuarios`).subscribe({
      next: (dados) => this.usuarios.set(dados.filter((u) => u.ativo)),
      error: () => this.erro.set('Erro ao carregar usuários.')
    });
  }

  criarEmprestimo(): void {
    this.mensagem.set('');
    this.erro.set('');

    if (!this.livroIdSelecionado || !this.usuarioIdSelecionado) {
      this.erro.set('Selecione um livro e um usuário.');
      return;
    }

    this.emprestimoService
      .create({
        livroId: Number(this.livroIdSelecionado),
        usuarioId: Number(this.usuarioIdSelecionado)
      })
      .subscribe({
        next: () => {
          this.mensagem.set('Empréstimo registrado com sucesso!');
          this.livroIdSelecionado = null;
          this.usuarioIdSelecionado = null;
          this.carregarDados();
        },
        error: (err) => {
          this.erro.set(err.error || 'Não foi possível registrar o empréstimo.');
        }
      });
  }

  devolver(id: number): void {
    this.mensagem.set('');
    this.erro.set('');

    this.emprestimoService.devolver(id).subscribe({
      next: () => {
        this.mensagem.set('Devolução registrada com sucesso!');
        this.carregarDados();
      },
      error: () => this.erro.set('Erro ao registrar devolução.')
    });
  }

  renovar(id: number): void {
    this.mensagem.set('');
    this.erro.set('');

    this.emprestimoService.renovar(id, 7).subscribe({
      next: () => {
        this.mensagem.set('Empréstimo renovado por +7 dias!');
        this.carregarDados();
      },
      error: (err) => this.erro.set(err.error || 'Erro ao renovar empréstimo.')
    });
  }
}