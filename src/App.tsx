import { Background } from './components/Background'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Awards } from './components/Awards'
import { DigitalArts } from './components/DigitalArts'
import { MidAutumn } from './components/MidAutumn'
import { Gallery } from './components/Gallery'
import { ComingSoon } from './components/ComingSoon'
import { Media } from './components/Media'
import { S1Offers } from './components/S1Offers'
import { About } from './components/About'
import { Share } from './components/Share'
import { Footer } from './components/Footer'
import { useLanguage } from './hooks/useLanguage'

export default function App() {
  const { lang, setLang } = useLanguage()

  return (
    <>
      <Background />
      <Nav lang={lang} onLangChange={setLang} />
      <main>
        <Hero lang={lang} />
        <Awards lang={lang} />
        <DigitalArts lang={lang} />
        <MidAutumn lang={lang} />
        <Gallery lang={lang} />
        <ComingSoon lang={lang} />
        <Media lang={lang} />
        <S1Offers lang={lang} />
        <About lang={lang} />
        <Share lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
