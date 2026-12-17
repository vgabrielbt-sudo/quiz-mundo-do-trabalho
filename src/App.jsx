import { useState } from 'react'

const QUESTIONS = [
  { q: 'Qual é a principal finalidade de um currículo?', options: ['Apresentar experiências, formação e habilidades relevantes para a vaga', 'Reunir todas as experiências pessoais, mesmo sem relação com o trabalho', 'Descrever detalhadamente as características da empresa desejada', 'Substituir as etapas de entrevista e seleção'], correct: 0, explanation: 'O currículo resume informações profissionais e ajuda o recrutador a avaliar se o candidato combina com a vaga.' },
  { q: 'Em uma entrevista de emprego, qual atitude é mais adequada?', options: ['Destacar apenas os próprios resultados, sem falar sobre dificuldades', 'Chegar no horário, ouvir as perguntas e responder com honestidade', 'Preparar respostas decoradas e evitar sair do roteiro', 'Falar sobre experiências anteriores mesmo quando não forem verdadeiras'], correct: 1, explanation: 'Pontualidade, respeito e sinceridade demonstram profissionalismo. Preparação ajuda, mas as respostas devem continuar naturais e verdadeiras.' },
  { q: 'O que significa ter carteira de trabalho assinada em um emprego formal?', options: ['Que todas as condições de trabalho podem ser definidas verbalmente', 'Que o trabalhador passa a ter estabilidade garantida no emprego', 'Que o vínculo de trabalho é registrado e segue regras trabalhistas', 'Que a empresa pode alterar livremente as condições do contrato'], correct: 2, explanation: 'O registro formaliza o vínculo de emprego e dá acesso aos direitos previstos na legislação.' },
  { q: 'Para que serve o FGTS?', options: ['Complementar a renda mensal em qualquer situação', 'Ser uma contribuição descontada diretamente do salário do trabalhador', 'Garantir uma aposentadoria adicional ao empregado', 'Formar uma reserva vinculada ao trabalhador, com saques nas situações previstas em lei'], correct: 3, explanation: 'O Fundo de Garantia é formado por depósitos feitos pelo empregador e pode ser sacado em situações previstas na legislação.' },
  { q: 'O que é trabalho em equipe?', options: ['Dividir as tarefas igualmente, independentemente das habilidades de cada pessoa', 'Colaborar, dividir responsabilidades e buscar um objetivo comum', 'Deixar as decisões importantes exclusivamente para o líder', 'Cada pessoa executar sua parte sem precisar compartilhar informações'], correct: 1, explanation: 'Uma equipe funciona melhor quando as pessoas cooperam, se comunicam e assumem suas responsabilidades.' },
  { q: 'Você não entendeu uma tarefa recebida. O que deve fazer?', options: ['Pesquisar por conta própria e entregar sem confirmar se entendeu corretamente', 'Começar pela parte mais simples e deixar as dúvidas para o final', 'Pedir a um colega que faça a tarefa como ele achar melhor', 'Perguntar e confirmar as orientações antes de executar'], correct: 3, explanation: 'Perguntar evita retrabalho e mostra responsabilidade com a qualidade da atividade.' },
  { q: 'O que são Equipamentos de Proteção Individual (EPIs)?', options: ['Equipamentos destinados a proteger o trabalhador contra riscos à saúde e à segurança', 'Itens usados para padronizar a aparência dos funcionários', 'Materiais de uso coletivo que substituem medidas de segurança do ambiente', 'Acessórios recomendados apenas para atividades consideradas muito perigosas'], correct: 0, explanation: 'EPIs, como capacetes, luvas e protetores auriculares, ajudam a reduzir a exposição a riscos no trabalho.' },
  { q: 'Ao perceber uma situação que pode causar um acidente no trabalho, o correto é:', options: ['Interromper apenas a própria atividade e aguardar alguém perceber o problema', 'Tentar corrigir a situação imediatamente, mesmo sem treinamento', 'Avisar o responsável e seguir os procedimentos de segurança', 'Registrar o ocorrido e comunicar somente ao final do expediente'], correct: 2, explanation: 'Comunicar riscos e seguir os procedimentos de segurança ajuda a prevenir acidentes.' },
  { q: 'O que caracteriza uma postura ética no ambiente profissional?', options: ['Priorizar os resultados da empresa mesmo quando isso exige omitir informações', 'Compartilhar informações internas quando isso facilita o trabalho da equipe', 'Evitar relatar erros pequenos para não prejudicar colegas', 'Agir com honestidade, respeito e responsabilidade'], correct: 3, explanation: 'Ética profissional envolve agir corretamente, respeitar as pessoas e preservar informações que devem ser confidenciais.' },
  { q: 'O que é assédio moral no ambiente de trabalho?', options: ['Uma cobrança pontual sobre uma entrega que não cumpriu o combinado', 'Condutas abusivas que humilham ou constrangem alguém de forma repetida', 'Uma divergência profissional tratada com respeito entre colegas', 'Uma avaliação de desempenho com critérios claros e oportunidade de resposta'], correct: 1, explanation: 'Humilhações e constrangimentos repetidos podem caracterizar assédio moral e não devem ser tratados como brincadeira.' },
  { q: 'Qual é uma boa forma de lidar com um feedback?', options: ['Ouvir, avaliar os pontos apresentados e buscar melhorar', 'Aceitar todas as sugestões sem avaliar se fazem sentido', 'Explicar imediatamente por que cada crítica não se aplica', 'Considerar apenas os elogios e deixar as críticas de lado'], correct: 0, explanation: 'Feedback pode ajudar a identificar pontos fortes e aspectos que precisam de desenvolvimento.' },
  { q: 'Qual alternativa apresenta um exemplo de habilidade comportamental (soft skill)?', options: ['Conhecer procedimentos de manutenção de equipamentos', 'Utilizar fórmulas e recursos avançados de planilhas', 'Comunicar-se bem e colaborar com outras pessoas', 'Operar um sistema específico de controle de estoque'], correct: 2, explanation: 'Soft skills são habilidades ligadas ao comportamento e à interação, como comunicação, empatia e colaboração.' },
  { q: 'Qual alternativa é um exemplo de habilidade técnica (hard skill)?', options: ['Manter a calma diante de situações difíceis', 'Saber utilizar um software de edição profissional', 'Organizar o tempo para cumprir prazos', 'Adaptar-se a mudanças na rotina da equipe'], correct: 1, explanation: 'Hard skills são conhecimentos técnicos que podem ser aprendidos e demonstrados, como operar ferramentas e softwares.' },
  { q: 'O que significa aprendizagem contínua na carreira?', options: ['Buscar novos cursos apenas quando surge uma exigência da empresa', 'Aprofundar-se em uma única habilidade e evitar assuntos diferentes', 'Priorizar a experiência prática e deixar de lado novas formações', 'Continuar desenvolvendo conhecimentos e habilidades ao longo da vida profissional'], correct: 3, explanation: 'Tecnologias e profissões mudam; continuar aprendendo ajuda o profissional a acompanhar essas transformações.' },
  { q: 'O que é networking?', options: ['Manter contato apenas com pessoas que trabalham na mesma área', 'Construir e manter relações profissionais de troca e colaboração', 'Divulgar o próprio currículo para o maior número possível de contatos', 'Procurar conhecidos somente quando estiver precisando de uma oportunidade'], correct: 1, explanation: 'Networking é desenvolver relações profissionais genuínas, compartilhar conhecimentos e criar oportunidades de colaboração.' },
  { q: 'O que é um contrato de trabalho?', options: ['Um registro que apresenta somente o cargo e o salário', 'Um documento interno que descreve as regras da empresa', 'Um acordo que estabelece condições e responsabilidades da relação de trabalho', 'Uma declaração que pode ser alterada unilateralmente pelo empregador'], correct: 2, explanation: 'O contrato registra condições da relação de trabalho, respeitando a legislação aplicável.' },
  { q: 'Qual é a diferença entre salário bruto e salário líquido?', options: ['Bruto é antes dos descontos; líquido é o valor após os descontos', 'Bruto inclui benefícios e líquido corresponde apenas ao salário-base', 'Líquido é o valor acordado antes dos descontos obrigatórios', 'Bruto é o valor recebido na conta e líquido é o valor informado no contrato'], correct: 0, explanation: 'O salário bruto é o valor antes dos descontos. O líquido é o que efetivamente chega ao trabalhador após os descontos aplicáveis.' },
  { q: 'O que é empreendedorismo?', options: ['Abrir um negócio a partir de uma ideia que já deu certo em outra empresa', 'Assumir riscos altos para crescer mais rápido no mercado', 'Trabalhar por conta própria sem depender de uma organização', 'Identificar oportunidades e organizar recursos para criar valor, assumindo riscos calculados'], correct: 3, explanation: 'Empreender envolve identificar problemas ou oportunidades e desenvolver soluções sustentáveis, com planejamento.' },
  { q: 'Como a tecnologia pode impactar o mundo do trabalho?', options: ['Substitui tarefas repetitivas, mas não altera as competências exigidas dos profissionais', 'Pode automatizar tarefas e também criar novas atividades e profissões', 'Reduz a necessidade de atualização profissional em setores tradicionais', 'Gera mudanças principalmente para quem trabalha diretamente com informática'], correct: 1, explanation: 'A tecnologia transforma processos, automatiza algumas atividades e aumenta a demanda por novas competências.' },
  { q: 'Qual atitude ajuda a construir uma boa reputação profissional?', options: ['Aceitar todas as demandas para demonstrar disponibilidade', 'Priorizar a rapidez, mesmo quando a qualidade fica comprometida', 'Ser confiável, cumprir combinados e tratar as pessoas com respeito', 'Evitar admitir dificuldades para transmitir segurança'], correct: 2, explanation: 'Confiança é construída no dia a dia, com responsabilidade, respeito e consistência entre o que se fala e o que se faz.' }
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
          <h1>O mundo do trabalho<br /><em>na prática.</em></h1>
          <button className="quiz-primary" onClick={() => setStarted(true)}>COMEÇAR QUIZ <span>→</span></button>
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
