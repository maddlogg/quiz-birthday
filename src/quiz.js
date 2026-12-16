function statement(prompt, answer = 'Правда') {
  return { section: 'Правда или ложь?', prompt, answer, options: ['Правда', 'Ложь'] }
}

function preference(first, second, answer) {
  return {
    section: 'Что предпочитает именинница?',
    prompt: `${first} или ${second.toLowerCase()}?`,
    options: [first, second],
    answer,
  }
}

export const questions = [
  {
    section: 'Об имениннице',
    prompt: 'Какой рост у именинницы (с точностью до сантиметра)?',
    answer: '157',
    unit: 'см',
  },
  {
    section: 'Об имениннице',
    prompt: 'Отчество именинницы?',
    answer: 'Мохаммадовна',
    alternatives: ['мохомадовна', 'мохамадовна'],
  },
  {
    section: 'Об имениннице',
    prompt: 'Какое любимое время года?',
    answer: 'Осень',
  },
  statement('Моё первое домашнее животное — собака'),
  statement('Пыталась научиться играть на гитаре'),
  statement('В школе мечтала стать дизайнером'),
  statement('Самостоятельно учила итальянский'),
  statement('В день, когда я родилась, в нашем городе была снежная метель'),
  statement('Когда я родилась, папа хотел меня назвать Софией', 'Ложь'),
  preference('Горы', 'Море', 'Горы'),
  preference('Утро', 'Ночь', 'Утро'),
  preference('Мясо', 'Рыба', 'Рыба'),
]

export function isCorrect(question, value) {
  const normalized = value.trim().toLowerCase()
  return question.answer.toLowerCase() === normalized ||
    Boolean(question.alternatives?.includes(normalized))
}

export function scoreAnswers(answers) {
  return questions.filter((question, index) => isCorrect(question, answers[index])).length
}

export function messageFor(score) {
  if (score < 3) return 'Не расстраивайтесь, у вас еще будет шанс узнать друг друга получше)'
  if (score < 6) return 'Вы хорошо постарались, но всегда есть то, к чему стремиться'
  if (score < 9) return 'Это было близко, но вы сделали все, что было в ваших силах :)'
  if (score < 12) return 'Вы почти сделали это, в следующий раз вам точно улыбнется удача'
  return 'Вы невероятны! Вы знаете именинницу лучше всех!'
}
