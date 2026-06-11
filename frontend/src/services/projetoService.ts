import api from './api'
import { Projeto, ProjetoRequest } from '../types/Projeto'

export const projetoService = {
  listarTodos: async (): Promise<Projeto[]> => {
    const response = await api.get<Projeto[]>('/projetos')
    return response.data
  },

  buscarPorId: async (id: string): Promise<Projeto> => {
    const response = await api.get<Projeto>(`/projetos/${id}`)
    return response.data
  },

  criar: async (data: ProjetoRequest): Promise<Projeto> => {
    const response = await api.post<Projeto>('/projetos', data)
    return response.data
  },
}
