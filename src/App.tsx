import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { SiteProvider } from './SiteContext';
import Home from './pages/Home';
import AboutPage from './pages/About';
import PackagesPage from './pages/Packages';
import PricesPage from './pages/Prices';
import ComparePage from './pages/Compare';
import CeramicPage from './pages/Ceramic';
import ReviewsPage from './pages/Reviews';
import OurWorkPage from './pages/OurWork';
import LocationsPage from './pages/Locations';
import BlogPage from './pages/Blog';
import ArticlePage from './pages/Article';
import FaqPage from './pages/Faq';
import NotFoundPage from './pages/NotFound';

export default function App() {
  return (
    <SiteProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="packages" element={<PackagesPage />} />
          <Route path="prices" element={<PricesPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="ceramic" element={<CeramicPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="our-work" element={<OurWorkPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<ArticlePage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SiteProvider>
  );
}
