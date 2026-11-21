import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { MEDICINE_LANGUAGE_MAPPINGS } from '../lib/pdf/gujarati-mapping.ts';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('BLOCKER: Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const BUCKET_NAME = 'research-pdfs';

async function main() {
  console.log('--- Verifying Gujarati PDFs in Supabase Storage ---');

  const report = [];
  let verifiedCount = 0;
  let missingExpected = 0;
  let errors = 0;

  for (const m of MEDICINE_LANGUAGE_MAPPINGS) {
    if (!m.isGujaratiAvailable || !m.gujaratiStoragePath) {
      report.push({
        Drug: m.drug,
        Category: m.category,
        GujaratiTitle: m.gujaratiFileName || '(none)',
        Status: 'EXPECTED_MISSING',
        StoragePath: '(none)',
        SignedUrl: 'N/A',
      });
      missingExpected++;
      continue;
    }

    const dir = path.dirname(m.gujaratiStoragePath).replace(/\\/g, '/');
    const fileName = path.basename(m.gujaratiStoragePath);

    const { data: files, error: listError } = await supabase.storage.from(BUCKET_NAME).list(dir, {
      search: fileName,
    });

    const fileFound = (files || []).find((f) => f.name.toLowerCase() === fileName.toLowerCase());

    let signedUrlOk = false;
    if (fileFound) {
      const { data: signedData, error: signError } = await supabase.storage
        .from(BUCKET_NAME)
        .createSignedUrl(m.gujaratiStoragePath, 60);

      if (!signError && signedData?.signedUrl) {
        signedUrlOk = true;
      }
    }

    if (fileFound && signedUrlOk) {
      verifiedCount++;
      report.push({
        Drug: m.drug,
        Category: m.category,
        GujaratiTitle: m.gujaratiFileName,
        Status: 'VERIFIED',
        StoragePath: m.gujaratiStoragePath,
        SignedUrl: 'YES',
      });
    } else {
      errors++;
      report.push({
        Drug: m.drug,
        Category: m.category,
        GujaratiTitle: m.gujaratiFileName,
        Status: 'FAILED',
        StoragePath: m.gujaratiStoragePath,
        SignedUrl: signedUrlOk ? 'YES' : 'NO',
      });
    }
  }

  console.table(report);
  console.log('\n=========================================');
  console.log('VERIFICATION SUMMARY:');
  console.log(`  Total Approved Drugs: ${MEDICINE_LANGUAGE_MAPPINGS.length}`);
  console.log(`  Verified in Gujarati: ${verifiedCount}`);
  console.log(`  Expected Missing:     ${missingExpected} (Miglitol)`);
  console.log(`  Errors:               ${errors}`);
  console.log('=========================================');

  if (errors > 0 || verifiedCount !== 18) {
    process.exit(1);
  } else {
    console.log('All 18 available Gujarati PDFs verified with signed URLs!');
    process.exit(0);
  }
}

main().catch(console.error);
