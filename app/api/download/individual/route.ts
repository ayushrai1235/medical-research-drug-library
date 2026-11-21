import { NextResponse } from 'next/server';
import { getResearchSession } from '@/lib/auth/session';
import { getAdminUser } from '@/lib/auth/admin';
import { getServiceRoleSupabaseClient } from '@/lib/supabase/service-role';
import { logActivityEvent } from '@/lib/activity/tracker';
import { resolveDrugStoragePath } from '@/lib/pdf/gujarati-mapping';

const BUCKET_NAME = 'research-pdfs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const drugId = searchParams.get('drugId');
    const langParam = searchParams.get('lang');

    if (!drugId) {
      return NextResponse.json({ error: 'Missing drugId parameter' }, { status: 400 });
    }

    const [researchSession, adminAuth] = await Promise.all([
      getResearchSession(),
      getAdminUser(),
    ]);

    if (!researchSession && !adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const requestedLang = langParam === 'gu' || (!langParam && researchSession?.preferredLanguage === 'gu') ? 'gu' : 'en';

    const supabase = getServiceRoleSupabaseClient();
    const { data: drug, error: dbError } = await supabase
      .from('drugs')
      .select('id, name, slug, pdf_storage_path, pdf_status')
      .eq('id', drugId)
      .single();

    const drugData = drug as any;
    if (dbError || !drugData) {
      return NextResponse.json({ error: 'Drug record not found' }, { status: 404 });
    }

    const resolved = resolveDrugStoragePath(drugData, requestedLang);
    if (resolved.status !== 'available' || !resolved.storagePath) {
      return NextResponse.json(
        { error: resolved.errorReason || `PDF document for ${drugData.name} is currently unavailable in ${requestedLang === 'gu' ? 'Gujarati' : 'English'}` },
        { status: 404 }
      );
    }

    // Download from storage
    const { data: fileData, error: downloadError } = await supabase.storage
      .from(BUCKET_NAME)
      .download(resolved.storagePath);

    if (downloadError || !fileData) {
      return NextResponse.json(
        { error: `Failed to download file from storage: ${downloadError?.message}` },
        { status: 500 }
      );
    }

    const arrayBuffer = await fileData.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Track download event
    await logActivityEvent({
      action: 'pdf_downloaded',
      drugId: drugData.id,
      details: {
        drugName: drugData.name,
        downloadType: 'individual_pdf',
        language: requestedLang,
        fileSizeBytes: buffer.length,
      },
    });

    const safeFilename = `${drugData.name.replace(/[^a-zA-Z0-9_-]/g, '_')}${requestedLang === 'gu' ? '_GU' : ''}.pdf`;

    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'Content-Length': buffer.length.toString(),
      },
    });
  } catch (error: any) {
    console.error('Download individual PDF error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to download PDF' },
      { status: 500 }
    );
  }
}
