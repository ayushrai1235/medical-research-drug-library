import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getResearchSession } from '@/lib/auth/session';
import { getAdminUser } from '@/lib/auth/admin';
import { getServiceRoleSupabaseClient } from '@/lib/supabase/service-role';
import { Header } from '@/components/library/Header';
import { DrugList, CategoryData } from '@/components/library/DrugList';
import { getTranslation } from '@/lib/i18n/translations';
import { BookOpen, Loader2 } from 'lucide-react';

export default async function LibraryPage() {
  const [researchSession, adminAuth] = await Promise.all([
    getResearchSession(),
    getAdminUser(),
  ]);

  if (!researchSession && !adminAuth) {
    redirect('/research-entry');
  }

  const supabase = getServiceRoleSupabaseClient();

  // Fetch approved 7 categories and approved drugs concurrently
  const [
    { data: categories, error: catError },
    { data: drugs, error: drugError },
  ] = await Promise.all([
    supabase
      .from('categories')
      .select('id, name, slug, sort_order')
      .order('sort_order', { ascending: true }),
    supabase
      .from('drugs')
      .select('id, category_id, name, slug, description, pdf_storage_path, pdf_status, is_active, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true }),
  ]);

  if (catError || drugError) {
    throw new Error('Failed to load document catalog.');
  }

  const categoriesList = categories || [];
  const drugsList = drugs || [];

  // Group drugs into their approved categories
  const categoriesWithDrugs: CategoryData[] = categoriesList.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    sort_order: cat.sort_order,
    drugs: drugsList.filter((d) => d.category_id === cat.id),
  }));

  const userLang = researchSession?.preferredLanguage || 'en';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header
        researchSession={researchSession}
        adminUser={
          adminAuth
            ? {
                id: adminAuth.user.id,
                email: adminAuth.user.email ?? null,
                displayName: adminAuth.profile.displayName,
              }
            : null
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 uppercase tracking-wider mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              {getTranslation(userLang, 'approvedDocLibrary')}
              {userLang === 'gu' && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 normal-case tracking-normal">
                  ગુજરાતી (૧૮ દસ્તાવેજો ઉપલબ્ધ)
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {getTranslation(userLang, 'clinicalResearchDocs')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {getTranslation(userLang, 'libraryDescription')}
            </p>
          </div>
        </div>

        {/* Drug List with Search & Filtering */}
        <Suspense fallback={
          <div className="flex items-center justify-center p-12 text-slate-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
            <span className="text-xs">{getTranslation(userLang, 'loadingCatalog')}</span>
          </div>
        }>
          <DrugList categories={categoriesWithDrugs} lang={userLang} />
        </Suspense>
      </main>
    </div>
  );
}

