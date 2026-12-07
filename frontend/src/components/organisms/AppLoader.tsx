import { useLanguage } from '../../context/useLanguage';

export function AppLoader() {
  const { t } = useLanguage();

  return (
    <main
      aria-label={t('loaderLabel')}
      aria-live="polite"
      className="grid min-h-dvh place-items-center overflow-hidden bg-slate-950 px-6 text-white"
      role="status"
    >
      <section className="flex flex-col items-center text-center">
        <div aria-hidden="true" className="relative mb-8 grid size-32 place-items-center">
          <div className="absolute inset-0 rounded-full border border-cyan-200/20" />
          <div className="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-t-cyan-300 motion-reduce:animate-none" />
          <div className="absolute inset-6 animate-pulse rounded-full bg-indigo-400/15 motion-reduce:animate-none" />
          <div className="relative grid size-16 place-items-center rounded-2xl bg-indigo-500 text-2xl font-bold shadow-lg shadow-indigo-950/50">
            W
          </div>
          <span className="absolute right-1 top-5 size-3 animate-bounce rounded-full bg-emerald-300 motion-reduce:animate-none" />
          <span className="absolute bottom-4 left-1 size-2 animate-pulse rounded-full bg-cyan-200 motion-reduce:animate-none" />
        </div>

        <p className="text-xs font-semibold tracking-[0.3em] text-cyan-200 uppercase">
          WorkforceIQ
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {t('loaderTitle')}
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">{t('loaderDescription')}</p>
        <div aria-hidden="true" className="loader-track mt-8">
          <span className="loader-progress" />
        </div>
      </section>
    </main>
  );
}
