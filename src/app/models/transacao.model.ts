import { Contribuinte, Dependente, Favorecido } from './perfil.model';
import { 
    TipoTransacaoEnum,
    CategoriaTransacaoEnum,
    MetodoPagamentoEnum,
    StatusPagamentoEnum
} from './transacao.enum';

export interface CarteiraModel {
    pertence: Contribuinte;
    descricao: string;
}

export interface PagamentoModel {
    carteira: CarteiraModel;
    metodo: MetodoPagamentoEnum;
    valor_previsto: number;
    valor_real: number;
    data_vencimento: Date;
    data_pagamento: Date;
    status: StatusPagamentoEnum;
    anexo?: string;
}

export interface TransacaoModel {
    responsavel: Contribuinte;
    beneficiario: Contribuinte | Dependente;
    favorecido: Favorecido;
    pagamento: PagamentoModel | PagamentoModel[];
    tipo: TipoTransacaoEnum;
    categoria: CategoriaTransacaoEnum;
    localizacao?: string;
}
