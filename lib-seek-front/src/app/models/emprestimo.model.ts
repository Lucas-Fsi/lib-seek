export interface LivroResumido {
  id: number;
  titulo: string;
}

export interface UsuarioResumido {
  id: number;
  nome: string;
}

export interface Emprestimo {
  id: number;
  livro: LivroResumido;
  usuario: UsuarioResumido;
  dataEmprestimo: string;
  dataDevolucaoPrevista: string;
  dataDevolucaoReal: string | null;
}

export interface CriarEmprestimoDto {
  livroId: number;
  usuarioId: number;
}

export interface RenovarEmprestimoDto {
  diasExtras: number;
}