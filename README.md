# 🚀 Samba + Linux Groups Management

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.12+-blue.svg)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111.0-green.svg)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-blue.svg)](https://tailwindcss.com)

> Sistema completo de dashboard para gerenciamento de usuários Samba e grupos Linux via API RESTful.

[![Demo](https://img.shields.io/badge/View%20Demo-Online-brightgreen)](http://localhost:5173)
[![Documentation](https://img.shields.io/badge/Documentation-Swagger-blue)](http://localhost:8000/docs)

## 📸 Capturas de Tela

*As capturas de tela serão adicionadas em breve...*

- **Dashboard**: Interface principal com tabela de usuários e grupos
- **Login**: Tela de autenticação com JWT
- **Documentação**: Swagger UI interativo

## ✨ Funcionalidades

### Backend (FastAPI)
- ✅ **Autenticação JWT** - Segurança robusta com tokens
- ✅ **Integração Samba** - Listagem de usuários via `pdbedit`
- ✅ **Integração Linux** - Grupos via `getent`
- ✅ **Correlação de Dados** - Usuários ↔ Grupos em tempo real
- ✅ **Busca Avançada** - Filtros por usuário e grupo
- ✅ **Documentação Automática** - Swagger UI & ReDoc

### Frontend (React + TypeScript)
- 🎨 **Design Moderno** - Shadcn UI + Tailwind CSS
- 📱 **Mobile First** - Responsivo em todos os dispositivos
- 🔍 **Tabelas Interativas** - Ordenação, filtros e paginação
- 💾 **Persistência Local** - IndexedDB para notas e logs
- 🔔 **Notificações** - Sistema Toast integrado
- 🔐 **Proteção de Rotas** - Autenticação obrigatória

## 🏗️ Arquitetura

```
samba-linux-groups/
├── app/                    # Backend FastAPI
│   ├── main.py            # App principal
│   ├── routes/            # Rotas da API
│   ├── services/          # Integração sistema
│   ├── schemas/           # Modelos Pydantic
│   └── core/              # Autenticação
├── frontend/              # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes UI
│   │   ├── pages/         # Páginas
│   │   └── hooks/         # Lógica de negócios
│   └── package.json
├── docker-compose.yml     # Orquestração
└── README.md              # Documentação
```

## 🚀 Instalação Rápida

### Pré-requisitos
- Python 3.12+
- Node.js 20+
- Docker (opcional)

### Opção 1: Desenvolvimento

**Backend:**
```bash
cd app
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows
pip install -r requirements.txt
export SECRET_KEY="sua-chave-secreta"
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Opção 2: Docker Compose
```bash
docker-compose up --build
```

## 📊 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/auth/login` | Autenticação JWT |
| `GET` | `/groups/` | Lista todos os grupos |
| `GET` | `/groups/{name}` | Busca grupo específico |
| `GET` | `/users/` | Lista usuários Samba |
| `GET` | `/users/dashboard/users` | Dashboard completo |
| `GET` | `/users/search` | Busca avançada |

## 🔧 Tecnologias

### Backend
- ![Python](https://img.shields.io/badge/Python-3.12-blue) **FastAPI** - API RESTful
- ![JWT](https://img.shields.io/badge/JWT-Auth-green) **Python-Jose** - Autenticação
- ![bcrypt](https://img.shields.io/badge/bcrypt-Hashing-orange) **Passlib** - Segurança

### Frontend
- ![React](https://img.shields.io/badge/React-18-blue) **React 18** + TypeScript
- ![Vite](https://img.shields.io/badge/Vite-Build-green) **Vite** - Build tool
- ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-blue) **Tailwind CSS**
- ![Shadcn](https://img.shields.io/badge/Shadcn-UI-purple) **Shadcn UI**
- ![TanStack](https://img.shields.io/badge/TanStack-Query-orange) **React Query**

## 📖 Documentação

### API Documentation
Acesse a documentação interativa da API:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Frontend
Acesse o dashboard:
- **URL**: http://localhost:5173
- **Login**: admin / secret

## 🔐 Segurança

- [x] JWT tokens para autenticação
- [x] Sanitização de inputs
- [x] Proteção de rotas no frontend
- [x] Variáveis de ambiente para secrets
- [x] HTTPS recomendado em produção

## 🛠️ Configuração

### Variáveis de Ambiente

**Backend (.env):**
```bash
SECRET_KEY=chave-secreta-segura-e-longa
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:8000
```

### Docker

Crie um `docker-compose.yml`:
```yaml
version: '3.8'
services:
  backend:
    build: ./app
    ports: ["8000:8000"]
    environment:
      - SECRET_KEY=${SECRET_KEY}
  
  frontend:
    build: ./frontend
    ports: ["5173:5173"]
    depends_on:
      - backend
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, siga estas etapas:

1. Fork do projeto
2. Crie uma branch (`git checkout -b feature/`)
3. Commit suas alterações (`git commit -am 'Add feature'`)
4. Push para a branch (`git push origin feature/`)
5. Abra um Pull Request

### 📋 Pré-requisitos para Contribuição
- Python 3.12+
- Node.js 20+
- Conhecimento de FastAPI e React

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👤 Autor

**Alexandre Lambertini**
- GitHub: [@lambertini](https://github.com/lambertini)
- LinkedIn: [Alexandre Lambertini](https://linkedin.com/in/lambertini)

## 🌟 Apoie o Projeto

Se este projeto foi útil, considere deixar uma ⭐ no GitHub!

---

**Tags**: `samba` `linux` `groups` `management` `dashboard` `fastapi` `react` `typescript` `jwt` `auth` `open-source`