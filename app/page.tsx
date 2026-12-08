import Hero from '@/components/Hero'
import MarqueeTicker from '@/components/MarqueeTicker'
import About from '@/components/About'
import RecruitmentPath from '@/components/RecruitmentPath'
import Vacancies from '@/components/Vacancies'
import SmartWar from '@/components/SmartWar'
import MythsAndReality from '@/components/MythsAndReality'
import FAQ from '@/components/FAQ'
import RecruitingForm from '@/components/RecruitingForm'
import InformationSupport from '@/components/InformationSupport'
import ShareInformation from '@/components/ShareInformation'
import Footer from '@/components/Footer'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '93 батальйон ЗСУ',
    alternateName: [
      '93 ОБРЕБ',
      '93 батальйон',
      '93 окремий батальйон радіоелектронної боротьби',
    ],
    url: 'https://93optb.com.ua/',
    inLanguage: 'uk-UA',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '93 батальйон ЗСУ',
    alternateName: [
      '93 ОБРЕБ',
      '93 окремий батальйон радіоелектронної боротьби',
      '93 окремий батальйон радіоелектронної боротьби ЗСУ',
    ],
    url: 'https://93optb.com.ua/',
    logo: 'https://93optb.com.ua/logos/93_optb/Logo_section_hero.webp',
    description:
      'Офіційний рекрутинговий портал 93 батальйону ЗСУ, 93 окремого батальйону радіоелектронної боротьби.',
    email: 'army93optb@gmail.com',
    telephone: '+380669754453',
    sameAs: ['https://t.me/rekruting_93optb'],
  },
]

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <main className="relative bg-[#080808] overflow-x-clip">
        <Hero />
        <MarqueeTicker
          variant="glow"
          text="93 ОБРЕБ ✦ ЗАХИЩАЙ СВОЄ ✦ ТВОЯ ЗБРОЯ — ТВОЇ ЗНАННЯ ✦ ДОЛУЧАЙСЯ ДО КОМАНДИ ✦ 93 ОБРЕБ ✦ ЗАХИЩАЙ СВОЄ"
        />
        <About />
        <RecruitmentPath />
        <MarqueeTicker
          variant="glow"
          text="ДОЛУЧАЙСЯ ДО 93 ОБРЕБ ✦ ОБИРАЙ СВОЮ СПЕЦІАЛЬНІСТЬ ✦ СТАВАЙ ДО ЛАВ НАЙКРАЩИХ ✦ ДОЛУЧАЙСЯ ДО 93 ОБРЕБ ✦ ОБИРАЙ СВОЮ СПЕЦІАЛЬНІСТЬ ✦ СТАВАЙ ДО ЛАВ НАЙКРАЩИХ ✦ "
        />
        <Vacancies />
        <InformationSupport />
        <SmartWar />
        <MythsAndReality />
        <FAQ />
        <RecruitingForm />
        <ShareInformation />
      </main>
      <Footer />
    </>
  )
}
