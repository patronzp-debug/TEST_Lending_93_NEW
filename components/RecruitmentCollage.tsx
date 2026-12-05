import Image from 'next/image'
import styles from './RecruitmentCollage.module.css'

type RecruitmentStep = {
  readonly index: number
  readonly title: string
  readonly description: string
}

const PHOTOS: Record<number, { src: string; alt: string }> = {
  1: {
    src: '/images/recruitment_path/collage/application.webp',
    alt: 'Руки з телефоном біля вікна за дерев’яним столом',
  },
  2: {
    src: '/images/recruitment_path/collage/phone-call.webp',
    alt: 'Жінка розмовляє телефоном біля вікна',
  },
  4: {
    src: '/images/recruitment_path/collage/training.webp',
    alt: 'Навчальний клас із зошитом на столі в сонячному світлі',
  },
  5: {
    src: '/images/recruitment_path/collage/team.webp',
    alt: 'Ілюстративний кадр: військовослужбовці спілкуються після навчання',
  },
}

function StepCopy({ step }: { step: RecruitmentStep }) {
  return (
    <div className={styles.stepCopy}>
      <span className={styles.number} aria-hidden="true">
        {String(step.index).padStart(2, '0')}
      </span>
      <div className={styles.words}>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </div>
  )
}

export default function RecruitmentCollage({
  steps,
}: {
  steps: readonly RecruitmentStep[]
}) {
  return (
    <div className={styles.collage}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Рекрутинг / Процес</p>
        <div className={styles.headingRow}>
          <h2>Шлях кандидата</h2>
          <span className={styles.headingRule} aria-hidden="true" />
        </div>
        <p className={styles.intro}>
          5 кроків від рішення — до початку служби в лавах 93-го ОБРЕБ
        </p>
      </header>

      <ol className={styles.steps} aria-label="П’ять кроків до початку служби">
        {steps.map((step) => {
          const photo = PHOTOS[step.index]
          const isFeature = step.index === 2 || step.index === 5
          const layout = isFeature
            ? styles.featureStep
            : photo
              ? styles.splitStep
              : styles.typeStep

          return (
            <li key={step.index} className={`${styles.step} ${layout}`}>
              {photo && (
                <div className={styles.photo}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={isFeature
                      ? '(min-width: 1440px) 1280px, 100vw'
                      : '(max-width: 640px) 100vw, (max-width: 1023px) 50vw, (min-width: 1440px) 640px, 45vw'}
                    className={styles.image}
                  />
                </div>
              )}
              <StepCopy step={step} />
            </li>
          )
        })}
      </ol>
    </div>
  )
}
