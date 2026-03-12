import { Outlet } from 'react-router'
import HeroSection from '../components/HeroSection'
import TopCategorySection from '../components/TopCategorySection'
import DicountGetUpTO70PercentSection from '../components/DicountGetUpTO70PercentSection'
import DebitCardSection from '../components/DebitCardSection'
import ServicesSection from '../components/ServicesSection'
import FooterSection from '../components/FooterSection'

const Home = () => {

  return (
    <>
      <HeroSection />
      <TopCategorySection />
      <DicountGetUpTO70PercentSection />
      <DebitCardSection />
      <ServicesSection />
      <FooterSection />

      
      <Outlet />
    </>
  )
}

export default Home