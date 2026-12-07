'use client'

import VacancyCatalog from '@/components/VacancyCatalog'
import styles from './Vacancies.module.css'

export default function Vacancies() {
  return (
    <section
      id="vacancies"
      aria-label="Відкриті позиції"
      className={styles.section}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <VacancyCatalog />
      </div>
    </section>
  )
}
