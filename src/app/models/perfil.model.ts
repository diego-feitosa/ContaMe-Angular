import { TipoAtor } from './perfil.enum';

interface Perfil {
    nome: string;
    ativo: boolean;
    avatar: string;
}

export interface Contribuinte extends Perfil {
    email: string;
    renda: number;
    contato: string;
}

export interface Dependente extends Perfil {
    vinculo: 'FILHO(A)' | 'PET' | 'OUTRO';
    custo: number;
}

export interface Favorecido extends Perfil {
    tipo: TipoAtor;
    email: string;
    contato?: string;
    endereco?: string;
}
