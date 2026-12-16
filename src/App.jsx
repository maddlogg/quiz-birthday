import { useState } from 'react'
import { Button, InputAdornment, LinearProgress, TextField } from '@mui/material'
import { ArrowLeft, ArrowRight, Check, Heart, History, RotateCcw } from 'lucide-react'
import { messageFor, questions, scoreAnswers } from './quiz'
import { readAttempts, saveAttempts } from './history'
import { readProgress, saveProgress } from './progress'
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

function Quiz({ progress, update, saved, finish, home }) {
  const { index, answers } = progress
  const question = questions[index]
  const last = index === questions.length - 1
  const canAdvance = Boolean(answers[index].trim())

  function next(event) {
    event.preventDefault()
    if (!canAdvance) return
    if (last) finish(answers.map(answer => answer.trim()))
    else update({ index: index + 1, answers })
  }

  function changeAnswer(value) {
    const updated = [...answers]
    updated[index] = value
    update({ index, answers: updated })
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
        <Answer question={question} value={answers[index]} change={changeAnswer} />
      </div>
      <div className="navigation">
        <Button className="secondary" startIcon={<ArrowLeft />}
          onClick={() => index ? update({ index: index - 1, answers }) : home()}>
          {index ? 'Назад' : 'На главную'}
        </Button>
        <Button className="primary" type="submit" variant="contained" disabled={!canAdvance}
          endIcon={<ArrowRight />}>{last ? 'Результат' : 'Далее'}</Button>
      </div>
      {!saved && <p role="status">Браузер не смог сохранить прогресс. Не обновляйте страницу до завершения квиза.</p>}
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
  const [progress, setProgress] = useState(readProgress)
  const [showResult, setShowResult] = useState(false)
  const [view, setView] = useState(null)
  const [attempts, setAttempts] = useState(readAttempts)
  const [saved, setSaved] = useState(true)

  function updateProgress(next) {
    setProgress(next)
    setSaved(saveProgress(next))
  }

  function start() {
    setShowResult(false)
    updateProgress({ index: 0, answers: questions.map(() => '') })
  }

  function home() {
    setShowResult(false)
    updateProgress(null)
  }

  function finish(answers) {
    const attempt = { time: Date.now(), score: scoreAnswers(answers), answers }
    const updated = [attempt, ...attempts]
    updateProgress(null)
    setAttempts(updated)
    setSaved(saveAttempts(updated))
    setShowResult(true)
  }

  return (
    <main className={progress || showResult ? 'playing' : 'cover'}>
      <Decorations />
      {!progress && !showResult && <Home start={start} history={() => setView({})} />}
      {progress && (
        <Quiz progress={progress} update={updateProgress} saved={saved} finish={finish} home={home} />
      )}
      {showResult && (
        <Result score={attempts[0].score} saved={saved} home={home} start={start}
          compare={() => setView({ attempt: attempts[0] })} />
      )}
      {view && <Details attempts={attempts} view={view} setView={setView} />}
    </main>
  )
}
