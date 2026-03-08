import { ReactNode } from "react";

const SnippetsLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl " style={{ padding: "15vh 0" }}>
        <header className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900">Snippets</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your code snippets
          </p>
        </header>

        <main className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {children}
        </main>
      </div>
    </section>
  );
};

export default SnippetsLayout;
