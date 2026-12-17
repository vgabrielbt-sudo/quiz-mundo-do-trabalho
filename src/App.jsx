import { useCallback, useEffect, useMemo, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

const DEFAULT_QUESTIONS = [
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
const TEAM_KEY = 'trampo-team'
const HOST_KEY = 'trampo-host'

export default function App() {
  const [mode, setMode] = useState('home')
  const [code, setCode] = useState('')
  const [teamName, setTeamName] = useState('')
  const [room, setRoom] = useState(null)
  const [teams, setTeams] = useState([])
  const [answers, setAnswers] = useState([])
  const [teamId, setTeamId] = useState('')
  const [hostToken, setHostToken] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const currentQuestion = room?.questions?.[room.current_index]
  const myAnswer = answers.find(a => a.team_id === teamId && a.question_index === room?.current_index)
  const scoreRows = useMemo(() => teams.map(team => ({
    ...team,
    score: answers.filter(a => a.team_id === team.id).reduce((sum, a) => sum + (a.points || 0), 0)
  })).sort((a, b) => b.score - a.score), [teams, answers])

  const refreshRoom = useCallback(async (roomId) => {
    if (!supabase || !roomId) return
    const [roomResult, teamResult, answerResult] = await Promise.all([
      supabase.from('rooms').select('*').eq('id', roomId).single(),
      supabase.from('teams').select('*').eq('room_id', roomId).order('created_at'),
      supabase.from('answers').select('*').eq('room_id', roomId)
    ])
    if (roomResult.data) setRoom(roomResult.data)
    if (teamResult.data) setTeams(teamResult.data)
    if (answerResult.data) setAnswers(answerResult.data)
  }, [])

  const openRoom = useCallback(async (roomCode, nextMode, credentials = {}) => {
    const { data, error: lookupError } = await supabase.from('rooms').select('*').eq('code', roomCode.toUpperCase()).single()
    if (lookupError || !data) throw new Error('Não encontrei essa sala. Confere o código.')
    setRoom(data)
    setCode(data.code)
    setMode(nextMode)
    if (credentials.teamId) setTeamId(credentials.teamId)
    if (credentials.token) setHostToken(credentials.token)
    await refreshRoom(data.id)
  }, [refreshRoom])

  useEffect(() => {
    if (!supabase) return
    const savedHost = localStorage.getItem(HOST_KEY)
    const savedTeam = localStorage.getItem(TEAM_KEY)
    if (savedHost) {
      try {
        const parsed = JSON.parse(savedHost)
        openRoom(parsed.code, 'host', { token: parsed.token }).catch(() => localStorage.removeItem(HOST_KEY))
      } catch { localStorage.removeItem(HOST_KEY) }
    } else if (savedTeam) {
      try {
        const parsed = JSON.parse(savedTeam)
        openRoom(parsed.code, 'team', { teamId: parsed.teamId }).catch(() => localStorage.removeItem(TEAM_KEY))
      } catch { localStorage.removeItem(TEAM_KEY) }
    }
  }, [openRoom])

  useEffect(() => {
    if (!supabase || !room?.id) return
    const channel = supabase.channel('room-' + room.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms', filter: 'id=eq.' + room.id }, () => refreshRoom(room.id))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'teams', filter: 'room_id=eq.' + room.id }, () => refreshRoom(room.id))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'answers', filter: 'room_id=eq.' + room.id }, () => refreshRoom(room.id))
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [room?.id, refreshRoom])

  async function createRoom() {
    setBusy(true); setError('')
    try {
      const { data, error: rpcError } = await supabase.rpc('create_room', { p_questions: DEFAULT_QUESTIONS })
      if (rpcError) throw rpcError
      const token = data.host_token
      localStorage.setItem(HOST_KEY, JSON.stringify({ code: data.code, token }))
      await openRoom(data.code, 'host', { token })
    } catch (e) { setError(e.message || 'Não foi possível criar a sala.') }
    finally { setBusy(false) }
  }

  async function joinRoom() {
    setBusy(true); setError('')
    try {
      if (!teamName.trim()) throw new Error('Digite o nome da equipe.')
      const { data, error: rpcError } = await supabase.rpc('join_team', { p_code: code.trim().toUpperCase(), p_name: teamName.trim() })
      if (rpcError) throw rpcError
      localStorage.setItem(TEAM_KEY, JSON.stringify({ code: code.trim().toUpperCase(), teamId: data.team_id }))
      await openRoom(code.trim(), 'team', { teamId: data.team_id })
    } catch (e) { setError(e.message || 'Não foi possível entrar na sala.') }
    finally { setBusy(false) }
  }

  async function submitAnswer(optionIndex) {
    if (!currentQuestion || myAnswer || room.revealed || busy) return
    setBusy(true); setError(''); setNotice('')
    try {
      const { data, error: rpcError } = await supabase.rpc('submit_answer', {
        p_code: room.code, p_team_id: teamId, p_option_index: optionIndex
      })
      if (rpcError) throw rpcError
      if (data.already_answered) setNotice('Sua equipe já respondeu esta pergunta.')
      else setNotice('Resposta registrada!')
      await refreshRoom(room.id)
    } catch (e) { setError(e.message || 'Não foi possível registrar a resposta.') }
    finally { setBusy(false) }
  }

  async function hostAction(action) {
    setBusy(true); setError('')
    try {
      const { error: rpcError } = await supabase.rpc(action, { p_code: room.code, p_token: hostToken })
      if (rpcError) throw rpcError
      await refreshRoom(room.id)
    } catch (e) { setError(e.message || 'Não foi possível executar a ação.') }
    finally { setBusy(false) }
  }

  function leaveRoom() {
    localStorage.removeItem(HOST_KEY); localStorage.removeItem(TEAM_KEY)
    setRoom(null); setTeams([]); setAnswers([]); setTeamId(''); setHostToken('')
    setMode('home'); setError(''); setNotice('')
  }

  if (!supabase) return <main className="setup"><div className="setup-card"><span className="eyebrow">TRAMPO EM JOGO</span><h1>Falta conectar o banco de dados.</h1><p>Crie um projeto gratuito no Supabase, execute o arquivo <code>supabase/schema.sql</code> no SQL Editor e configure as variáveis <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> na Vercel.</p><p>O passo a passo está no README do repositório.</p></div></main>

  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={e => {e.preventDefault(); leaveRoom()}}><span className="brand-mark">T</span><span>TRAMPO <b>EM JOGO</b></span></a><span className="top-note">QUIZ • MUNDO DO TRABALHO</span></header>
    {error && <div className="toast error">{error}<button onClick={() => setError('')}>×</button></div>}
    {notice && <div className="toast">{notice}<button onClick={() => setNotice('')}>×</button></div>}

    {mode === 'home' && <section className="home-grid">
      <div className="hero-copy"><span className="eyebrow">APRENDER • DISPUTAR • EVOLUIR</span><h1>O mundo do trabalho<br/><em>na prática.</em></h1><p>Quatro equipes. Perguntas rápidas. Estratégia, conhecimento e uma disputa até a última rodada.</p><div className="hero-line"><span></span> PRONTO PARA COMEÇAR?</div></div>
      <div className="entry-card">
        <div className="card-section"><span className="number">01 / APRESENTADOR</span><h2>Comandar o jogo</h2><p>Crie uma sala e projete a tela para toda a turma.</p><button className="primary-btn full" disabled={busy} onClick={createRoom}>{busy ? 'CRIANDO...' : 'CRIAR NOVA PARTIDA'} <span>↗</span></button></div>
        <div className="card-divider"></div>
        <div className="card-section"><span className="number">02 / EQUIPE</span><h2>Entrar na partida</h2><p>Use o código exibido no projetor.</p><label>CÓDIGO DA SALA</label><input className="code-input" maxLength="6" placeholder="EX.: A8K2QF" value={code} onChange={e => setCode(e.target.value.toUpperCase())}/><label>NOME DA EQUIPE</label><input placeholder="Ex.: Equipe Azul" value={teamName} onChange={e => setTeamName(e.target.value)} maxLength={24}/><button className="secondary-btn full" disabled={busy || code.trim().length < 4} onClick={joinRoom}>ENTRAR NA PARTIDA <span>→</span></button></div>
      </div>
    </section>}

    {mode === 'host' && room && <section className="host-view">
      <div className="host-heading"><div><span className="eyebrow">PAINEL DO APRESENTADOR</span><h1>Controle da partida</h1></div><div className="room-code"><small>CÓDIGO PARA AS EQUIPES</small><strong>{room.code}</strong></div></div>
      {room.status === 'finished' ? <div className="finished-panel"><span className="eyebrow">FIM DE JOGO</span><h2>Essa foi a última pergunta.</h2><p>Confira a classificação final das equipes.</p><Scoreboard rows={scoreRows}/><button className="primary-btn" onClick={leaveRoom}>ENCERRAR PAINEL</button></div> : <div className="host-layout">
        <div className="question-panel"><div className="question-meta"><span>PERGUNTA {room.current_index + 1} <i>/ {room.questions.length}</i></span><span className={room.revealed ? 'status revealed' : 'status'}>{room.revealed ? 'RESPOSTA REVELADA' : 'AGUARDANDO RESPOSTAS'}</span></div><h2>{currentQuestion?.q}</h2><div className="options-grid">{currentQuestion?.options.map((option, i) => <div className={'option-tile ' + (room.revealed ? (i === currentQuestion.correct ? 'correct' : 'wrong') : '')} key={i}><b>{LETTERS[i]}</b><span>{option}</span>{room.revealed && <strong>{i === currentQuestion.correct ? 'CORRETA' : 'ERRADA'}</strong>}</div>)}</div>
          {room.revealed && <div className="explanation"><b>POR QUÊ?</b><p>{currentQuestion.explanation}</p></div>}
          <div className="host-actions">{!room.revealed ? <button className="primary-btn" disabled={busy} onClick={() => hostAction('reveal_answer')}>REVELAR RESPOSTA <span>→</span></button> : <button className="primary-btn" disabled={busy} onClick={() => hostAction('next_question')}>{room.current_index === room.questions.length - 1 ? 'VER RESULTADO FINAL' : 'PRÓXIMA PERGUNTA'} <span>→</span></button>}<span className="action-hint">{room.revealed ? 'Avance quando terminar a explicação.' : 'As equipes respondem pelos celulares.'}</span></div>
        </div>
        <aside className="side-panel"><div className="side-title"><h3>PLACAR AO VIVO</h3><span>{teams.length} EQUIPES</span></div><Scoreboard rows={scoreRows}/><div className="response-status"><h3>RESPOSTAS DESTA RODADA</h3>{teams.length === 0 ? <p className="muted">Aguardando as equipes entrarem...</p> : teams.map(team => { const a = answers.find(x => x.team_id === team.id && x.question_index === room.current_index); return <div className="team-status" key={team.id}><span className="team-dot"></span><span>{team.name}</span><b>{a ? (room.revealed ? (a.is_correct ? 'ACERTOU' : 'ERROU') : 'RESPONDEU') : 'AGUARDANDO'}</b></div> })}</div></aside>
      </div>}
    </section>}

    {mode === 'team' && room && <section className="team-view">
      <div className="team-top"><div><span className="eyebrow">SALA {room.code}</span><h1>{teams.find(t => t.id === teamId)?.name || 'Sua equipe'}</h1></div><div className="team-round">PERGUNTA <b>{Math.min(room.current_index + 1, room.questions.length)}</b><span> / {room.questions.length}</span></div></div>
      {room.status === 'finished' ? <div className="team-wait"><span className="eyebrow">FIM DE JOGO</span><h2>Partida encerrada.</h2><p>Veja a classificação no projetor.</p></div> : <div className="team-question">
        {!room.revealed ? <><span className="eyebrow">{myAnswer ? 'RESPOSTA REGISTRADA' : 'ESCOLHA UMA ALTERNATIVA'}</span><h2>{currentQuestion?.q}</h2><div className="team-options">{currentQuestion?.options.map((option, i) => <button key={i} disabled={!!myAnswer || busy} onClick={() => submitAnswer(i)} className={'team-option ' + (myAnswer?.option_index === i ? 'selected' : '')}><b>{LETTERS[i]}</b><span>{option}</span>{myAnswer?.option_index === i && <i>✓</i>}</button>)}</div><p className="team-footnote">{myAnswer ? 'Agora aguarde o apresentador revelar a resposta.' : 'A primeira equipe a acertar ganha 2 pontos. As demais equipes que acertarem ganham 1 ponto.'}</p></> : <div className="answer-reveal"><span className="eyebrow">RESPOSTA REVELADA</span><h2>{myAnswer ? (myAnswer.is_correct ? 'Vocês acertaram!' : 'Dessa vez não foi.') : 'Tempo encerrado!'}</h2><div className="correct-answer"><small>ALTERNATIVA CORRETA</small><strong>{LETTERS[currentQuestion.correct]} — {currentQuestion.options[currentQuestion.correct]}</strong></div>{myAnswer && <p className="earned-points">+{myAnswer.points} {myAnswer.points === 1 ? 'PONTO' : 'PONTOS'}</p>}<p>{currentQuestion.explanation}</p><span className="waiting-note">Aguardando a próxima pergunta...</span></div>}
      </div>}
      <div className="team-bottom"><span>TRAMPO EM JOGO</span><span>FOCO NA EQUIPE. RESPEITO NA DISPUTA.</span></div>
    </section>}
  </main>
}

function Scoreboard({ rows }) {
  return <div className="scoreboard">{rows.length === 0 ? <p className="muted">As equipes aparecerão aqui.</p> : rows.map((team, i) => <div className={'score-row ' + (i === 0 ? 'leader' : '')} key={team.id}><span className="rank">{String(i + 1).padStart(2, '0')}</span><span className="score-name">{team.name}</span><strong>{team.score}<small> pts</small></strong></div>)}</div>
}
