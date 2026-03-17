import Hero from '../components/Hero'
import FeaturedProducts from '../components/FeaturedProducts'
import Categories from '../components/Categories'
import BrandStrip from '../components/BrandStrip'
import DressStyle from '../components/DressStyle'
import Testimonials from '../components/Testimonials'
import NewsletterCta from '../components/NewsletterCta'

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <FeaturedProducts
        id="products"
        title="New Arrivals"
        subtitle="Fresh drops added weekly. Shop the newest styles."
        limit={4}
        sort="newest"
        showViewAll
      />
      <FeaturedProducts
        title="Top Selling"
        subtitle="Our most loved styles, ranked by customers."
        limit={4}
        sort="popularity"
        showViewAll
      />
      <Categories />
      <DressStyle />
      <Testimonials />
      <NewsletterCta />
    </>
  )
}
