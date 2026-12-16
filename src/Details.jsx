import { Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material'
import { ArrowLeft, ChevronRight, CircleCheck, CircleX, History, X } from 'lucide-react'
import { isCorrect, questions } from './quiz'

const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })

function Comparison({ attempt }) {
  return (
    <>
      <p className="summary">{date.format(attempt.time)} · {attempt.score} из {questions.length}</p>
      <ol className="comparison">
        {questions.map((question, index) => {
          const answer = attempt.answers[index]
          const correct = isCorrect(question, answer)
          const Icon = correct ? CircleCheck : CircleX
          return (
            <li key={question.prompt}>
              <Icon size={21} color={correct ? '#29765c' : '#c53860'}
                aria-label={correct ? 'Верно' : 'Неверно'} role="img" />
              <div>
                <h3>{question.prompt}</h3>
                <p>Ваш ответ — <b>{answer} {question.unit}</b></p>
                <p>Правильный ответ — <b>{question.answer} {question.unit}</b></p>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}

export default function Details({ attempts, view, setView }) {
  const close = () => setView(null)
  const { attempt, fromHistory } = view
  return (
    <Dialog open onClose={close} fullWidth maxWidth="sm" aria-labelledby="dialog-title"
      className="details">
      <DialogTitle id="dialog-title">
        {fromHistory && (
          <IconButton aria-label="К истории" onClick={() => setView({})}><ArrowLeft /></IconButton>
        )}
        {attempt ? 'Сравнение ответов' : 'История прохождений'}
        <IconButton aria-label="Закрыть" onClick={close}><X /></IconButton>
      </DialogTitle>
      <DialogContent key={attempt?.time}>
        {attempt ? <Comparison attempt={attempt} /> : attempts.length ? (
          attempts.map(item => (
            <Button className="record" key={item.time}
              onClick={() => setView({ attempt: item, fromHistory: true })}>
              <span>{date.format(item.time)}</span>
              <b>{item.score} из {questions.length}</b><ChevronRight size={18} />
            </Button>
          ))
        ) : (
          <div className="empty">
            <History size={36} />
            <p>Здесь появятся результаты после первого прохождения квиза.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
