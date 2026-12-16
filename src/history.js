import { questions, scoreAnswers } from './quiz'

const key = 'birthday-quiz:attempts:v1'

export function readAttempts() {
  try {
    const attempts = JSON.parse(localStorage.getItem(key))
    return Array.isArray(attempts) ? attempts.filter(attempt =>
      Number.isFinite(attempt?.time) &&
      Array.isArray(attempt.answers) && attempt.answers.length === questions.length &&
      attempt.answers.every(answer => typeof answer === 'string') &&
      attempt.score === scoreAnswers(attempt.answers)
    ) : []
  } catch {
    return []
  }
}

export function saveAttempts(attempts) {
  try {
    localStorage.setItem(key, JSON.stringify(attempts))
    return true
  } catch {
    return false
  }
}
