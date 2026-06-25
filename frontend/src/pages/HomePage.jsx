import HeroSection from '../sections/hero/HeroSection'
import StatsStripSection from '../sections/home/StatsStripSection'
import BrandIntroSection from '../sections/home/BrandIntroSection'
import ProductShowcaseSection from '../sections/home/ProductShowcaseSection'
import IngredientsSection from '../sections/home/IngredientsSection'
import BenefitsSection from '../sections/home/BenefitsSection'
import FormatComparisonSection from '../sections/home/FormatComparisonSection'
import HowToUseSection from '../sections/home/HowToUseSection'
import HomeFAQSection from '../sections/home/HomeFAQSection'
import LeadCTASection from '../sections/home/LeadCTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStripSection />
      <BrandIntroSection />
      <ProductShowcaseSection />
      <IngredientsSection />
      <BenefitsSection />
      <FormatComparisonSection />
      <HowToUseSection />
      <HomeFAQSection />
      <LeadCTASection />
    </>
  )
}
