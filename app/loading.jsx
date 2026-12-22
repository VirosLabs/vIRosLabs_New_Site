function SkeletonBlock({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <main aria-busy="true" className="min-h-screen">
      <p role="status" className="sr-only">
        A carregar o conteúdo da página...
      </p>

      <div aria-hidden="true">
        <div className="h-20 border-b border-slate-100 bg-white">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
            <SkeletonBlock className="h-9 w-28 rounded-md" />
            <div className="hidden items-center gap-6 md:flex">
              <SkeletonBlock className="h-4 w-16" />
              <SkeletonBlock className="h-4 w-16" />
              <SkeletonBlock className="h-4 w-16" />
            </div>
            <SkeletonBlock className="h-11 w-36 rounded-full bg-blue-100" />
          </div>
        </div>

        <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-brand-dark px-6 py-24">
          <div className="w-full max-w-3xl space-y-6">
            <SkeletonBlock className="mx-auto h-4 w-48 bg-white/10" />
            <SkeletonBlock className="mx-auto h-12 w-full max-w-2xl rounded-xl bg-white/10" />
            <SkeletonBlock className="mx-auto h-5 w-72 max-w-full bg-white/10" />
            <div className="flex justify-center gap-4 pt-4">
              <SkeletonBlock className="h-12 w-40 rounded-full bg-white/20" />
              <SkeletonBlock className="h-12 w-36 rounded-full bg-white/10" />
            </div>
          </div>
        </section>

        <section className="bg-brand-light px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <SkeletonBlock className="mx-auto mb-4 h-4 w-32" />
            <SkeletonBlock className="mx-auto mb-12 h-9 w-64 rounded-lg" />
            <div className="grid gap-6 md:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="space-y-4 rounded-2xl border border-slate-100 bg-white p-8"
                >
                  <SkeletonBlock className="size-12 rounded-xl bg-blue-100" />
                  <SkeletonBlock className="h-5 w-3/4 rounded-md" />
                  <SkeletonBlock className="h-4 w-full rounded-md" />
                  <SkeletonBlock className="h-4 w-5/6 rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <SkeletonBlock className="mx-auto mb-4 h-4 w-24" />
            <SkeletonBlock className="mx-auto mb-12 h-9 w-72 max-w-full rounded-lg" />
            <div className="grid gap-6 md:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <SkeletonBlock
                  key={index}
                  className="aspect-[4/3] w-full rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
