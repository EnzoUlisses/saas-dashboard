# SaaS Dashboard — Gerenciamento de Projetos

Sistema web full-stack para gerenciamento de projetos com autenticação JWT e controle de acesso por perfil (RBAC).

---

## Tecnologias

**Backend**
- Java 21 + Spring Boot 3.4.1
- Spring Security 6 com autenticação JWT (JJWT 0.12.6)
- Spring Data JPA + Hibernate + banco H2 em memória
- Lombok

**Frontend**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Axios com interceptors para JWT

---

## Funcionalidades

| Funcionalidade | GERENTE | USUARIO |
|---|---|---|
| Visualizar projetos e atividades | Sim | Sim |
| Fazer check-in em atividade | Sim | Sim |
| Adicionar atividade ao projeto | Sim | Não |
| Remover atividade | Sim | Não |
| Ver progresso geral do projeto | Sim | Sim |

- **Check-in com prazo inteligente:** ao fazer check-in, o sistema calcula automaticamente se a entrega foi no prazo ou com atraso, exibindo o tempo exato (ex: "Atrasado em 2 hora(s) e 15 minuto(s)")
- **Progresso calculado automaticamente:** a porcentagem de conclusão do projeto atualiza em tempo real conforme as atividades são concluídas
- **Controle de acesso:** rotas e ações protegidas tanto no backend (`@PreAuthorize`) quanto no frontend (via role extraída do JWT)

---

## Como rodar localmente

### Pré-requisitos

- **Java 21** (obrigatório — versões superiores quebram o Lombok)
- **Maven 3.x**
- **Node.js 18+** e **npm**

### 1. Backend

```bash
cd backend
JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-21.jdk/Contents/Home mvn spring-boot:run
```

O backend sobe em `http://localhost:8080`.  
O banco H2 é criado em memória e populado automaticamente com dados de demonstração.

> **macOS com Homebrew:** se você instalou o Java pelo Homebrew e tem uma versão mais nova, especifique o Java 21 com `JAVA_HOME` como mostrado acima.

### 2. Frontend

Em um segundo terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend sobe em `http://localhost:5173`. Abra esse endereço no navegador.

---

## Credenciais de teste

| Perfil | E-mail | Senha | Permissões |
|---|---|---|---|
| Gerente | `gerente@saas.com` | `gerente123` | Visualizar, adicionar, remover atividades, fazer check-in |
| Usuário | `usuario@saas.com` | `usuario123` | Visualizar projetos e fazer check-in |

Os dados de demonstração são carregados automaticamente ao iniciar o backend: 1 projeto, 2 atividades (uma atrasada, uma pendente) e 1 tarefa.

---

## Estrutura do projeto

```
SaaS_Dashboard/
├── backend/
│   └── src/main/java/com/projeto/api/
│       ├── config/          # SecurityConfig, CORS, DataLoader
│       ├── controller/      # Endpoints REST
│       ├── dto/             # Objetos de transferência de dados
│       ├── entity/          # Entidades JPA (Projeto, Deposito, Tarefa, Usuario)
│       ├── repository/      # Interfaces Spring Data
│       ├── security/        # JWT (JwtUtil, JwtAuthFilter, UserDetailsServiceImpl)
│       └── service/         # Lógica de negócio
└── frontend/
    └── src/
        ├── components/      # TabelaDepositos, cards de projeto
        ├── pages/           # Login, Dashboard
        ├── services/        # authService, depositoService (Axios)
        └── types/           # Tipos TypeScript
```

---

## Principais endpoints da API

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Público | Retorna token JWT |
| GET | `/api/v1/projetos` | Autenticado | Lista todos os projetos |
| POST | `/api/v1/projetos/{id}/depositos` | GERENTE | Adiciona atividade |
| POST | `/api/v1/projetos/{id}/depositos/{depId}/checkin` | Autenticado | Realiza check-in |
| DELETE | `/api/v1/projetos/{id}/depositos/{depId}` | GERENTE | Remove atividade |

---

## Arquitetura de segurança

```
[Browser] → JWT no header Authorization: Bearer <token>
         → JwtAuthFilter valida o token a cada requisição
         → Spring Security aplica as regras de acesso
         → @PreAuthorize("hasRole('GERENTE')") nas operações restritas
```
