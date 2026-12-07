export const VACANCY_APPLICATION_EVENT = 'vacancy-application'

export function openVacancyApplication(title: string) {
  const form = document.getElementById('recruiting-form')
  if (!form) return

  form.dispatchEvent(new CustomEvent<string>(VACANCY_APPLICATION_EVENT, { detail: title }))
  form.focus({ preventScroll: true })
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  form.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
}
