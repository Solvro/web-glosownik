import type { ErrorComponentProps } from "@tanstack/react-router";
import { Link, useRouter } from "@tanstack/react-router";

import { ErrorLayout } from "@/components/error-layout";

export function ErrorPage({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  const handleRetry = () => {
    reset();
    void router.invalidate();
  };

  return (
    <ErrorLayout
      code="500"
      title="Coś poszło nie tak"
      description="Wystąpił nieoczekiwany błąd. Spróbuj ponownie za chwilę."
    >
      <button
        type="button"
        onClick={handleRetry}
        className="rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
      >
        Spróbuj ponownie
      </button>
      <Link
        to="/"
        className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-100"
      >
        Strona główna
      </Link>
      {import.meta.env.DEV ? (
        <pre className="mt-4 w-full max-w-2xl overflow-auto rounded-md bg-red-50 p-4 text-left text-sm text-red-800">
          {error instanceof Error
            ? (error.stack ?? error.message)
            : String(error)}
        </pre>
      ) : null}
    </ErrorLayout>
  );
}
