import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { Lang } from '../data/i18n'
import { translations } from '../data/i18n'
import { s1OfferLetters } from '../data/s1Offers'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './S1Offers.css'

interface Props {
  lang: Lang
}

export function S1Offers({ lang }: Props) {
  const t = translations[lang]
  const reduced = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="s1-offers" className="section s1-offers">
      <div className="section-header">
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          {t.offersTitle}
        </motion.h2>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {t.offersSubtitle}
        </motion.p>
      </div>

      <motion.div
        className="s1-offers-card glass neon-ring"
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="s1-offers-badge">{t.offersBadge}</span>
        <p className="s1-offers-note">{t.offersNote}</p>

        <div className="s1-offers-letters">
          {s1OfferLetters.map((letter, i) => {
            const src = `./photos/s1-offers/${letter.file}`
            const alt = t[letter.altKey]
            return (
              <motion.button
                key={letter.id}
                type="button"
                className="s1-offer-letter"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduced ? 0 : 0.08 + i * 0.08 }}
                onClick={() => setActive(i)}
                aria-label={alt}
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  width={letter.width}
                  height={letter.height}
                />
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t.lightboxClose}
          >
            <motion.img
              key={s1OfferLetters[active].file}
              src={`./photos/s1-offers/${s1OfferLetters[active].file}`}
              alt={t[s1OfferLetters[active].altKey]}
              initial={reduced ? false : { scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              decoding="async"
              onClick={(e) => e.stopPropagation()}
            />
            <button type="button" className="lightbox-close" onClick={() => setActive(null)}>
              {t.lightboxClose} ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
