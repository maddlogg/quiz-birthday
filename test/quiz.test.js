import test from 'node:test'
import assert from 'node:assert/strict'
import { isCorrect, messageFor, questions, scoreAnswers } from '../src/quiz.js'

const correct = ['157', 'Мохаммадовна', 'Осень', 'Правда', 'Правда', 'Правда',
  'Правда', 'Правда', 'Ложь', 'Горы', 'Утро', 'Рыба']

test('Порядок, количество и правильные ответы', () => {
  assert.equal(questions.length, 12)
  assert.equal(scoreAnswers(correct), 12)
  assert.equal(scoreAnswers(correct.map(() => '')), 0)
  assert.deepEqual(questions.slice(9).map(q => q.options),
    [['Горы', 'Море'], ['Утро', 'Ночь'], ['Мясо', 'Рыба']])
})

test('Учитываются пробелы, регистр и варианты отчества', () => {
  for (const value of [' Мохаммадовна ', 'МОХОМАДОВНА', 'моХамаДовна']) {
    assert.ok(isCorrect(questions[1], value))
  }
  assert.ok(!isCorrect(questions[1], 'Мохоммадовна'))
  assert.ok(isCorrect(questions[2], ' ОСЕНЬ '))
  assert.ok(!isCorrect(questions[0], '1570'))
})

test('Сообщение для каждого результата от 0 до 12', () => {
  const messages = ['Не расстраивайтесь', 'Вы хорошо постарались', 'Это было близко',
    'Вы почти сделали это', 'Вы невероятны!']
  for (let score = 0; score <= 12; score++) {
    const answers = correct.map((value, i) => i < score ? value : 'нет')
    assert.equal(scoreAnswers(answers), score)
    assert.ok(messageFor(score).startsWith(messages[Math.floor(score / 3)]))
  }
})
