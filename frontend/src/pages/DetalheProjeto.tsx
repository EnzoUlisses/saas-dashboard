import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Projeto } from '../types/Projeto'
import { projetoService } from '../services/projetoService'
import BarraProgresso from '../components/BarraProgresso'
import TabelaDepositos from '../components/TabelaDepositos'
import FormularioDeposito from '../components/FormularioDeposito'

// Contador regressivo ao vivo
function ContadorRegressivo({ dataPrazo }: { dataPrazo: string }) {
  const [tempo, setTempo] = useState('')

  useEffect(() => {
    function calcular() {
      const diff = new Date(dataPrazo).getTime() - Date.now()
      if (diff <= 0) {
        setTempo('Prazo encerrado')
        return
      }
      const d = Math.floor(diff / 86_400_000)
      const h = Math.floor((diff % 86_400_000) / 3_600_000)
      const m = Math.floor((diff % 3_600_000) / 60_000)
      const s = Math.floor((diff % 60_000) / 1_000)
      setTempo(`${d}d ${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`)
    }
    calcular()
    const id = setInterval(calcular, 1_000)
    return () => clearInterval(id)
  }, [dataPrazo])

  return (
    <span className="font-mono text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl tabular-nums">
      {tempo}
    </span>
  )
}

export default function DetalheProjeto() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [projeto, setProjeto] = useState<Projeto | null>(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  const carregar = useCallback(async () => {
    if (!id) return
    try {
      setProjeto(await projetoService.buscarPorId(id))
    } catch {
      setErro('Projeto não encontrado ou backend indisponível.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    carregar()
  }, [carregar])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-6 h-6 border-2 border-slate-200 border-t-blue-400 rounded-full animate-spin" />
          <p className="text-sm">Carregando projeto...</p>
        </div>
      </div>
    )
  }

  if (erro || !projeto) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-red-500 font-medium">{erro || 'Projeto não encontrado.'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-3 text-xs text-blue-500 hover:underline"
          >
            ← Voltar
          </button>
        </div>
      </div>
    )
  }

  const pendentes = projeto.depositos.filter((d) => d.status === 'PENDENTE').length
  const concluidas = projeto.depositos.filter((d) => d.status !== 'PENDENTE').length

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="text-xs text-slate-400 hover:text-slate-600 mb-3 flex items-center gap-1 transition-colors"
          >
            ← Todos os projetos
          </button>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-slate-800 truncate">{projeto.nome}</h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Início:{' '}
                {new Date(projeto.dataInicio).toLocaleDateString('pt-BR')} &nbsp;·&nbsp; Prazo:{' '}
                {new Date(projeto.dataPrazoGlobal).toLocaleDateString('pt-BR')}
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
              <span className="text-xs text-slate-400">Tempo restante</span>
              <ContadorRegressivo dataPrazo={projeto.dataPrazoGlobal} />
            </div>
          </div>

          {/* Barra de progresso no header */}
          <div className="mt-4">
            <BarraProgresso progresso={Number(projeto.progressoGeral)} height="md" />
          </div>

          {/* Stats rápidas */}
          <div className="flex gap-4 mt-3">
            <span className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{projeto.depositos.length}</span> atividades
            </span>
            <span className="text-xs text-green-600">
              <span className="font-semibold">{concluidas}</span> concluídas
            </span>
            <span className="text-xs text-slate-400">
              <span className="font-semibold">{pendentes}</span> pendentes
            </span>
          </div>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-5">
        <FormularioDeposito projetoId={projeto.id} onAdicionado={carregar} />

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-700">
              Atividades
            </h2>
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              {projeto.depositos.length}
            </span>
          </div>
          <TabelaDepositos
            projetoId={projeto.id}
            depositos={projeto.depositos}
            onAtualizar={carregar}
          />
        </div>
      </main>
    </div>
  )
}
