import { PortfolioMark } from '@/components/PortfolioMark';
import { portfolioPath } from '@/lib/portfolio-path';
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="not-found page-width">
      <a className="wordmark" href={portfolioPath('/')} aria-label="Dnyaneshwar Garudkar, home"><PortfolioMark /></a>
      <div className="not-found-copy">
        <p className="chapter-label">404 / Page not found</p>
        <h1>This page isn’t here.</h1>
        <p>You can find my experience, approach and contact details on the portfolio.</p>
        <a className="button" href={portfolioPath('/')}>Back to portfolio <span aria-hidden="true">←</span></a>
      </div>
    </main>
  );
}
