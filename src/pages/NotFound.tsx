import { Link } from 'react-router-dom';
import { PageHero, WEB } from '../components/PageParts';

export default function NotFoundPage() {
  return (
    <PageHero img={WEB('faq-hero')} crumb="Page not found"
      title={<>Page not<br /><b>found.</b></>}
      text="Sorry, we couldn’t find that page. It may have moved, or the link may be out of date.">
      <Link to="/" className="bt r">Back to home</Link><Link to="/locations" className="bt w">Find a store</Link>
    </PageHero>
  );
}
