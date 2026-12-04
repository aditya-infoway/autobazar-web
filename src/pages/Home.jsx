import Header from '../components/Header'
import HeroSlider from '../components/HeroSlider'
import AutomobileByBrands from '../components/AutomobileByBrands'
import CategoryImages from '../components/CategoryImages'
import MostSearched from '../components/MostSearched'
import GetOffers from '../components/GetOffers'
import CompareBikes from '../components/CompareBikes'
import ShowroomNearby from '../components/ShowroomNearby'
import InquirySection from '../components/InquirySection'
import InfoSection from '../components/InfoSection'

import HelpSection from '../components/HelpSection'
import Footer from '../components/Footer'
import Upcoming from '../components/upcomming'
import AdBanner from '../components/AdBanner'
import Featured from '../components/Featured'
import HotDeal from '../components/HotDeal'
import PromoBannerSet from '../components/MarkettingBanner'

// Full-width plain background band.
// tone="dark"  = dark blue (#203B5C), tone="light" = white.
// The bands below alternate: white, blue, white, blue ...
// To swap a section, just change its tone.
const Band = ({ tone = 'light', children }) => {
  const dark = tone === 'dark'
  return (
    <section className={dark ? 'bg-[#EFF6FF] text-white' : 'bg-white'}>
      <div className="container mx-auto max-w-7xl px-3 py-6 sm:px-4 sm:py-8 md:py-10">
        {children}
      </div>
    </section>
  )
}

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero is dark blue, so the first band is white */}
        <HeroSlider />

        <Band tone="light">
          <AdBanner />
        </Band>

        <Band tone="dark">
          <CategoryImages />
        </Band>

        <Band tone="light">
          <AutomobileByBrands />
        </Band>

        <Band tone="dark">
          <MostSearched />
        </Band>

        <Band tone="light">
          <GetOffers />
        </Band>

        <Band tone="dark">
          <Upcoming />
        </Band>

        <Band tone="light">
          <PromoBannerSet />
        </Band>

        <Band tone="dark">
          <Featured />
        </Band>

        <Band tone="light">
          <HotDeal />
        </Band>

        <Band tone="dark">
          <CompareBikes />
        </Band>

        <Band tone="light">
          <AdBanner />
        </Band>

        <Band tone="dark">
          <ShowroomNearby />
        </Band>

        <Band tone="light">
          <HelpSection />
        </Band>

        <Band tone="dark">
          <InfoSection />
        </Band>

        <Band tone="light">
          <InquirySection />
        </Band>
        {/* <Band tone="dark">
          <infosection />
        </Band> */}
      </main>
      
      <Footer />
    </div>
  )
}

export default Home