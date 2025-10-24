import Hero from '../components/home/Hero.jsx'
import Product from '../components/home/Product.jsx'
import FeaturesInfo from '../components/home/FeaturesInfo.jsx'
import UseCases from '../components/home/UseCases.jsx'
// import Testimonials from '../components/home/Testimonials.jsx'
import CTA from '../components/home/CTA.jsx'

const Home = () => {
  return (
    <div>
      <Hero />
      <Product />
      <FeaturesInfo />
      <UseCases />
      {/*<Testimonials />*/}
      <CTA />
    </div>
  )
}

export default Home
