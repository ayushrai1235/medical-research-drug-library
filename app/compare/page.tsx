import { redirect } from 'next/navigation';
import { getResearchSession } from '@/lib/auth/session';
import { getAdminUser } from '@/lib/auth/admin';
import { getServiceRoleSupabaseClient } from '@/lib/supabase/service-role';
import { Header } from '@/components/library/Header';
import { BackButton } from '@/components/library/BackButton';
import { ComparisonView, ComparisonDrug } from '@/components/comparison/ComparisonView';
import { getTranslation } from '@/lib/i18n/translations';
import { ArrowLeftRight } from 'lucide-react';

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string; from?: string }>;
}) {
  const [researchSession, adminAuth] = await Promise.all([
    getResearchSession(),
    getAdminUser(),
  ]);

  if (!researchSession && !adminAuth) {
    redirect('/research-entry');
  }

  const { ids, from } = await searchParams;
  const initialIds = (ids || '').split(',').map((s) => s.trim()).filter(Boolean);

  const supabase = getServiceRoleSupabaseClient();

  // Fetch all active drugs for comparison dropdown selection
  const { data: allDrugs, error } = await supabase
    .from('drugs')
    .select('id, name, slug, categories(name, slug)')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error || !allDrugs || allDrugs.length === 0) {
    redirect('/library');
  }

  const mappedDrugs: ComparisonDrug[] = allDrugs.map((d: any) => ({
    id: d.id,
    name: d.name,
    slug: d.slug,
    categoryName: d.categories?.name,
    categorySlug: d.categories?.slug,
  }));

  const initialDrug1Id = initialIds[0] || mappedDrugs[0]?.id;
  const initialDrug2Id = initialIds[1] || (mappedDrugs.length > 1 ? mappedDrugs[1]?.id : mappedDrugs[0]?.id);
  const backHref = from ? `/library?${decodeURIComponent(from)}` : '/library';
  const userLang = researchSession?.preferredLanguage || 'en';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header
        researchSession={researchSession}
        adminUser={adminAuth ? { id: adminAuth.user.id, email: adminAuth.user.email ?? null, displayName: adminAuth.profile.displayName } : null}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col space-y-4">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <BackButton fallbackHref={backHref} label={getTranslation(userLang, 'backToLibrary')} />
          <span>/</span>
          <span className="text-blue-900 font-bold flex items-center gap-1">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            {getTranslation(userLang, 'comparisonAnalysis')}
          </span>
          {userLang === 'gu' && (
            <>
              <span>/</span>
              <span className="text-emerald-700 font-semibold">ગુજરાતી</span>
            </>
          )}
        </div>

        {/* Side-by-Side Comparison Container */}
        <ComparisonView
          drugs={mappedDrugs}
          initialDrug1Id={initialDrug1Id}
          initialDrug2Id={initialDrug2Id}
          fromQuery={from}
          lang={userLang}
        />
      </main>
    </div>
  );
}
