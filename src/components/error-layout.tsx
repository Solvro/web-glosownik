import type { ReactNode } from "react";

interface ErrorLayoutProps {
  code: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function ErrorLayout({
  code,
  title,
  description,
  children,
}: ErrorLayoutProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-7xl font-bold text-gray-300">{code}</p>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="max-w-md text-gray-600">{description}</p>
      {children == null ? null : (
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      )}
    </main>
  );
}
