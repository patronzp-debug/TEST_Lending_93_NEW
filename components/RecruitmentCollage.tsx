import styles from './RecruitmentCollage.module.css'

type RecruitmentStep = {
  readonly index: number
  readonly title: string
  readonly description: string
}

const VIDEOS: Record<number, { src: string; poster: string }> = {
  1: {
    src: '/videos/recruitment_path/application.webm',
    poster: '/images/recruitment_path/collage/application.webp',
  },
  2: {
    src: '/videos/recruitment_path/phone-call.webm',
    poster: '/images/recruitment_path/collage/phone-call.webp',
  },
  4: {
    src: '/videos/recruitment_path/training.webm',
    poster: '/images/recruitment_path/collage/training.webp',
  },
  5: {
    src: '/videos/recruitment_path/team.webm',
    poster: '/images/recruitment_path/collage/team.webp',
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
          const video = VIDEOS[step.index]
          const isFeature = step.index === 2 || step.index === 5
          const layout = isFeature
            ? styles.featureStep
            : video
              ? styles.splitStep
              : styles.typeStep

          return (
            <li key={step.index} className={`${styles.step} ${layout}`}>
              {video && (
                <div className={styles.photo}>
                  <video
                    className={`${styles.image} ${styles.video}`}
                    aria-hidden="true"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={video.poster}
                  >
                    <source src={video.src} type="video/webm" />
                  </video>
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
