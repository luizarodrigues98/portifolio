# Portfólio — Luiza Rodrigues

Portfolio pessoal desenvolvido com Next.js 14, TypeScript e Tailwind CSS.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`

## Deploy no Heroku

### Pré-requisitos
- [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli) instalado
- Conta no Heroku (plano free com [Eco Dynos](https://www.heroku.com/pricing))

### Passo a passo

```bash
# 1. Login
heroku login

# 2. Criar app
heroku create luiza-portfolio

# 3. Configurar buildpack Node.js
heroku buildpacks:set heroku/nodejs

# 4. Deploy
git init
git add .
git commit -m "initial commit"
git push heroku main

# 5. Abrir no browser
heroku open
```

### Variáveis de ambiente (se necessário)
```bash
heroku config:set NODE_ENV=production
```

## Estrutura

```
app/
├── components/
│   ├── Navbar.tsx      # Navegação fixa com scroll detection
│   ├── Hero.tsx        # Seção principal com bio e stats
│   ├── Experience.tsx  # Timeline de experiências
│   ├── Skills.tsx      # Grid de habilidades técnicas
│   ├── Education.tsx   # Formação acadêmica
│   └── Contact.tsx     # Links e email
├── data.ts             # ← Edite aqui para atualizar conteúdo
├── globals.css
├── layout.tsx
└── page.tsx
```

## Personalizando

Todo o conteúdo fica em `app/data.ts`. Para atualizar experiências, skills ou formação, edite apenas esse arquivo.

Para adicionar projetos do GitHub, adicione ao `data.ts`:

```typescript
projects: [
  {
    name: "Nome do Projeto",
    description: "Descrição curta",
    tech: ["Ruby on Rails", "PostgreSQL"],
    github: "https://github.com/luizarodrigues98/repo",
    live: "https://app.exemplo.com", // opcional
  }
]
```

E crie o componente `app/components/Projects.tsx` seguindo o mesmo padrão dos outros.
