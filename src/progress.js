import { questions } from './quiz.js'

const key = 'birthday-quiz:progress:v1'

export function migrateSessionProgress() {
  try {
    const previous = sessionStorage.getItem(key)
    if (previous === null) return
    if (localStorage.getItem(key) === null) localStorage.setItem(key, previous)
    sessionStorage.removeItem(key)
  } catch {
    // Недоступность старого хранилища не должна мешать запуску квиза.
  }
}

export function readProgress() {
  try {
    const progress = JSON.parse(localStorage.getItem(key))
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
    if (progress === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}
