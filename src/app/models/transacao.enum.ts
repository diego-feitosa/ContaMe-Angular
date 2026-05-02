export enum TipoTransacaoEnum {
    SALARIO = "Salário",
    BONUS = "Bônus",
    INVESTIMENTO = "Investimento",
    SERVICO = "Serviço",
    CONTA = "Conta",
    COMPRAS = "Compras",
    FINANCIAMENTO = "Financiamento"
}

export enum CategoriaTransacaoEnum {
    ALIMENTACAO = "Alimentação",
    MORADIA = "Moradia",
    VEICULO = "Veículo",
    TRANSPORTE = "Transporte",
    LAZER = "Lazer",
    SAUDE = "Saúde",
    EDUCACAO = "Educação"
}

export enum StatusPagamentoEnum {
    PAGO = "Pago",
    PENDENTE = "Pendente",
    ATRASADO = "Atrasado",
    AGENDADO = "Agendado",
    CANCELADO = "Cancelado"
}

export enum MetodoPagamentoEnum {
    CREDITO = "Cartão de Crédito",
    DEBITO = "Cartão de Débito",
    DINHEIRO = "Dinheiro",
    PIX = "Pix",
    TRANSFERENCIA = "Transferência"
}