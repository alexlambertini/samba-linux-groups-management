# Contribuindo para Samba + Linux Groups Management

Agradecemos pelo seu interesse em contribuir! Este documento fornece diretrizes para contribuir com este projeto.

## 📋 Índice

- [Como Contribuir](#como-contribuir)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Diretrizes de Código](#diretrizes-de-código)
- [Envio de Pull Requests](#envio-de-pull-requests)
- [Reportando Issues](#reportando-issues)
- [Estilo de Commit](#estilo-de-commit)

## Como Contribuir

Existem várias maneiras de contribuir:

1. **Reportar Bugs** - Encontrou um erro? Abra um issue!
2. **Sugerir Funcionalidades** - Tem uma ideia? Vamos conversar!
3. **Corrigir Bugs** - Escolha um issue marcado como "bug"
4. **Implementar Funcionalidades** - Escolha um issue marcado como "enhancement"
5. **Melhorar Documentação** - Corrigir erros ou adicionar exemplos

## Configuração do Ambiente

### Pré-requisitos
- Python 3.12+
- Node.js 20+
- Git

### Passo a Passo

1. **Fork do Projeto**
```bash
git clone https://github.com/seu-usuario/samba-linux-groups.git
cd samba-linux-groups
```

2. **Backend (FastAPI)**
```bash
cd app
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

3. **Frontend (React)**
```bash
cd ../frontend
npm install
```

4. **Executar Testes**
```bash
# Backend
cd ../app
python -m pytest

# Frontend
cd ../frontend
npm test
```

## Diretrizes de Código

### Python (Backend)
- Siga o PEP 8
- Use type hints
- Adicione docstrings
- Teste suas alterações

### TypeScript/React (Frontend)
- Use TypeScript estrito
- Siga o padrão de componentes
- Use Shadcn UI components
- Mantenha a responsividade

### Estilo de Código
- Indentação: 2 espaços (Python), 2 espaços (TypeScript)
- Linhas máximas: 88 caracteres (Python), 100 (TypeScript)
- Use nomes descritivos de variáveis e funções

## Envio de Pull Requests

1. **Crie uma Branch**
```bash
git checkout -b feature/nome-da-funcionalidade
```

2. **Faça suas Alterações**
- Commit pequeno e focado
- Teste localmente
- Atualize a documentação se necessário

3. **Commit das Alterações**
```bash
git add .
git commit -m "feat: adicionar funcionalidade x"
```

4. **Push e PR**
```bash
git push origin feature/nome-da-funcionalidade
```
- Abra um PR no GitHub
- Descreva as alterações claramente
- Associe ao issue relacionado (se houver)

### Labels para PR
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Alterações na documentação
- `refactor:` - Refatoração de código
- `test:` - Adição de testes
- `chore:` - Manutenção

## Reportando Issues

### Bug Report
Use o template de bug report e forneça:
- Descrição clara
- Passos para reproduzir
- Ambiente (SO, versões)
- Capturas de tela (se aplicável)

### Feature Request
Use o template de feature request e descreva:
- O que você quer implementar
- Por que é útil
- Alternativas consideradas

## Estilo de Commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(escopo): descrição

[opcional corpo]

[opcional footer]
```

**Tipos:**
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação, sem mudança de lógica
- `refactor:` - Reestruturação de código
- `test:` - Testes
- `chore:` - Manutenção

**Exemplos:**
```
feat: adicionar autenticação JWT
fix: corrigir filtro de usuários
docs: atualizar README com exemplos
```

## 📝 Checklist de Contribuição

- [ ] Testei localmente
- [ ] Atualizei a documentação se necessário
- [ ] Segui o estilo de código do projeto
- [ ] Meus commits seguem Conventional Commits
- [ ] Adicionei testes (se aplicável)
- [ ] Verifiquei que não quebrei funcionalidades existentes

## 🔗 Links Úteis

- [Documentação da API](http://localhost:8000/docs)
- [React Documentation](https://react.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Shadcn UI Components](https://ui.shadcn.com/)

## 💬 Comunidade

- **Discord**: [Link do Discord](https://discord.gg/)
- **GitHub Discussions**: Use a aba Discussions do repositório

## ❤️ Agradecimentos

Obrigado por contribuir para este projeto! Sua contribuição é muito importante para a comunidade.

---

**Alexandre Lambertini** - Mantenedor do Projeto