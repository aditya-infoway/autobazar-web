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

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-bg-yellow/80">
      <Header />

      <main className="py-3 sm:py-5 px-0 sm:px-2">
        <section className="mb-3 sm:mb-5 px-3 sm:px-4">
          <HeroSlider />
        </section>

        <div className="container mx-auto max-w-7xl px-3 sm:px-4 space-y-8 sm:space-y-10 md:space-y-12">
          <section>
            <AdBanner />
          </section>

          <CategoryImages />

          <section>
            <AutomobileByBrands />
          </section>

          <section>
            <MostSearched />
          </section>

          <section>
            <GetOffers />
          </section>

          <section>
            <Upcoming />
          </section>
          <section>
            <PromoBannerSet />

          </section>
          <section>
            <Featured />
          </section>
          <section>
            <HotDeal />
          </section>
          <section>
            <CompareBikes />
          </section>

          <section>
            <AdBanner />
          </section>
          
          <section>
            <ShowroomNearby />
          </section>

          <section>
            <HelpSection />
          </section>

          <section>
            <InfoSection />
          </section>

          <section>
            <InquirySection />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Home
