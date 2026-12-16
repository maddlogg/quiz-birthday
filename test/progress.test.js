import test from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../src/quiz.js'
import { readProgress, saveProgress } from '../src/progress.js'

function mockStorage(t) {
  const data = new Map()
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      getItem: key => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    },
  })
  t.after(() => { delete globalThis.sessionStorage })
}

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
