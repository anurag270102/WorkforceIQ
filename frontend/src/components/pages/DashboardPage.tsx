import { BrandBadge } from '../atoms/BrandBadge';
import { LanguageSwitcher } from '../molecules/LanguageSwitcher';
import { useLanguage } from '../../context/useLanguage';

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-6 py-12 text-slate-900">
      <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <header className="flex items-center justify-between gap-4">
          <BrandBadge />
          <LanguageSwitcher />
        </header>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t('dashboardTitle')}
        </h1>
      </section>
    </main>
  );
}
