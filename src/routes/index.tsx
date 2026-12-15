import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

interface Vote {
  id: number;
  option: string;
  count: number;
}

async function fetchVotes(): Promise<Vote[]> {
  await new Promise((r) => setTimeout(r, 800));

  return [
    { id: 1, option: "Tak", count: 12 },
    { id: 2, option: "Nie", count: 13 },
    { id: 3, option: "Wstrzymuję się", count: 14 },
  ];
}

function Example() {
  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ["repoData"],
    queryFn: fetchVotes,
  });

  if (isPending) {
    return "Loading...";
  }

  if (error !== null) {
    return `An error has occured: ${error.message}`;
  }

  return (
    <div>
      <ul>
        {data.map((v) => (
          <li key={v.id}>
            {v.option}: {v.count}
          </li>
        ))}
      </ul>
      <div>{isFetching ? "Updating..." : ""}</div>
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Głosownik</h1>
      <p>#będzie</p>
      <Example />
    </main>
  );
}
