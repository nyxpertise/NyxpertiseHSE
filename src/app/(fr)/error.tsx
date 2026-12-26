'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className="empty-state">
      <h1>Une interruption passagère.</h1>
      <p>La page n’a pas pu être chargée. Vous pouvez réessayer.</p>
      <button type="button" onClick={reset} className="button button--primary">
        Réessayer
      </button>
    </div>
  );
}
