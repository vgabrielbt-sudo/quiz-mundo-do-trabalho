# Trampo em Jogo

Quiz interativo sobre o mundo do trabalho para quatro equipes (ou mais), com tela de apresentação para projetor e interface de resposta para celulares.

## Como funciona

- O apresentador cria uma sala e projeta a tela.
- As equipes entram pelo próprio celular usando o código da sala.
- Cada equipe envia uma resposta por pergunta.
- A primeira equipe a acertar recebe **2 pontos**; as outras equipes que acertarem recebem **1 ponto**; respostas erradas recebem **0**.
- O apresentador revela a resposta e avança para a próxima pergunta.
- O placar é atualizado em tempo real.

A ordem é registrada no banco de dados, não pelo relógio dos celulares. O banco serializa os envios para definir corretamente a primeira resposta certa.

## Tecnologias

- React + Vite
- Supabase Database + Realtime
- SQL RPC para registrar respostas e calcular pontuação no servidor
- Pronto para deploy na Vercel

## Configuração do Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Abra **SQL Editor** no painel do Supabase.
3. Cole e execute todo o conteúdo de `supabase/schema.sql`.
4. Em **Project Settings → API**, copie a Project URL e a chave **anon/public**.
5. Na raiz do projeto, crie um arquivo `.env.local` a partir de `.env.example` e preencha:

```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_PUBLICA
```

Nunca coloque a chave `service_role` no frontend.

## Rodar localmente

```bash
npm install
npm run dev
```

## Publicar na Vercel

1. Importe este repositório na Vercel.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Adicione as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em Environment Variables.
6. Faça o deploy.

## Uso em sala

- Abra o link da Vercel no computador conectado ao projetor.
- Clique em **Criar nova partida**.
- As equipes abrem o mesmo link nos celulares e digitam o código mostrado no projetor.
- O apresentador controla a revelação e a próxima pergunta pelo computador.

## Personalização das perguntas

As 20 perguntas iniciais estão em `src/App.jsx`, na constante `DEFAULT_QUESTIONS`. Cada pergunta usa:
- `q`: enunciado;
- `options`: quatro alternativas;
- `correct`: índice da alternativa correta (começa em 0);
- `explanation`: explicação exibida após a revelação.

## Observações

- A sala aceita mais de quatro equipes; a dinâmica foi preparada para quatro, mas não bloqueia equipes adicionais.
- O apresentador deve manter o navegador aberto durante a partida, pois o token de controle fica salvo no armazenamento local daquele navegador.
- O projeto está preparado para Supabase. Para funcionar em produção, é necessário criar o projeto Supabase, executar o SQL e configurar as variáveis na Vercel.
