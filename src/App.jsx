import { useState } from 'react'
import { Button, InputAdornment, LinearProgress, TextField } from '@mui/material'
import { ArrowLeft, ArrowRight, Check, Heart, History, RotateCcw } from 'lucide-react'
import { messageFor, questions, scoreAnswers } from './quiz'
import { readAttempts, saveAttempts } from './history'
import Decorations from './Decorations'
import Details from './Details'
import bow from './assets/bow.webp'

function Home({ start, history }) {
  return (
    <section className="home appear">
      <img className="bow" src={bow} alt="" />
      <h1>Кто лучше всех<br />знает <em>именинницу?</em></h1>
      <div className="divider" aria-hidden="true"><Heart size={20} fill="currentColor" /></div>
      <Button variant="contained" className="primary start" endIcon={<ArrowRight />}
        onClick={start}>Начать квиз</Button>
      <Button className="secondary history" startIcon={<History />} onClick={history}>
        История прохождений
      </Button>
    </section>
  )
}

function Answer({ question, value, change }) {
  if (question.options) {
    return (
      <div className="options" role="group" aria-labelledby="prompt">
        {question.options.map(option => (
          <Button key={option} variant="outlined" aria-pressed={value === option}
            onClick={() => change(option)}>
            {value === option && <Check size={18} />} {option}
          </Button>
        ))}
      </div>
    )
  }
  return (
    <TextField fullWidth placeholder="Ваш ответ" value={value} autoComplete="off"
      onChange={event => change(event.target.value)}
      slotProps={{
        htmlInput: {
          'aria-labelledby': 'prompt',
          inputMode: question.unit ? 'numeric' : 'text',
          maxLength: 100,
        },
        input: {
          endAdornment: question.unit && <InputAdornment position="end">{question.unit}</InputAdornment>,
        },
      }}
    />
  )
}

function Quiz({ finish, home }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(() => questions.map(() => ''))
  const question = questions[index]
  const last = index === questions.length - 1
  const canAdvance = Boolean(answers[index].trim())

  function next(event) {
    event.preventDefault()
    if (!canAdvance) return
    if (last) finish(answers.map(answer => answer.trim()))
    else setIndex(index + 1)
  }

  return (
    <form className="panel appear" onSubmit={next}>
      <img className="bow" src={bow} alt="" />
      <LinearProgress variant="determinate" value={(index + 1) / questions.length * 100}
        aria-label="Прогресс квиза" />
      <div key={index} className="question appear">
        <div aria-live="polite">
          <p className="label">{question.section}</p>
          <h1 id="prompt">{question.prompt}</h1>
        </div>
        <Answer question={question} value={answers[index]}
          change={value => setAnswers(answers.map((answer, i) => i === index ? value : answer))} />
      </div>
      <div className="navigation">
        <Button className="secondary" startIcon={<ArrowLeft />}
          onClick={() => index ? setIndex(index - 1) : home()}>
          {index ? 'Назад' : 'На главную'}
        </Button>
        <Button className="primary" type="submit" variant="contained" disabled={!canAdvance}
          endIcon={<ArrowRight />}>{last ? 'Результат' : 'Далее'}</Button>
      </div>
    </form>
  )
}

function Result({ score, saved, compare, start, home }) {
  return (
    <section className="panel result appear">
      <img className="bow" src={bow} alt="" />
      <p className="label">Ваш результат</p>
      <h1>{score} из {questions.length} <em>{Math.round(score / questions.length * 100)}%</em></h1>
      <p className="message">{messageFor(score)}</p>
      <Button variant="contained" className="primary" onClick={compare}>Сравнить ответы</Button>
      <Button className="secondary" startIcon={<RotateCcw />} onClick={start}>Пройти заново</Button>
      <Button className="secondary" startIcon={<ArrowLeft />} onClick={home}>На главную</Button>
      {!saved && <p role="status">Браузер не смог сохранить историю. Она доступна до обновления страницы.</p>}
    </section>
  )
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [view, setView] = useState(null)
  const [attempts, setAttempts] = useState(readAttempts)
  const [saved, setSaved] = useState(true)
  const start = () => setScreen('quiz')
  const home = () => setScreen('home')

  function finish(answers) {
    const attempt = { time: Date.now(), score: scoreAnswers(answers), answers }
    const updated = [attempt, ...attempts]
    setAttempts(updated)
    setSaved(saveAttempts(updated))
    setScreen('result')
  }

  return (
    <main className={screen === 'home' ? 'cover' : 'playing'}>
      <Decorations />
      {screen === 'home' && <Home start={start} history={() => setView({})} />}
      {screen === 'quiz' && <Quiz finish={finish} home={home} />}
      {screen === 'result' && (
        <Result score={attempts[0].score} saved={saved} home={home} start={start}
          compare={() => setView({ attempt: attempts[0] })} />
      )}
      {view && <Details attempts={attempts} view={view} setView={setView} />}
    </main>
  )
}
