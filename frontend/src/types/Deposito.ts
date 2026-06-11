export type StatusEnum = 'PENDENTE' | 'NO_PRAZO' | 'ATRASADO'

export interface Deposito {
  id: string
  nome: string
  responsavel: string
  dataPrazoIndividual: string
  dataCheckIn: string | null
  status: StatusEnum
  labelStatus: string | null
  pesoProgresso: number
}

export interface DepositoRequest {
  nome: string
  responsavel: string
  dataPrazoIndividual: string
}
