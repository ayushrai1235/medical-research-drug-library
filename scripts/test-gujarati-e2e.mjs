import http from 'http';
import { spawn } from 'child_process';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(port, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/`);
      if (res.status === 200) return true;
    } catch {}
    await sleep(500);
  }
  return false;
}

async function runTests() {
  console.log('--- Starting Production Server for Gujarati E2E Tests ---');
  const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', '3002'], {
    stdio: 'inherit',
    env: process.env,
  });

  const stopServer = () => {
    try {
      server.kill('SIGTERM');
    } catch {}
  };

  process.on('exit', stopServer);
  process.on('SIGINT', stopServer);
  process.on('SIGTERM', stopServer);

  const isUp = await waitForServer(3002);
  if (!isUp) {
    console.error('Failed to start server on port 3002.');
    stopServer();
    process.exit(1);
  }

  console.log('Server is live on port 3002. Running Gujarati tests...\n');
  const results = [];

  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: drugs } = await supabase.from('drugs').select('id, name, slug').in('slug', ['metformin', 'acarbose', 'miglitol']);
  const metformin = drugs.find((d) => d.slug === 'metformin');
  const acarbose = drugs.find((d) => d.slug === 'acarbose');
  const miglitol = drugs.find((d) => d.slug === 'miglitol');

  // Test 1: Create Gujarati Research Session
  let guSessionCookie = '';
  try {
    const res = await fetch('http://127.0.0.1:3002/api/research/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: 'ડૉ. પટેલ (Dr. Patel)', language: 'gu' }),
    });
    const data = await res.json();
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) guSessionCookie = setCookie.split(';')[0];

    const passed = res.status === 200 && data.success && data.session.preferredLanguage === 'gu';
    results.push({
      test: '1. Create Gujarati Research Session',
      passed,
      details: `Status ${res.status}, Lang: ${data.session?.preferredLanguage}, Session: ${data.session?.id}`,
    });
  } catch (e) {
    results.push({ test: '1. Create Gujarati Research Session', passed: false, details: e.message });
  }

  // Test 2: Gujarati Library Page Loads with Gujarati Badge
  try {
    const res = await fetch('http://127.0.0.1:3002/library', {
      headers: { Cookie: guSessionCookie },
    });
    const text = await res.text();
    const hasGuBadge = text.includes('ગુજરાતી');
    const passed = res.status === 200 && hasGuBadge;
    results.push({
      test: '2. Gujarati Library Page Access',
      passed,
      details: `Status ${res.status}, hasGujaratiBadge=${hasGuBadge}`,
    });
  } catch (e) {
    results.push({ test: '2. Gujarati Library Page Access', passed: false, details: e.message });
  }

  // Test 3: Signed URL for Metformin in Gujarati
  try {
    const res = await fetch('http://127.0.0.1:3002/api/files/signed-url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: guSessionCookie,
      },
      body: JSON.stringify({ drugId: metformin.id, language: 'gu' }),
    });
    const data = await res.json();
    const passed = res.status === 200 && data.success && data.storagePath === 'drugs-gu/biguanides/Metformin.pdf';
    results.push({
      test: '3. Signed URL for Metformin (Gujarati)',
      passed,
      details: `Status ${res.status}, StoragePath: ${data.storagePath}, URL Present: ${Boolean(data.signedUrl)}`,
    });
  } catch (e) {
    results.push({ test: '3. Signed URL for Metformin (Gujarati)', passed: false, details: e.message });
  }

  // Test 4: Signed URL for Acarbose in Gujarati
  try {
    const res = await fetch('http://127.0.0.1:3002/api/files/signed-url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: guSessionCookie,
      },
      body: JSON.stringify({ drugId: acarbose.id, language: 'gu' }),
    });
    const data = await res.json();
    const passed = res.status === 200 && data.success && data.storagePath === 'drugs-gu/alpha-glucosidase-inhibitors/Acarbose.pdf';
    results.push({
      test: '4. Signed URL for Acarbose (Gujarati)',
      passed,
      details: `Status ${res.status}, StoragePath: ${data.storagePath}`,
    });
  } catch (e) {
    results.push({ test: '4. Signed URL for Acarbose (Gujarati)', passed: false, details: e.message });
  }

  // Test 5: Signed URL for Miglitol in Gujarati (Now Available)
  try {
    const res = await fetch('http://127.0.0.1:3002/api/files/signed-url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: guSessionCookie,
      },
      body: JSON.stringify({ drugId: miglitol.id, language: 'gu' }),
    });
    const data = await res.json();
    const passed = res.status === 200 && data.success && data.storagePath === 'drugs-gu/alpha-glucosidase-inhibitors/Miglitol.pdf';
    results.push({
      test: '5. Signed URL for Miglitol in Gujarati',
      passed,
      details: `Status ${res.status}, StoragePath: ${data.storagePath}, URL Present: ${Boolean(data.signedUrl)}`,
    });
  } catch (e) {
    results.push({ test: '5. Signed URL for Miglitol in Gujarati', passed: false, details: e.message });
  }

  // Test 6: Individual Download for Metformin (Gujarati)
  try {
    const res = await fetch(`http://127.0.0.1:3002/api/download/individual?drugId=${metformin.id}&lang=gu`, {
      headers: { Cookie: guSessionCookie },
    });
    const disposition = res.headers.get('content-disposition');
    const contentType = res.headers.get('content-type');
    const bytes = (await res.arrayBuffer()).byteLength;
    const passed = res.status === 200 && contentType === 'application/pdf' && disposition?.includes('Metformin_GU.pdf') && bytes > 200000;
    results.push({
      test: '6. Individual Download (Metformin Gujarati PDF)',
      passed,
      details: `Status ${res.status}, Size: ${(bytes / 1024).toFixed(1)} KB, Filename: ${disposition}`,
    });
  } catch (e) {
    results.push({ test: '6. Individual Download (Metformin Gujarati PDF)', passed: false, details: e.message });
  }

  // Test 7: Individual Download for Miglitol in Gujarati
  try {
    const res = await fetch(`http://127.0.0.1:3002/api/download/individual?drugId=${miglitol.id}&lang=gu`, {
      headers: { Cookie: guSessionCookie },
    });
    const disposition = res.headers.get('content-disposition');
    const contentType = res.headers.get('content-type');
    const bytes = (await res.arrayBuffer()).byteLength;
    const passed = res.status === 200 && contentType === 'application/pdf' && disposition?.includes('Miglitol_GU.pdf') && bytes > 1000000;
    results.push({
      test: '7. Individual Download for Miglitol in Gujarati',
      passed,
      details: `Status ${res.status}, Size: ${(bytes / 1024).toFixed(1)} KB, Filename: ${disposition}`,
    });
  } catch (e) {
    results.push({ test: '7. Individual Download for Miglitol in Gujarati', passed: false, details: e.message });
  }

  // Test 8: English Regression Verification
  try {
    const resEn = await fetch('http://127.0.0.1:3002/api/research/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: 'Dr. English User', language: 'en' }),
    });
    const enCookie = resEn.headers.get('set-cookie')?.split(';')[0];
    const resUrl = await fetch('http://127.0.0.1:3002/api/files/signed-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: enCookie },
      body: JSON.stringify({ drugId: metformin.id, language: 'en' }),
    });
    const urlData = await resUrl.json();
    const resDl = await fetch(`http://127.0.0.1:3002/api/download/individual?drugId=${miglitol.id}&lang=en`, {
      headers: { Cookie: enCookie },
    });
    const enBytes = (await resDl.arrayBuffer()).byteLength;

    const passed =
      urlData.storagePath === 'drugs/biguanides/Metformin.pdf' &&
      resDl.status === 200 &&
      enBytes > 2000000;
    results.push({
      test: '8. English Functionality Regression Check',
      passed,
      details: `En Path: ${urlData.storagePath}, Miglitol En Download: ${resDl.status} (${(enBytes / 1024 / 1024).toFixed(2)} MB)`,
    });
  } catch (e) {
    results.push({ test: '8. English Functionality Regression Check', passed: false, details: e.message });
  }

  // Test 9: Full Gujarati UI on Library Page
  try {
    const res = await fetch('http://127.0.0.1:3002/library', {
      headers: { Cookie: guSessionCookie },
    });
    const html = await res.text();
    const hasCategory = html.includes('બિગુઆનાઇડ્સ');
    const hasDrug = html.includes('મેટફોર્મિન');
    const hasLibraryHeader = html.includes('માન્યતા પ્રાપ્ત દસ્તાવેજ પુસ્તકાલય');
    const hasDocsTitle = html.includes('તમારી ડાયાબિટીસની દવાઓ જાણો');

    const passed = res.status === 200 && hasCategory && hasDrug && hasLibraryHeader && hasDocsTitle;
    results.push({
      test: '9. Full Gujarati UI on Library Page',
      passed,
      details: `Status ${res.status}, hasCategory=${hasCategory}, hasDrug=${hasDrug}, hasLibraryHeader=${hasLibraryHeader}, hasDocsTitle=${hasDocsTitle}`,
    });
  } catch (e) {
    results.push({ test: '9. Full Gujarati UI on Library Page', passed: false, details: e.message });
  }

  // Test 10: Full Gujarati UI on Drug Detail Page
  try {
    const res = await fetch('http://127.0.0.1:3002/drugs/metformin', {
      headers: { Cookie: guSessionCookie },
    });
    const html = await res.text();
    const hasDrugHeading = html.includes('મેટફોર્મિન');
    const hasCategoryBadge = html.includes('બિગુઆનાઇડ્સ');
    const hasCompareAction = html.includes('બીજી દવા સાથે સરખામણી કરો');
    const hasDownloadAction = html.includes('પીડીએફ ડાઉનલોડ');

    const passed = res.status === 200 && hasDrugHeading && hasCategoryBadge && hasCompareAction && hasDownloadAction;
    results.push({
      test: '10. Full Gujarati UI on Drug Detail Page',
      passed,
      details: `Status ${res.status}, hasDrugHeading=${hasDrugHeading}, hasCategoryBadge=${hasCategoryBadge}, hasCompareAction=${hasCompareAction}, hasDownloadAction=${hasDownloadAction}`,
    });
  } catch (e) {
    results.push({ test: '10. Full Gujarati UI on Drug Detail Page', passed: false, details: e.message });
  }

  // Test 11: Full Gujarati UI on Comparison Page
  try {
    const res = await fetch(`http://127.0.0.1:3002/compare?ids=${metformin.id},${acarbose.id}`, {
      headers: { Cookie: guSessionCookie },
    });
    const html = await res.text();
    const hasComparisonAnalysis = html.includes('તુલનાત્મક વિશ્લેષણ');
    const hasComparisonTitle = html.includes('દસ્તાવેજોની સામસામે સરખામણી');
    const hasDownloadCombined = html.includes('સંયુક્ત લેન્ડસ્કેપ પીડીએફ ડાઉનલોડ કરો');

    const passed = res.status === 200 && hasComparisonAnalysis && hasComparisonTitle && hasDownloadCombined;
    results.push({
      test: '11. Full Gujarati UI on Comparison Page',
      passed,
      details: `Status ${res.status}, hasComparisonAnalysis=${hasComparisonAnalysis}, hasComparisonTitle=${hasComparisonTitle}, hasDownloadCombined=${hasDownloadCombined}`,
    });
  } catch (e) {
    results.push({ test: '11. Full Gujarati UI on Comparison Page', passed: false, details: e.message });
  }

  console.log('\n=========================================');
  console.log('GUJARATI INTEGRATION E2E TEST RESULTS:');
  console.log('=========================================');
  console.table(results);

  stopServer();

  const allPassed = results.every((r) => r.passed);
  if (allPassed) {
    console.log('\nAll 8 Gujarati E2E integration tests PASSED successfully!');
    process.exit(0);
  } else {
    console.error('\nSome Gujarati E2E integration tests FAILED.');
    process.exit(1);
  }
}

runTests().catch(console.error);
