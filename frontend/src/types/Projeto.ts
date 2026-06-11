import { Deposito } from './Deposito'

export interface Projeto {
  id: string
  nome: string
  dataInicio: string
  dataPrazoGlobal: string
  progressoGeral: number
  depositos: Deposito[]
}

export interface ProjetoRequest {
  nome: string
  dataInicio: string
  dataPrazoGlobal: string
}
