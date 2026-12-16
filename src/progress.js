import { questions } from './quiz.js'

const key = 'birthday-quiz:progress:v1'

export function readProgress() {
  try {
    const progress = JSON.parse(sessionStorage.getItem(key))
    if (!progress) return null
    const { index, answers } = progress
    if (!Number.isInteger(index) || index < 0 || index >= questions.length) return null
    if (!Array.isArray(answers) || answers.length !== questions.length) return null

    const valid = answers.every((answer, i) => {
      if (typeof answer !== 'string' || (i < index && !answer.trim())) return false
      const { options } = questions[i]
      return !options || answer === '' || options.includes(answer)
    })
    return valid ? { index, answers } : null
  } catch {
    return null
  }
}

export function saveProgress(progress) {
  try {
    if (progress === null) sessionStorage.removeItem(key)
    else sessionStorage.setItem(key, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}
