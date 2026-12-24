import Hero from '../sections/Hero';
import Prices from '../sections/Prices';
import Compare from '../sections/Compare';
import Gallery from '../sections/Gallery';
import Locations from '../sections/Locations';
import Book from '../sections/Book';
import { About, Band, Blog, Ceramic, Faq, HowItWorks, Membership, Packages, Reviews } from '../sections/Simple';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Packages />
      <Prices />
      <Compare />
      <Ceramic />
      <Band />
      <Reviews />
      <HowItWorks />
      <Gallery />
      <Membership />
      <Locations />
      <Book />
      <Blog />
      <Faq />
    </>
  );
}
