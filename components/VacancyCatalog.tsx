'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import Image from 'next/image'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ClipboardList, Cross,
  FileText, Laptop, Layers, LayoutGrid, Shirt, Soup, Truck, UsersRound, Wallet, Wrench, X,
} from 'lucide-react'
import {
  VACANCIES,
  VACANCY_BENEFITS,
  VACANCY_CATEGORIES,
  type VacancyBenefit,
  type VacancyCategory,
  type VacancyCategoryId,
  type VacancyItem,
} from '@/constants/vacancies'
import { openVacancyApplication } from '@/lib/vacancyApplication'
import styles from './Vacancies.module.css'

const TABLET_QUERY = '(min-width: 768px)'
const DESKTOP_QUERY = '(min-width: 1200px)'
const CARD_SIZES = '(min-width: 1200px) 24vw, (min-width: 768px) 44vw, 86vw'
const MOUSE_WHEEL_THRESHOLD = 50
const MOUSE_WHEEL_COOLDOWN = 550
const categoriesById = new Map(VACANCY_CATEGORIES.map(category => [category.id, category]))
const categoryIcons = { Cross, FileText, Laptop, Soup, Truck, Wrench }
const benefitIcons = { pay: Wallet, uniform: Shirt, training: BookOpen, team: UsersRound }

function subscribeToResponsiveWidth(onChange: () => void) {
  const queries = [TABLET_QUERY, DESKTOP_QUERY].map(query => window.matchMedia(query))
  queries.forEach(query => query.addEventListener('change', onChange))
  return () => queries.forEach(query => query.removeEventListener('change', onChange))
}

function getPageSize() {
  if (window.matchMedia(DESKTOP_QUERY).matches) return 4
  return window.matchMedia(TABLET_QUERY).matches ? 2 : 1
}

function getServerPageSize() {
  return 1
}

function countLabel(count: number) {
  const plural = new Intl.PluralRules('uk').select(count)
  if (plural === 'one') return 'активна позиція'
  if (plural === 'few') return 'активні позиції'
  return 'активних позицій'
}

function CategoryLabel({ category }: { category: VacancyCategory }) {
  const Icon = categoryIcons[category.icon]

  return (
    <p className={styles.categoryLabel} title={category.categoryName}>
      <Icon size={19} aria-hidden="true" />
      <span>{category.categoryName}</span>
    </p>
  )
}

function VacancyStatus({ status = 'ВІДКРИТО' }: { status: VacancyItem['status'] }) {
  return <span className={styles.status} data-status={status}>{status}</span>
}

function ExpandableCardDescription({ text, children }: { text: string; children: ReactNode }) {
  return (
    <details className={styles.disclosure} name="vacancy-card-description">
      <summary className={styles.disclosureTrigger}>
        <span className={styles.expandLabel}>Розгорнути опис і вимоги</span>
        <span className={styles.collapseLabel}>Згорнути</span>
        <ChevronDown size={17} aria-hidden="true" />
      </summary>
      <div className={styles.expandedDescription}>
        <p className={styles.description}>{text}</p>
        {children}
      </div>
    </details>
  )
}

function VacancyRequirements({ requirements, heading: Heading }: {
  requirements: VacancyItem['requirements']
  heading: 'h3' | 'h4'
}) {
  if (!requirements?.length) return null

  return (
    <section className={styles.detailSection}>
      <Heading><ClipboardList size={20} aria-hidden="true" /> Вимоги</Heading>
      <ul className={styles.requirements}>
        {requirements.map(requirement => (
          <li key={requirement}><Check size={17} aria-hidden="true" />{requirement}</li>
        ))}
      </ul>
    </section>
  )
}

function VacancyBenefits({ onSelect, heading: Heading }: {
  onSelect: (benefit: VacancyBenefit) => void
  heading: 'h3' | 'h4'
}) {
  return (
    <section className={styles.detailSection}>
      <Heading><Layers size={20} aria-hidden="true" /> Що пропонуємо</Heading>
      <div className={styles.benefitButtons}>
        {VACANCY_BENEFITS.map(benefit => {
          const Icon = benefitIcons[benefit.id]
          return (
            <button
              type="button"
              key={benefit.id}
              aria-haspopup="dialog"
              aria-label={benefit.title}
              onClick={event => {
                event.currentTarget.focus({ preventScroll: true })
                onSelect(benefit)
              }}
            >
              <Icon size={23} aria-hidden="true" />
              {benefit.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}

function CatalogCard({ vacancy, category, onOpen, onBenefit }: {
  vacancy: VacancyItem
  category: VacancyCategory
  onOpen: (vacancy: VacancyItem) => void
  onBenefit: (benefit: VacancyBenefit) => void
}) {
  return (
    <article className={styles.card} aria-labelledby={`vacancy-${vacancy.slug}`}>
      <div className={styles.cardPhoto}>
        <Image src={vacancy.image} alt={vacancy.altText} fill sizes={CARD_SIZES} draggable={false} />
        <VacancyStatus status={vacancy.status} />
      </div>
      <div className={styles.cardContent}>
        <CategoryLabel category={category} />
        <h3 id={`vacancy-${vacancy.slug}`}>{vacancy.title}</h3>
        <p className={styles.description}>{vacancy.shortDescription}</p>
        <ExpandableCardDescription text={vacancy.fullDescription}>
          <VacancyRequirements requirements={vacancy.requirements} heading="h4" />
          <VacancyBenefits onSelect={onBenefit} heading="h4" />
        </ExpandableCardDescription>
        <button
          type="button"
          className={styles.cta}
          aria-haspopup="dialog"
          aria-label={`Дізнатися більше про вакансію «${vacancy.title}»`}
          onClick={event => {
            // Safari does not focus buttons on click, so give the dialog a return target.
            event.currentTarget.focus({ preventScroll: true })
            onOpen(vacancy)
          }}
        >
          Дізнатися більше <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function useCompactDialog(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const close = useCallback(() => {
    dialogRef.current?.close()
    onClose()
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) return

    if (!dialog.open) dialog.showModal()
  }, [isOpen])

  return { dialogRef, close }
}

function BenefitDetails({ benefit, onClose }: { benefit: VacancyBenefit | null; onClose: () => void }) {
  const { dialogRef, close } = useCompactDialog(!!benefit, onClose)
  const Icon = benefit && benefitIcons[benefit.id]

  return (
    <dialog
      ref={dialogRef}
      className={styles.benefitDialog}
      aria-labelledby="vacancy-benefit-title"
      aria-describedby="vacancy-benefit-description"
      onCancel={event => {
        event.preventDefault()
        close()
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          close()
        }
      }}
      onClick={event => {
        if (event.target === event.currentTarget) close()
      }}
      data-lenis-prevent
    >
      {benefit && Icon && (
        <div className={styles.benefitPanel}>
          <div className={styles.benefitHeader}>
            <h2 id="vacancy-benefit-title"><Icon size={23} aria-hidden="true" />{benefit.title}</h2>
            <button type="button" aria-label="Закрити" onClick={close}><X size={22} aria-hidden="true" /></button>
          </div>
          <p id="vacancy-benefit-description" className={styles.description}>{benefit.description}</p>
        </div>
      )}
    </dialog>
  )
}

function VacancyDetails({ vacancy, onClose, onBenefit }: {
  vacancy: VacancyItem | null
  onClose: () => void
  onBenefit: (benefit: VacancyBenefit) => void
}) {
  const { dialogRef, close } = useCompactDialog(!!vacancy, onClose)
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)
  const category = vacancy && categoriesById.get(vacancy.category)

  return (
    <dialog
      ref={dialogRef}
      className={styles.detail}
      aria-labelledby="vacancy-detail-title"
      onCancel={event => {
        event.preventDefault()
        close()
      }}
      data-lenis-prevent
    >
      {vacancy && category && (
        <>
          <div className={styles.detailBar}>
            <button type="button" onClick={close}>
              <ArrowLeft size={20} aria-hidden="true" /> До вакансій
            </button>
            <span>93 ОБРЕБ</span>
          </div>
          <div className={styles.detailScroll}>
            <div className={styles.detailHero}>
              <Image
                src={vacancy.image}
                alt={vacancy.altText}
                fill
                sizes="(min-width: 768px) 680px, 100vw"
                loading="eager"
              />
              <div className={styles.detailHeading}>
                <CategoryLabel category={category} />
                <h2 id="vacancy-detail-title">{vacancy.title}</h2>
                <VacancyStatus status={vacancy.status} />
              </div>
            </div>
            <div className={styles.detailBody}>
              <section className={styles.detailSection}>
                <h3><ClipboardList size={22} aria-hidden="true" /> Опис вакансії</h3>
                <p className={styles.description}>{vacancy.shortDescription}</p>
                <div className={styles.disclosure}>
                  <button
                    type="button"
                    className={styles.disclosureTrigger}
                    aria-expanded={descriptionExpanded}
                    aria-controls="vacancy-detail-description"
                    onClick={() => setDescriptionExpanded(expanded => !expanded)}
                  >
                    <span>{descriptionExpanded ? 'Згорнути' : 'Розгорнути опис'}</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </button>
                  <div
                    id="vacancy-detail-description"
                    className={styles.expandedDescription}
                    hidden={!descriptionExpanded}
                  >
                    <p className={styles.description}>{vacancy.fullDescription}</p>
                  </div>
                </div>
              </section>
              <VacancyRequirements requirements={vacancy.requirements} heading="h3" />
              <VacancyBenefits onSelect={onBenefit} heading="h3" />
            </div>
          </div>
          <div className={styles.detailFooter}>
            <button
              type="button"
              className={styles.cta}
              onClick={() => {
                close()
                openVacancyApplication(vacancy.title)
              }}
            >
              Відгукнутись <ArrowRight size={21} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </dialog>
  )
}

export default function VacancyCatalog() {
  const [filter, setFilter] = useState<VacancyCategoryId | 'all'>('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [details, setDetails] = useState<VacancyItem | null>(null)
  const [benefit, setBenefit] = useState<VacancyBenefit | null>(null)
  const clearDetails = useCallback(() => setDetails(null), [])
  const clearBenefit = useCallback(() => setBenefit(null), [])
  const trackRef = useRef<HTMLOListElement>(null)
  const lastMouseWheelRef = useRef(0)
  const pageSize = useSyncExternalStore(subscribeToResponsiveWidth, getPageSize, getServerPageSize)

  const vacancies = filter === 'all' ? VACANCIES : categoriesById.get(filter)?.items ?? []
  const page = Math.floor(currentIndex / pageSize)
  const pageCount = Math.ceil(vacancies.length / pageSize)
  const first = page * pageSize + 1
  const last = Math.min(first + pageSize - 1, vacancies.length)

  function selectFilter(value: typeof filter) {
    if (filter === value) return
    setFilter(value)
    setCurrentIndex(0)
  }

  function showPage(index: number) {
    if (index < 0 || index >= pageCount) return
    const track = trackRef.current
    const card = track?.children[index * pageSize] as HTMLElement | undefined
    const firstCard = track?.firstElementChild as HTMLElement | null
    if (track && card && firstCard) track.scrollTo({ left: card.offsetLeft - firstCard.offsetLeft })
  }

  return (
    <div className={styles.compact}>
      <div className={styles.heading}>
        <h2>Відкриті <span>позиції</span></h2>
        <p aria-live="polite">{vacancies.length} {countLabel(vacancies.length)} · 93 ОБРЕБ</p>
      </div>

      <div className={styles.filters} role="group" aria-label="Категорії вакансій">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => selectFilter('all')}>
          <LayoutGrid size={24} aria-hidden="true" />
          <span>Усі</span>
          <span className={styles.filterCount}>{VACANCIES.length}</span>
        </button>
        {VACANCY_CATEGORIES.map(category => {
          const Icon = categoryIcons[category.icon]
          return (
            <button
              type="button"
              key={category.id}
              aria-pressed={filter === category.id}
              onClick={() => selectFilter(category.id)}
            >
              <Icon size={24} aria-hidden="true" />
              <span>{category.shortLabel}</span>
              <span className={styles.filterCount}>{category.items.length}</span>
            </button>
          )
        })}
      </div>

      <ol
        key={filter}
        ref={trackRef}
        className={styles.track}
        aria-label="Список вакансій"
        tabIndex={0}
        onWheel={event => {
          if (!window.matchMedia(DESKTOP_QUERY).matches || event.deltaX !== 0) return

          const isDiscreteMouseWheel = event.deltaMode !== 0
            || (Math.abs(event.deltaY) >= MOUSE_WHEEL_THRESHOLD && Number.isInteger(event.deltaY))
          if (!isDiscreteMouseWheel) return

          const direction = event.deltaY > 0 ? 1 : -1
          const nextPage = page + direction
          if (nextPage < 0 || nextPage >= pageCount) return

          const now = performance.now()
          if (now - lastMouseWheelRef.current < MOUSE_WHEEL_COOLDOWN) {
            event.preventDefault()
            return
          }

          event.preventDefault()
          lastMouseWheelRef.current = now
          showPage(nextPage)
        }}
        onScroll={event => {
          const track = event.currentTarget
          const firstCard = track.children.item(0) as HTMLElement | null
          const secondCard = track.children.item(1) as HTMLElement | null
          if (!firstCard || !secondCard) return

          const step = secondCard.offsetLeft - firstCard.offsetLeft
          if (step <= 0) return

          const index = Math.min(vacancies.length - 1, Math.max(0, Math.round(track.scrollLeft / step)))
          if (index === currentIndex) return

          setCurrentIndex(index)
          const nextPage = Math.floor(index / pageSize)
          if (nextPage === page) return

          const expanded = track.querySelector<HTMLDetailsElement>('details[open]')
          if (!expanded) return

          const pageStart = nextPage * pageSize
          const activeCards = Array.from(track.children).slice(pageStart, pageStart + pageSize)
          if (!activeCards.some(card => card.contains(expanded))) expanded.open = false
        }}
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            showPage(page + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}
      >
        {vacancies.map(vacancy => {
          const category = categoriesById.get(vacancy.category)
          return category && (
            <li key={vacancy.id}>
              <CatalogCard vacancy={vacancy} category={category} onOpen={setDetails} onBenefit={setBenefit} />
            </li>
          )
        })}
      </ol>

      {pageCount > 1 && (
        <div className={styles.pagination} role="group" aria-label="Гортання вакансій">
          <button type="button" aria-label="Попередні вакансії" aria-disabled={page === 0} onClick={() => showPage(page - 1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <div className={styles.indicator}>
            <p aria-live="polite" aria-atomic="true">
              {first === last ? first : `${first}–${last}`} / {vacancies.length}
            </p>
            <div className={styles.progress} aria-hidden="true">
              {Array.from({ length: pageCount }, (_, index) => (
                <span key={index} data-active={index === page} />
              ))}
            </div>
          </div>
          <button type="button" aria-label="Наступні вакансії" aria-disabled={page === pageCount - 1} onClick={() => showPage(page + 1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}

      <VacancyDetails
        key={details?.id}
        vacancy={details}
        onClose={clearDetails}
        onBenefit={setBenefit}
      />
      <BenefitDetails benefit={benefit} onClose={clearBenefit} />
    </div>
  )
}
