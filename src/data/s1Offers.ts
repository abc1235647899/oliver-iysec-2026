import type { TranslationKey } from './i18n'

export const s1OfferLetters: readonly {
  id: string
  file: string
  width: number
  height: number
  altKey: TranslationKey
}[] = [
  {
    id: 'letter-1',
    file: 'offer-letter-1-title.png',
    width: 938,
    height: 144,
    altKey: 'offersLetter1Alt',
  },
  {
    id: 'letter-2',
    file: 'offer-letter-2-excerpt.png',
    width: 968,
    height: 266,
    altKey: 'offersLetter2Alt',
  },
]
