export type StatusMulta = 'Pendente' | 'Paga' | 'Cancelada';

export interface EmprestimoInfoParaMulta {
  emprestimoId: number;
  nomeUsuario: string;
  tituloLivro: string;
}

export interface Multa {
  id: number;
  valor: number;
  status: StatusMulta;
  dataGeracao: string;
  dataPagamento: string | null;
  emprestimoDetalhes: EmprestimoInfoParaMulta;
}

export interface UpdateMultaDto {
  valor: number;
}