import { useState, useEffect } from 'react'
import { Projeto, ProjetoRequest } from '../types/Projeto'
import { projetoService } from '../services/projetoService'
import ProjetoCard from '../components/ProjetoCard'

export default function ListaProjetos() {
  const [projetos, setProjetos] = useState<Projeto[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<ProjetoRequest>({ nome: '', dataInicio: '', dataPrazoGlobal: '' })
  const [criando, setCriando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    carregarProjetos()
  }, [])

  async function carregarProjetos() {
    setLoading(true)
    try {
      setProjetos(await projetoService.listarTodos())
    } catch {
      setErro('Não foi possível conectar ao backend. Verifique se está rodando na porta 8080.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCriar(e: React.FormEvent) {
    e.preventDefault()
    if (!form.nome.trim() || !form.dataInicio || !form.dataPrazoGlobal) {
      setErro('Preencha todos os campos.')
      return
    }
    setCriando(true)
    setErro('')
    try {
      const toISO = (v: string) => (v.length === 16 ? v + ':00' : v)
      await projetoService.criar({
        nome: form.nome,
        dataInicio: toISO(form.dataInicio),
        dataPrazoGlobal: toISO(form.dataPrazoGlobal),
      })
      setForm({ nome: '', dataInicio: '', dataPrazoGlobal: '' })
      setShowForm(false)
      carregarProjetos()
    } catch {
      setErro('Erro ao criar projeto.')
    } finally {
      setCriando(false)
    }
  }

  const inputCls =
    'w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700 placeholder-slate-300 ' +
    'focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white transition'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-slate-800">Gestão de Projetos</h1>
            <p className="text-xs text-slate-400">Acompanhe progresso em tempo real</p>
          </div>
          <button
            onClick={() => { setShowForm((v) => !v); setErro('') }}
            className="text-sm bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white
                       px-4 py-2 rounded-xl font-medium transition-colors"
          >
            + Novo Projeto
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Formulário novo projeto */}
        {showForm && (
          <form
            onSubmit={handleCriar}
            className="bg-white border border-slate-200 rounded-2xl p-5 mb-6"
          >
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Novo Projeto</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Nome</label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Ex: Sistema CRM"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Data de Início</label>
                <input
                  type="datetime-local"
                  value={form.dataInicio}
                  onChange={(e) => setForm({ ...form, dataInicio: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Prazo Global</label>
                <input
                  type="datetime-local"
                  value={form.dataPrazoGlobal}
                  onChange={(e) => setForm({ ...form, dataPrazoGlobal: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            {erro && <p className="text-xs text-red-500 mt-2">{erro}</p>}
            <div className="flex gap-2 justify-end mt-4">
              <button
                type="button"
                onClick={() => { setShowForm(false); setErro('') }}
                className="text-sm text-slate-500 hover:text-slate-700 px-4 py-2 rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={criando}
                className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl
                           font-medium transition-colors disabled:opacity-50"
              >
                {criando ? 'Criando...' : 'Criar Projeto'}
              </button>
            </div>
          </form>
        )}

        {/* Estado de carregamento / erro */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3 text-slate-400">
              <div className="w-6 h-6 border-2 border-slate-200 border-t-blue-400 rounded-full animate-spin" />
              <p className="text-sm">Carregando projetos...</p>
            </div>
          </div>
        ) : erro && projetos.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-sm font-medium text-red-500">{erro}</p>
            <button
              onClick={carregarProjetos}
              className="mt-3 text-xs text-blue-500 hover:underline"
            >
              Tentar novamente
            </button>
          </div>
        ) : projetos.length === 0 ? (
          <div className="text-center py-24 text-slate-400">
            <p className="text-base font-medium text-slate-500">Nenhum projeto encontrado</p>
            <p className="text-sm mt-1">Clique em "+ Novo Projeto" para começar</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projetos.map((p) => (
              <ProjetoCard key={p.id} projeto={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
