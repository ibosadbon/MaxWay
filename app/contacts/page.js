export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-100 py-8 px-4">
      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Контакты</h2>

        <div className="bg-white rounded-2xl px-8 py-6 shadow-sm flex items-center gap-3">
          <svg
            className="w-5 h-5 text-neutral-500 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-1.548.774a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span className="text-lg font-semibold text-neutral-900">
            +998 71 200 54 00
          </span>
        </div>
      </section>
    </main>
  );
}