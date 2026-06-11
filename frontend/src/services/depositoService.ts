import api from './api'
import { Deposito, DepositoRequest } from '../types/Deposito'

export const depositoService = {
  listar: async (projetoId: string): Promise<Deposito[]> => {
    const response = await api.get<Deposito[]>(`/projetos/${projetoId}/depositos`)
    return response.data
  },

  criar: async (projetoId: string, data: DepositoRequest): Promise<Deposito> => {
    const response = await api.post<Deposito>(`/projetos/${projetoId}/depositos`, data)
    return response.data
  },

  realizarCheckIn: async (projetoId: string, depositoId: string): Promise<Deposito> => {
    const response = await api.post<Deposito>(
      `/projetos/${projetoId}/depositos/${depositoId}/check-in`
    )
    return response.data
  },

  deletar: async (projetoId: string, depositoId: string): Promise<void> => {
    await api.delete(`/projetos/${projetoId}/depositos/${depositoId}`)
  },
}
