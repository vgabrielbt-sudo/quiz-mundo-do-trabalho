import { useState } from 'react'

const QUESTIONS = [
  { q: 'Qual é a principal finalidade de um currículo?', options: ['Contar toda a história da vida pessoal', 'Apresentar experiências, formação e habilidades relevantes', 'Garantir que a pessoa seja contratada', 'Substituir uma entrevista'], correct: 1, explanation: 'O currículo resume informações profissionais e ajuda o recrutador a avaliar se o candidato combina com a vaga.' },
  { q: 'Em uma entrevista de emprego, qual atitude é mais adequada?', options: ['Chegar no horário, ouvir as perguntas e responder com honestidade', 'Interromper o entrevistador para mostrar confiança', 'Inventar experiências para impressionar', 'Falar mal de antigos colegas'], correct: 0, explanation: 'Pontualidade, respeito e sinceridade demonstram profissionalismo.' },
  { q: 'O que significa ter carteira de trabalho assinada em um emprego formal?', options: ['Que o trabalhador não pode pedir demissão', 'Que não precisa cumprir horários', 'Que o vínculo de trabalho é registrado e segue regras trabalhistas', 'Que a empresa pode deixar de pagar salário'], correct: 2, explanation: 'O registro formaliza o vínculo de emprego e dá acesso aos direitos previstos na legislação.' },
  { q: 'Para que serve o FGTS?', options: ['Pagar cursos particulares de qualquer trabalhador', 'Substituir o salário mensal', 'Financiar exclusivamente empresas privadas', 'Formar uma reserva vinculada ao trabalhador, com saques nas situações previstas em lei'], correct: 3, explanation: 'O Fundo de Garantia é formado por depósitos feitos pelo empregador e pode ser sacado em situações previstas na legislação.' },
  { q: 'O que é trabalho em equipe?', options: ['Fazer tudo sozinho para evitar opiniões', 'Colaborar, dividir responsabilidades e buscar um objetivo comum', 'Competir com colegas o tempo todo', 'Deixar tarefas difíceis para os outros'], correct: 1, explanation: 'Uma equipe funciona melhor quando as pessoas cooperam, se comunicam e assumem suas responsabilidades.' },
  { q: 'Você não entendeu uma tarefa recebida. O que deve fazer?', options: ['Perguntar e confirmar as orientações antes de executar', 'Fingir que entendeu', 'Fazer de qualquer jeito', 'Ignorar a tarefa'], correct: 0, explanation: 'Perguntar evita retrabalho e mostra responsabilidade com a qualidade da atividade.' },
  { q: 'O que são Equipamentos de Proteção Individual (EPIs)?', options: ['Uniformes usados apenas para identificar funcionários', 'Ferramentas para acelerar qualquer tarefa', 'Equipamentos destinados a proteger o trabalhador contra riscos à saúde e à segurança', 'Acessórios opcionais sem função de segurança'], correct: 2, explanation: 'EPIs, como capacetes, luvas e protetores auriculares, ajudam a reduzir a exposição a riscos no trabalho.' },
  { q: 'Ao perceber uma situação que pode causar um acidente no trabalho, o correto é:', options: ['Continuar trabalhando e não comentar', 'Tentar resolver sem considerar os procedimentos', 'Esperar alguém se machucar', 'Avisar o responsável e seguir os procedimentos de segurança'], correct: 3, explanation: 'Comunicar riscos e seguir os procedimentos de segurança ajuda a prevenir acidentes.' },
  { q: 'O que caracteriza uma postura ética no ambiente profissional?', options: ['Levar crédito pelo trabalho dos outros', 'Agir com honestidade, respeito e responsabilidade', 'Esconder erros que prejudicam a equipe', 'Divulgar informações confidenciais'], correct: 1, explanation: 'Ética profissional envolve agir corretamente, respeitar as pessoas e preservar informações que devem ser confidenciais.' },
  { q: 'O que é assédio moral no ambiente de trabalho?', options: ['Uma orientação respeitosa sobre uma tarefa', 'Uma conversa para resolver um conflito', 'Condutas abusivas que humilham ou constrangem alguém de forma repetida', 'Uma avaliação profissional baseada em critérios claros'], correct: 2, explanation: 'Humilhações e constrangimentos repetidos podem caracterizar assédio moral e não devem ser tratados como brincadeira.' },
  { q: 'Qual é uma boa forma de lidar com um feedback?', options: ['Ouvir, avaliar os pontos apresentados e buscar melhorar', 'Levar toda observação como ofensa', 'Ignorar qualquer sugestão', 'Discutir antes de entender o que foi dito'], correct: 0, explanation: 'Feedback pode ajudar a identificar pontos fortes e aspectos que precisam de desenvolvimento.' },
  { q: 'Qual alternativa apresenta um exemplo de habilidade comportamental (soft skill)?', options: ['Operar uma máquina específica', 'Conhecer uma linguagem de programação', 'Utilizar uma planilha avançada', 'Comunicar-se bem e colaborar com outras pessoas'], correct: 3, explanation: 'Soft skills são habilidades ligadas ao comportamento e à interação, como comunicação, empatia e colaboração.' },
  { q: 'Qual alternativa é um exemplo de habilidade técnica (hard skill)?', options: ['Ter paciência', 'Saber utilizar um software de edição profissional', 'Ser pontual', 'Trabalhar bem em equipe'], correct: 1, explanation: 'Hard skills são conhecimentos técnicos que podem ser aprendidos e demonstrados, como operar ferramentas e softwares.' },
  { q: 'O que significa aprendizagem contínua na carreira?', options: ['Estudar somente antes de conseguir o primeiro emprego', 'Evitar mudanças na profissão', 'Continuar desenvolvendo conhecimentos e habilidades ao longo da vida profissional', 'Aprender apenas quando a empresa obriga'], correct: 2, explanation: 'Tecnologias e profissões mudam; continuar aprendendo ajuda o profissional a acompanhar essas transformações.' },
  { q: 'O que é networking?', options: ['Construir e manter relações profissionais de troca e colaboração', 'Enviar mensagens iguais para milhares de pessoas', 'Falar apenas com quem pode oferecer emprego', 'Adicionar contatos sem conversar com ninguém'], correct: 0, explanation: 'Networking é desenvolver relações profissionais genuínas, compartilhar conhecimentos e criar oportunidades de colaboração.' },
  { q: 'O que é um contrato de trabalho?', options: ['Uma conversa informal sem compromissos', 'Um documento que só interessa à empresa', 'Uma lista de tarefas sem condições definidas', 'Um acordo que estabelece condições e responsabilidades da relação de trabalho'], correct: 3, explanation: 'O contrato registra condições da relação de trabalho, respeitando a legislação aplicável.' },
  { q: 'Qual é a diferença entre salário bruto e salário líquido?', options: ['Não existe diferença', 'Bruto é antes dos descontos; líquido é o valor após os descontos', 'Líquido é sempre maior que o bruto', 'Bruto é pago apenas em dinheiro'], correct: 1, explanation: 'O salário bruto é o valor antes dos descontos. O líquido é o que efetivamente chega ao trabalhador após os descontos aplicáveis.' },
  { q: 'O que é empreendedorismo?', options: ['Abrir uma empresa sem planejamento', 'Trabalhar sem objetivos', 'Identificar oportunidades e organizar recursos para criar valor, assumindo riscos calculados', 'Evitar qualquer inovação'], correct: 2, explanation: 'Empreender envolve identificar problemas ou oportunidades e desenvolver soluções sustentáveis, com planejamento.' },
  { q: 'Como a tecnologia pode impactar o mundo do trabalho?', options: ['Pode automatizar tarefas e também criar novas atividades e profissões', 'Elimina a necessidade de aprender', 'Afeta apenas empresas de tecnologia', 'Não muda a forma como as pessoas trabalham'], correct: 0, explanation: 'A tecnologia transforma processos, automatiza algumas atividades e aumenta a demanda por novas competências.' },
  { q: 'Qual atitude ajuda a construir uma boa reputação profissional?', options: ['Prometer mais do que consegue cumprir', 'Evitar assumir responsabilidades', 'Compartilhar fofocas sobre colegas', 'Ser confiável, cumprir combinados e tratar as pessoas com respeito'], correct: 3, explanation: 'Confiança é construída no dia a dia, com responsabilidade, respeito e consistência entre o que se fala e o que se faz.' }
]

const LETTERS = ['A', 'B', 'C', 'D']

export default function App() {
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [finished, setFinished] = useState(false)
  const question = QUESTIONS[index]

  function restart() {
    setIndex(0)
    setRevealed(false)
    setFinished(false)
    setStarted(false)
  }

  function next() {
    if (index === QUESTIONS.length - 1) {
      setFinished(true)
      return
    }
    setIndex(value => value + 1)
    setRevealed(false)
  }

  return (
    <main className="quiz-shell">
      <header className="quiz-topbar">
        <a className="quiz-brand" href="#" onClick={event => { event.preventDefault(); restart() }}>
          <span className="quiz-brand-mark">T</span>
          <span>TRAMPO <b>EM JOGO</b></span>
        </a>
        <span className="quiz-top-note">SENAC · MUNDO DO TRABALHO</span>
      </header>

      {!started && !finished && (
        <section className="quiz-intro">
          <img className="senac-logo senac-logo-intro" src="/senac-logo.svg" alt="Senac" />
          <span className="quiz-eyebrow">CONHECIMENTO EM JOGO</span>
          <h1>O mundo do trabalho<br /><em>na prática.</em></h1>
          <p>20 perguntas sobre carreira, comportamento, direitos e desafios do ambiente profissional.</p>
          <button className="quiz-primary" onClick={() => setStarted(true)}>COMEÇAR QUIZ <span>→</span></button>
          <div className="quiz-intro-foot"><span>20 PERGUNTAS</span><span>ALTERNATIVAS A–D</span><span>RESPOSTAS COM EXPLICAÇÃO</span></div>
        </section>
      )}

      {started && !finished && (
        <section className="quiz-play">
          <div className="quiz-progress-head">
            <span className="quiz-eyebrow">PERGUNTA {String(index + 1).padStart(2, '0')} <i>/ {QUESTIONS.length}</i></span>
            <span className="quiz-progress-label">{Math.round(((index + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="quiz-progress-track"><span style={{ width: ((index + 1) / QUESTIONS.length) * 100 + '%' }} /></div>
          <article className="quiz-question-card">
            <div className="quiz-question-heading">
              <h1>{question.q}</h1>
              <img className="senac-logo senac-logo-corner" src="/senac-logo.svg" alt="Senac" />
            </div>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === question.correct
                const stateClass = revealed ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
                return (
                  <div className={'quiz-option ' + stateClass} key={optionIndex}>
                    <b>{LETTERS[optionIndex]}</b>
                    <span>{option}</span>
                    {revealed && isCorrect && <strong>RESPOSTA CORRETA</strong>}
                  </div>
                )
              })}
            </div>
            {revealed && (
              <div className="quiz-explanation">
                <span>ENTENDA A RESPOSTA</span>
                <p>{question.explanation}</p>
              </div>
            )}
            <div className="quiz-controls">
              {!revealed
                ? <button className="quiz-primary" onClick={() => setRevealed(true)}>REVELAR RESPOSTA <span>→</span></button>
                : <button className="quiz-primary" onClick={next}>{index === QUESTIONS.length - 1 ? 'FINALIZAR QUIZ' : 'PRÓXIMA PERGUNTA'} <span>→</span></button>}
              <span>{revealed ? 'Leia a explicação antes de avançar.' : 'O apresentador controla o ritmo do quiz.'}</span>
            </div>
          </article>
        </section>
      )}

      {finished && (
        <section className="quiz-finished">
          <span className="quiz-eyebrow">FIM DO QUIZ</span>
          <h1>As 20 perguntas<br /><em>foram concluídas.</em></h1>
          <p>Agora é com vocês: organizem a pontuação e definam a equipe vencedora.</p>
          <button className="quiz-primary" onClick={restart}>RECOMEÇAR QUIZ <span>↻</span></button>
        </section>
      )}
      <footer className="quiz-footer"><span>ATIVIDADE SENAC</span><span>TRAMPO EM JOGO · MUNDO DO TRABALHO</span></footer>
    </main>
  )
}
