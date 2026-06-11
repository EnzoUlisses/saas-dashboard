import { useState } from 'react'
import { depositoService } from '../services/depositoService'
import { DepositoRequest } from '../types/Deposito'

interface FormularioDepositoProps {
  projetoId: string
  onAdicionado: () => void
}

const VAZIO: DepositoRequest = { nome: '', responsavel: '', dataPrazoIndividual: '' }

export default function FormularioDeposito({ projetoId, onAdicionado }: FormularioDepositoProps) {
  const [form, setForm] = useState<DepositoRequest>(VAZIO)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErro('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.nome.trim() || !form.responsavel.trim() || !form.dataPrazoIndividual) {
      setErro('Preencha todos os campos antes de adicionar.')
      return
    }

    setLoading(true)
    try {
      // datetime-local → LocalDateTime sem timezone
      const iso = form.dataPrazoIndividual.length === 16
        ? form.dataPrazoIndividual + ':00'
        : form.dataPrazoIndividual
      await depositoService.criar(projetoId, { ...form, dataPrazoIndividual: iso })
      setForm(VAZIO)
      onAdicionado()
    } catch {
      setErro('Erro ao adicionar atividade. Verifique se o backend está rodando.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-slate-700 mb-4">Adicionar Atividade</h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Nome da Atividade
          </label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            placeholder="Ex: API de Autenticação"
            className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700
                       placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400
                       focus:border-transparent bg-white transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Responsável
          </label>
          <input
            type="text"
            name="responsavel"
            value={form.responsavel}
            onChange={handleChange}
            placeholder="Ex: Ana Costa"
            className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700
                       placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400
                       focus:border-transparent bg-white transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Data / Hora Limite
          </label>
          <input
            type="datetime-local"
            name="dataPrazoIndividual"
            value={form.dataPrazoIndividual}
            onChange={handleChange}
            className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                       bg-white transition"
          />
        </div>
      </div>

      {erro && <p className="text-xs text-red-500 mt-2">{erro}</p>}

      <div className="flex justify-end mt-4">
        <button
          type="submit"
          disabled={loading}
          className="text-sm bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white
                     px-5 py-2.5 rounded-xl font-medium transition-colors
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Adicionando...' : '+ Adicionar Atividade'}
        </button>
      </div>
    </form>
  )
}
