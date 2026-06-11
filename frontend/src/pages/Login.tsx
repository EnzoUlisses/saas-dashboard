import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setLoading(true)
    try {
      await authService.login(email, senha)
      navigate('/')
    } catch {
      setErro('E-mail ou senha inválidos.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls =
    'w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700 ' +
    'placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 ' +
    'focus:border-transparent bg-white transition'

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <div className="mb-6">
          <h1 className="text-lg font-bold text-slate-800">Gestão de Projetos</h1>
          <p className="text-sm text-slate-400 mt-1">Entre com sua conta para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="gerente@saas.com"
              className={inputCls}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              className={inputCls}
              required
            />
          </div>

          {erro && <p className="text-xs text-red-500">{erro}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium
                       py-2.5 rounded-xl transition-colors disabled:opacity-50 mt-1"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-xs text-slate-400 mt-6 text-center">
          Contas de teste:&nbsp;
          <span className="font-mono text-slate-500">gerente@saas.com</span> / gerente123
          &nbsp;·&nbsp;
          <span className="font-mono text-slate-500">usuario@saas.com</span> / usuario123
        </p>
      </div>
    </div>
  )
}
