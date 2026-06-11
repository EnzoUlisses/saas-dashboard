import axios from 'axios'

const AUTH_URL = 'http://localhost:8080/auth'
const TOKEN_KEY = 'saas_token'
const USER_KEY = 'saas_user'

export interface AuthUser {
  email: string
  nome: string
  role: 'ROLE_GERENTE' | 'ROLE_USUARIO'
}

export const authService = {
  async login(email: string, senha: string): Promise<void> {
    const { data } = await axios.post(`${AUTH_URL}/login`, { email, senha })
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify({ email: data.email, nome: data.nome, role: data.role }))
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
  },

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY)
  },

  isGerente(): boolean {
    return this.getUser()?.role === 'ROLE_GERENTE'
  },
}
