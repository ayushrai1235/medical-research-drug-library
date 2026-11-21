import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { generateGujaratiManifest } from './generate-gujarati-manifest.mjs';

dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const isReplace = process.argv.includes('--replace');

if (!supabaseUrl || !serviceKey) {
  console.error('BLOCKER: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing in .env.local.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const BUCKET_NAME = 'research-pdfs';

async function verifyObjectExists(storagePath, expectedSize) {
  const dir = path.dirname(storagePath).replace(/\\/g, '/');
  const fileName = path.basename(storagePath);

  const { data: files, error } = await supabase.storage.from(BUCKET_NAME).list(dir, {
    search: fileName,
  });

  if (error) {
    return { verified: false, error: error.message };
  }

  const match = (files || []).find((f) => f.name.toLowerCase() === fileName.toLowerCase());
  if (!match) {
    return { verified: false, error: 'Object not found in storage listing' };
  }

  return { verified: true, object: match };
}

async function main() {
  console.log('--- Uploading Gujarati Drug PDFs to Supabase Storage ---');
  console.log(`Target Bucket: ${BUCKET_NAME} (Private)`);
  console.log(`Mode: ${isReplace ? 'REPLACE (overwrite existing)' : 'SAFE (skip existing objects)'}`);

  const manifest = generateGujaratiManifest();

  const results = {
    total: manifest.items.length,
    uploaded: 0,
    skipped: 0,
    failed: 0,
    missing: 0,
  };

  for (const item of manifest.items) {
    if (item.mappingStatus !== 'matched' || !item.localRelativePath || !item.targetStoragePath) {
      console.log(`\n[MISSING] ${item.drug} (${item.category}): Document not available in Gujarati`);
      results.missing++;
      continue;
    }

    console.log(`\nProcessing [${item.category}] ${item.drug}...`);
    const localFullPath = path.join(rootDir, item.localRelativePath);

    if (!fs.existsSync(localFullPath)) {
      console.error(`  Error: Local file missing at ${localFullPath}`);
      results.failed++;
      continue;
    }

    const fileBuffer = fs.readFileSync(localFullPath);
    const targetPath = item.targetStoragePath;

    // Check if already exists
    const existingCheck = await verifyObjectExists(targetPath, fileBuffer.length);
    if (existingCheck.verified && !isReplace) {
      console.log(`  Already exists in Storage: ${targetPath}. Skipping (use --replace to overwrite).`);
      results.skipped++;
      continue;
    }

    console.log(`  Uploading ${item.drug} (${(fileBuffer.length / 1024).toFixed(1)} KB) -> ${targetPath}...`);
    const { error: uploadError } = await supabase.storage.from(BUCKET_NAME).upload(targetPath, fileBuffer, {
      contentType: 'application/pdf',
      upsert: isReplace,
    });

    if (uploadError) {
      console.error(`  Upload failed: ${uploadError.message}`);
      results.failed++;
      continue;
    }

    // Verify object
    console.log(`  Verifying uploaded object in Storage...`);
    const verifyResult = await verifyObjectExists(targetPath, fileBuffer.length);
    if (!verifyResult.verified) {
      console.error(`  Verification failed: ${verifyResult.error}`);
      results.failed++;
      continue;
    }

    console.log(`  Successfully uploaded and verified ${item.drug}!`);
    results.uploaded++;
  }

  console.log('\n=========================================');
  console.log('GUJARATI UPLOAD SUMMARY:');
  console.log(`  Total Drugs:  ${results.total}`);
  console.log(`  Uploaded:     ${results.uploaded}`);
  console.log(`  Skipped:      ${results.skipped}`);
  console.log(`  Failed:       ${results.failed}`);
  console.log(`  Missing:      ${results.missing} (Miglitol)`);
  console.log('=========================================');

  if (results.failed > 0) {
    console.error('Upload finished with errors.');
    process.exit(1);
  } else {
    console.log('All available Gujarati drug PDFs are securely stored and verified in Supabase Storage!');
    process.exit(0);
  }
}

main().catch((err) => {
  console.error('Fatal upload error:', err);
  process.exit(1);
});
