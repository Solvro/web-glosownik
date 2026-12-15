import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Głosownik</h1>
      <p>#będzie</p>
    </main>
  );
}
