import test from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../src/quiz.js'
import { migrateSessionProgress, readProgress, saveProgress } from '../src/progress.js'

function mockStorage(t, name = 'localStorage') {
  const data = new Map()
  Object.defineProperty(globalThis, name, {
    configurable: true,
    value: {
      getItem: key => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    },
  })
  t.after(() => { delete globalThis[name] })
}

test('Прежняя попытка переносится один раз и не заменяет новую', t => {
  mockStorage(t)
  mockStorage(t, 'sessionStorage')
  const key = 'birthday-quiz:progress:v1'
  const previous = { index: 1, answers: questions.map(q => q.answer) }
  sessionStorage.setItem(key, JSON.stringify(previous))
  migrateSessionProgress()
  assert.deepEqual(readProgress(), previous)
  assert.equal(sessionStorage.getItem(key), null)

  const current = { ...previous, index: 2 }
  saveProgress(current)
  sessionStorage.setItem(key, JSON.stringify(previous))
  migrateSessionProgress()
  assert.deepEqual(readProgress(), current)
  saveProgress(null)
  migrateSessionProgress()
  assert.equal(readProgress(), null)
})

test('Прогресс сохраняет незаконченный ввод и ответы на следующих вопросах', t => {
  mockStorage(t)
  assert.equal(readProgress(), null)
  const answers = questions.map(q => q.answer)
  answers[1] = ' Моха'
  assert.ok(saveProgress({ index: 1, answers }))
  assert.deepEqual(readProgress(), { index: 1, answers })
  assert.ok(saveProgress(null))
  assert.equal(readProgress(), null)
})

test('Несовместимый прогресс не загружается', t => {
  mockStorage(t)
  const answers = questions.map(q => q.answer)
  for (const index of [-1, 0.5, questions.length]) {
    saveProgress({ index, answers })
    assert.equal(readProgress(), null)
  }
  saveProgress({ index: 0, answers: [] })
  assert.equal(readProgress(), null)
  answers[3] = 'Нет'
  saveProgress({ index: 3, answers })
  assert.equal(readProgress(), null)
})
