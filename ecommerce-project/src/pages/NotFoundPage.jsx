
import { Header } from '../components/Header';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <>
      <Header />
      <div className="not-found-page">
        <h1>404 - Page not found</h1>
        <p>Sorry, the page you're looking for doesn't exist.</p>
      </div>
    </>
  );
}
