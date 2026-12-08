import RecruitmentCollage from './RecruitmentCollage'
import styles from './RecruitmentCollage.module.css'

/* ============================================================
   ДАНІ КРОКІВ — Ukrainian only (spec_theme.md)
   ============================================================ */

const STEPS = [
  {
    index: 1,
    tag: 'КРОК 01',
    shortLabel: 'Заявка',
    title: 'Подача заявки',
    description:
      "Заповни коротку форму на сайті або зв'яжись з нами напряму. Ми працюємо на пряму. Всі ваші дані конфіденційні — не передаємо третім особам(ТЦК) тощо.",
    image: '/images/recruitment_path/1 step.webp',
    bgGradient: 'linear-gradient(135deg, #f8f5f2 0%, #ede8e0 100%)',
  },
  {
    index: 2,
    tag: 'КРОК 02',
    shortLabel: 'Дзвінок',
    title: 'Дзвінок рекрутера',
    description:
      "Рекрутер зв'язується з вами та проводить консультацію. Ми розповімо про умови служби, завдання та відповімо на всі ваші питання.",
    image: '/images/recruitment_path/2 step.webp',
    bgGradient: 'linear-gradient(135deg, #f2f5f8 0%, #e0e8ed 100%)',
  },
  {
    index: 3,
    tag: 'КРОК 03',
    shortLabel: 'Підбір вакансії',
    title: 'Підбір вакансії',
    description:
      'Разом з рекрутером визначаємо найбільш відповідну вакансію зважаючи на твій досвід, навички та фізичну підготовку.',
    image: '/images/recruitment_path/3 step.webp',
    bgGradient: 'linear-gradient(135deg, #f5f8f2 0%, #e8ede0 100%)',
  },
  {
    index: 4,
    tag: 'КРОК 04',
    shortLabel: 'Злагодження',
    title: 'Базова підготовка',
    description:
      'БЗВП — базова військова підготовка. Проходження базової підготовки тривалістю 51 день. Отримання первинних тактичних навичок у складі підрозділу',
    image: '/images/recruitment_path/4 step.webp',
    bgGradient: 'linear-gradient(135deg, #f8f2f0 0%, #ede0e0 100%)',
  },
  {
    index: 5,
    tag: 'КРОК 05',
    shortLabel: 'Служба',
    title: 'Початок служби',
    description:
      'Ти стаєш частиною 93-го ОБРЕБ. Виконання бойових (спеціальних) завдань у складі досвідченої команди. Разом з нами до Перемоги.',
    image: '/images/recruitment_path/5 step.webp',
    bgGradient: 'linear-gradient(135deg, #f5f0f8 0%, #e8e0ed 100%)',
  },
] as const

/* ============================================================
   ГОЛОВНИЙ КОМПОНЕНТ
   ============================================================ */

export default function RecruitmentPath() {
  return (
    <section
      id="recruitment-path"
      aria-label="Шлях рекрутингу — етапи вступу до 93 ОБРЕБ"
      className={styles.section}
    >
      {/* Верхня оранжева акцентна лінія (перехід від темного фону) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, transparent 0%, #ff5a00 35%, #ff5a00 65%, transparent 100%)',
        }}
      />

      <div className={styles.content}>
        <RecruitmentCollage steps={STEPS} />
      </div>
    </section>
  )
}
