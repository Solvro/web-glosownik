import { Link } from "@tanstack/react-router";

import { ErrorLayout } from "@/components/error-layout";

export function NotFoundPage() {
  return (
    <ErrorLayout
      code="404"
      title="Nie znaleziono strony"
      description="Strona, której szukasz, nie istnieje lub została przeniesiona."
    >
      <Link
        to="/"
        className="rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
      >
        Wróć na stronę główną
      </Link>
    </ErrorLayout>
  );
}
