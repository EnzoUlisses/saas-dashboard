import { useNavigate } from 'react-router-dom'
import { Projeto } from '../types/Projeto'
import BarraProgresso from './BarraProgresso'

interface ProjetoCardProps {
  projeto: Projeto
}

function diasRestantes(dataPrazo: string): number {
  return Math.ceil((new Date(dataPrazo).getTime() - Date.now()) / 86_400_000)
}

function formatarData(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function ProjetoCard({ projeto }: ProjetoCardProps) {
  const navigate = useNavigate()
  const dias = diasRestantes(projeto.dataPrazoGlobal)
  const atrasado = dias < 0
  const urgente = !atrasado && dias <= 3

  return (
    <div
      onClick={() => navigate(`/projetos/${projeto.id}`)}
      className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer
                 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5
                 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="text-slate-800 font-semibold text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
          {projeto.nome}
        </h3>
        <span
          className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
            atrasado
              ? 'bg-red-50 text-red-600'
              : urgente
              ? 'bg-amber-50 text-amber-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {atrasado
            ? `${Math.abs(dias)}d atraso`
            : dias === 0
            ? 'Hoje'
            : `${dias}d restantes`}
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-4">
        Prazo: {formatarData(projeto.dataPrazoGlobal)}
      </p>

      <BarraProgresso progresso={Number(projeto.progressoGeral)} />

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          {projeto.depositos?.length ?? 0}{' '}
          {(projeto.depositos?.length ?? 0) === 1 ? 'atividade' : 'atividades'}
        </span>
        <span className="text-xs text-blue-500 font-medium group-hover:text-blue-600 transition-colors">
          Detalhes →
        </span>
      </div>
    </div>
  )
}
