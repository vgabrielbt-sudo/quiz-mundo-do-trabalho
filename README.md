# Trampo em Jogo

Quiz independente sobre o mundo do trabalho, criado para uma atividade do Senac.

## Como funciona

- O quiz apresenta 20 perguntas com quatro alternativas cada.
- O apresentador controla a sequência.
- O botão **Revelar resposta** destaca a alternativa correta e mostra uma explicação.
- O botão **Próxima pergunta** avança até o fim.
- Ao terminar, o quiz pode ser reiniciado.

A divisão das equipes, a coleta das respostas e a pontuação ficam por conta da organização da atividade. O site não possui salas, login, cadastro de equipes, placar ou conexão com banco de dados.

## Tecnologias

- React
- Vite
- CSS responsivo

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
5. Faça o deploy. Não é necessário configurar variáveis de ambiente ou serviços externos.

## Personalizar perguntas

As perguntas ficam na constante `QUESTIONS`, no arquivo `src/App.jsx`. Cada item possui:
- `q`: enunciado;
- `options`: quatro alternativas;
- `correct`: índice da alternativa correta (começa em 0);
- `explanation`: explicação exibida após a revelação.
