import { useState } from 'react'
import { Deposito } from '../types/Deposito'
import { depositoService } from '../services/depositoService'
import { authService } from '../services/authService'

interface TabelaDepositosProps {
  projetoId: string
  depositos: Deposito[]
  onAtualizar: () => void
}

function formatarDataHora(dateStr: string): string {
  return new Date(dateStr).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function StatusBadge({ status, label }: { status: string; label: string | null }) {
  if (status === 'NO_PRAZO') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0" />
        <span className="truncate max-w-[200px]">{label ?? 'No Prazo'}</span>
      </span>
    )
  }
  if (status === 'ATRASADO') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 bg-red-100 px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />
        <span className="truncate max-w-[200px]">{label ?? 'Atrasado'}</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0" />
      Pendente
    </span>
  )
}

export default function TabelaDepositos({ projetoId, depositos, onAtualizar }: TabelaDepositosProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [confirmandoId, setConfirmandoId] = useState<string | null>(null)
  const [erroId, setErroId] = useState<string | null>(null)
  const isGerente = authService.isGerente()

  async function handleCheckIn(depositoId: string) {
    setLoadingId(depositoId)
    try {
      await depositoService.realizarCheckIn(projetoId, depositoId)
      onAtualizar()
    } catch {
      // check-in falhou silenciosamente
    } finally {
      setLoadingId(null)
    }
  }

  async function handleDeletar(depositoId: string) {
    setDeletingId(depositoId)
    setConfirmandoId(null)
    setErroId(null)
    try {
      await depositoService.deletar(projetoId, depositoId)
      onAtualizar()
    } catch {
      setErroId(depositoId)
    } finally {
      setDeletingId(null)
    }
  }

  if (depositos.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="text-sm">Nenhuma atividade cadastrada ainda.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Atividade</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Responsável</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Prazo</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Ação</th>
          </tr>
        </thead>
        <tbody>
          {depositos.map((dep) => {
            const rowBg =
              dep.status === 'NO_PRAZO'
                ? 'bg-green-50/60 hover:bg-green-50 border-l-2 border-green-400'
                : dep.status === 'ATRASADO'
                ? 'bg-red-50/60 hover:bg-red-50 border-l-2 border-red-400'
                : 'hover:bg-slate-50 border-l-2 border-transparent'

            return (
              <tr key={dep.id} className={`${rowBg} transition-colors`}>
                <td className="py-3.5 px-4">
                  <span className={`font-medium ${
                    dep.status === 'NO_PRAZO' ? 'text-green-800'
                    : dep.status === 'ATRASADO' ? 'text-red-800'
                    : 'text-slate-700'
                  }`}>
                    {dep.nome}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600">{dep.responsavel}</td>
                <td className="py-3.5 px-4 text-slate-500 text-xs tabular-nums">
                  {formatarDataHora(dep.dataPrazoIndividual)}
                </td>
                <td className="py-3.5 px-4">
                  <StatusBadge status={dep.status} label={dep.labelStatus} />
                </td>
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {dep.status === 'PENDENTE' && (
                      <button
                        onClick={() => handleCheckIn(dep.id)}
                        disabled={loadingId === dep.id}
                        className="text-xs bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white
                                   px-3 py-1.5 rounded-lg font-medium transition-colors
                                   disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loadingId === dep.id ? '...' : 'Fazer Check-in'}
                      </button>
                    )}

                    {isGerente && (
                      <div className="flex items-center gap-1.5">
                        {confirmandoId === dep.id ? (
                          <>
                            <span className="text-xs text-slate-500">Confirmar?</span>
                            <button
                              onClick={() => handleDeletar(dep.id)}
                              disabled={deletingId === dep.id}
                              className="text-xs bg-red-500 hover:bg-red-600 text-white px-2.5 py-1.5
                                         rounded-lg font-medium transition-colors disabled:opacity-50"
                            >
                              {deletingId === dep.id ? '...' : 'Sim'}
                            </button>
                            <button
                              onClick={() => setConfirmandoId(null)}
                              className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1.5
                                         rounded-lg font-medium transition-colors"
                            >
                              Não
                            </button>
                          </>
                        ) : (
                          <div className="flex flex-col items-end gap-0.5">
                            <button
                              onClick={() => setConfirmandoId(dep.id)}
                              className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1.5
                                         rounded-lg font-medium transition-colors"
                            >
                              Remover
                            </button>
                            {erroId === dep.id && (
                              <span className="text-xs text-red-400">Erro ao remover</span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
