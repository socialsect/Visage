export default function PublicationsLoading() {
  return (
    <section
      className="min-h-[70vh] bg-surface"
      aria-label="Loading publications"
      role="status"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-2xl">
          <div className="h-3 w-16 animate-pulse rounded-full bg-brand-200" />
          <div className="mt-5 h-12 max-w-md animate-pulse rounded-lg bg-warm-200 sm:h-14" />
          <div className="mt-6 h-4 max-w-lg animate-pulse rounded-full bg-warm-200" />
          <div className="mt-3 h-4 max-w-sm animate-pulse rounded-full bg-warm-200" />

          <div className="mt-10 h-px w-full overflow-hidden bg-warm-200">
            <div className="h-full w-1/3 animate-[loading-progress_1.6s_ease-in-out_infinite] bg-brand-500" />
          </div>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {["one", "two", "three"].map((card) => (
            <div key={card} className="animate-pulse">
              <div className="aspect-[16/10] rounded-xl bg-warm-200" />
              <div className="mt-5 h-3 w-24 rounded-full bg-brand-100" />
              <div className="mt-3 h-5 w-11/12 rounded-full bg-warm-200" />
              <div className="mt-2 h-5 w-2/3 rounded-full bg-warm-200" />
              <div className="mt-4 h-3 w-full rounded-full bg-warm-100" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes loading-progress {
          0% { transform: translateX(-100%); }
          50%, 100% { transform: translateX(320%); }
        }
      `}</style>
    </section>
  );
}