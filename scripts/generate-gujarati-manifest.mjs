import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const drugsGuDir = path.join(rootDir, 'drugs-gu');

export const GUJARATI_DRUG_SPECS = [
  // 1. Biguanides
  {
    category: 'Biguanides',
    categorySlug: 'biguanides',
    drug: 'Metformin',
    drugSlug: 'metformin',
    guCategoryDir: 'બિગુઆનાઇડ્સ',
    guFileName: 'મેટફોર્મિન.pdf',
    targetStoragePath: 'drugs-gu/biguanides/Metformin.pdf',
  },

  // 2. DPP-4 Inhibitors
  {
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    drug: 'Sitagliptin',
    drugSlug: 'sitagliptin',
    guCategoryDir: 'ડીપીપી-૪-અવરોધકો',
    guFileName: 'સિટાગ્લિપ્ટિન.pdf',
    targetStoragePath: 'drugs-gu/dpp-4-inhibitors/Sitagliptin.pdf',
  },
  {
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    drug: 'Vildagliptin',
    drugSlug: 'vildagliptin',
    guCategoryDir: 'ડીપીપી-૪-અવરોધકો',
    guFileName: 'વિલ્ડાગ્લિપ્ટિન.pdf',
    targetStoragePath: 'drugs-gu/dpp-4-inhibitors/Vildagliptin.pdf',
  },
  {
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    drug: 'Linagliptin',
    drugSlug: 'linagliptin',
    guCategoryDir: 'ડીપીપી-૪-અવરોધકો',
    guFileName: 'લિનાગ્લિપ્ટિન.pdf',
    targetStoragePath: 'drugs-gu/dpp-4-inhibitors/Linagliptin.pdf',
  },
  {
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    drug: 'Saxagliptin',
    drugSlug: 'saxagliptin',
    guCategoryDir: 'ડીપીપી-૪-અવરોધકો',
    guFileName: 'સક્સાગ્લિપ્ટિન.pdf',
    targetStoragePath: 'drugs-gu/dpp-4-inhibitors/Saxagliptin.pdf',
  },
  {
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    drug: 'Teneligliptin',
    drugSlug: 'teneligliptin',
    guCategoryDir: 'ડીપીપી-૪-અવરોધકો',
    guFileName: 'ટેનેલિગ્લિપ્ટિન.pdf',
    targetStoragePath: 'drugs-gu/dpp-4-inhibitors/Teneligliptin.pdf',
  },

  // 3. TZDs (Thiazolidinediones)
  {
    category: 'TZDs (Thiazolidinediones)',
    categorySlug: 'tzd-thiazolidinediones',
    drug: 'Pioglitazone',
    drugSlug: 'pioglitazone',
    guCategoryDir: 'ટીઝેડડી-થિયાઝોલિડિનેડાયોન',
    guFileName: 'પિયોગ્લિટાઝોન.pdf',
    targetStoragePath: 'drugs-gu/tzd-thiazolidinediones/Pioglitazone.pdf',
  },

  // 4. Sulfonylureas
  {
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    drug: 'Glimepiride',
    drugSlug: 'glimepiride',
    guCategoryDir: 'સલ્ફોનિલ્યુરિયા',
    guFileName: 'ગ્લિમેપિરાઇડ.pdf',
    targetStoragePath: 'drugs-gu/sulfonylureas/Glimepiride.pdf',
  },
  {
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    drug: 'Glipizide',
    drugSlug: 'glipizide',
    guCategoryDir: 'સલ્ફોનિલ્યુરિયા',
    guFileName: 'ગ્લિપિઝાઇડ.pdf',
    targetStoragePath: 'drugs-gu/sulfonylureas/Glipizide.pdf',
  },
  {
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    drug: 'Glibenclamide',
    drugSlug: 'glibenclamide',
    guCategoryDir: 'સલ્ફોનિલ્યુરિયા',
    guFileName: 'ગ્લિબેનક્લામાઇડ.pdf',
    targetStoragePath: 'drugs-gu/sulfonylureas/Glibenclamide.pdf',
  },
  {
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    drug: 'Gliclazide',
    drugSlug: 'gliclazide',
    guCategoryDir: 'સલ્ફોનિલ્યુરિયા',
    guFileName: 'ગ્લિકલાઝાઇડ.pdf',
    targetStoragePath: 'drugs-gu/sulfonylureas/Gliclazide.pdf',
  },

  // 5. Alpha-glucosidase Inhibitors
  {
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    drug: 'Acarbose',
    drugSlug: 'acarbose',
    guCategoryDir: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    guFileName: 'અકાર્બોઝ.pdf',
    targetStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Acarbose.pdf',
  },
  {
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    drug: 'Miglitol',
    drugSlug: 'miglitol',
    guCategoryDir: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    guFileName: 'મિગ્લિટોલ.pdf',
    targetStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Miglitol.pdf',
  },
  {
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    drug: 'Voglibose',
    drugSlug: 'voglibose',
    guCategoryDir: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    guFileName: 'વોગ્લિબોઝ.pdf',
    targetStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Voglibose.pdf',
  },

  // 6. SGLT-2 Inhibitors
  {
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    drug: 'Empagliflozin',
    drugSlug: 'empagliflozin',
    guCategoryDir: 'એસજીએલટી-૨-અવરોધકો',
    guFileName: 'એમ્પાગ્લિફ્લોઝિન.pdf',
    targetStoragePath: 'drugs-gu/sglt-2-inhibitors/Empagliflozin.pdf',
  },
  {
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    drug: 'Canagliflozin',
    drugSlug: 'canagliflozin',
    guCategoryDir: 'એસજીએલટી-૨-અવરોધકો',
    guFileName: 'કેનાગ્લિફ્લોઝિન.pdf',
    targetStoragePath: 'drugs-gu/sglt-2-inhibitors/Canagliflozin.pdf',
  },
  {
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    drug: 'Dapagliflozin',
    drugSlug: 'dapagliflozin',
    guCategoryDir: 'એસજીએલટી-૨-અવરોધકો',
    guFileName: 'ડાપાગ્લિફ્લોઝિન.pdf',
    targetStoragePath: 'drugs-gu/sglt-2-inhibitors/Dapagliflozin.pdf',
  },

  // 7. Non-Sulphonylureas
  {
    category: 'Non-Sulphonylureas',
    categorySlug: 'non-sulphonylureas',
    drug: 'Nateglinide',
    drugSlug: 'nateglinide',
    guCategoryDir: 'નોન-સલ્ફોનિલ્યુરિયા',
    guFileName: 'નેટેગ્લિનાઇડ.pdf',
    targetStoragePath: 'drugs-gu/non-sulphonylureas/Nateglinide.pdf',
  },
  {
    category: 'Non-Sulphonylureas',
    categorySlug: 'non-sulphonylureas',
    drug: 'Repaglinide',
    drugSlug: 'repaglinide',
    guCategoryDir: 'નોન-સલ્ફોનિલ્યુરિયા',
    guFileName: 'રેપાગ્લિનાઇડ.pdf',
    targetStoragePath: 'drugs-gu/non-sulphonylureas/Repaglinide.pdf',
  },
  // 8. GLP-1 Receptor Agonists
  {
    category: 'GLP-1 Receptor Agonists',
    categorySlug: 'glp-1-receptor-agonists',
    drug: 'Semaglutide',
    drugSlug: 'semaglutide',
    guCategoryDir: 'GLP-1 રિસેપ્ટર એગોનિસ્ટ્સ',
    guFileName: 'સેમાગ્લુટાઇડ.pdf',
    targetStoragePath: 'drugs-gu/glp-1-receptor-agonists/Semaglutide.pdf',
  },
];

export function generateGujaratiManifest() {
  if (!fs.existsSync(drugsGuDir)) {
    console.error(`Error: Local drugs-gu directory not found at: ${drugsGuDir}`);
    return {
      success: false,
      items: [],
      summary: { total: GUJARATI_DRUG_SPECS.length, matched: 0, missing: GUJARATI_DRUG_SPECS.length },
    };
  }

  const manifestItems = [];
  let matchedCount = 0;
  let missingCount = 0;

  for (const item of GUJARATI_DRUG_SPECS) {
    if (!item.guFileName) {
      manifestItems.push({
        category: item.category,
        categorySlug: item.categorySlug,
        drug: item.drug,
        drugSlug: item.drugSlug,
        localRelativePath: null,
        fileSizeBytes: 0,
        targetStoragePath: null,
        mappingStatus: 'missing',
        uploadStatus: 'missing',
        note: 'Gujarati document not provided in drugs-gu/',
      });
      missingCount++;
      continue;
    }

    const localRelativePath = `drugs-gu/${item.guCategoryDir}/${item.guFileName}`;
    const localFullPath = path.join(rootDir, localRelativePath);

    if (fs.existsSync(localFullPath)) {
      const stats = fs.statSync(localFullPath);
      manifestItems.push({
        category: item.category,
        categorySlug: item.categorySlug,
        drug: item.drug,
        drugSlug: item.drugSlug,
        localRelativePath,
        fileSizeBytes: stats.size,
        targetStoragePath: item.targetStoragePath,
        mappingStatus: 'matched',
        uploadStatus: 'pending',
      });
      matchedCount++;
    } else {
      manifestItems.push({
        category: item.category,
        categorySlug: item.categorySlug,
        drug: item.drug,
        drugSlug: item.drugSlug,
        localRelativePath: null,
        fileSizeBytes: 0,
        targetStoragePath: item.targetStoragePath,
        mappingStatus: 'missing',
        uploadStatus: 'missing',
        note: `File not found on disk at ${localRelativePath}`,
      });
      missingCount++;
    }
  }

  // Check for unmapped extra files in drugs-gu
  const unmappedFiles = [];
  function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) scanDir(full);
      else if (e.name.endsWith('.pdf')) {
        const rel = path.relative(rootDir, full).replace(/\\/g, '/');
        const isMapped = manifestItems.some((m) => m.localRelativePath === rel);
        if (!isMapped) {
          unmappedFiles.push(rel);
        }
      }
    }
  }
  scanDir(drugsGuDir);

  const summary = {
    totalApproved: GUJARATI_DRUG_SPECS.length,
    matched: matchedCount,
    missing: missingCount,
    unmappedExtraFiles: unmappedFiles,
  };

  return {
    success: matchedCount === 18 && missingCount === 1,
    items: manifestItems,
    summary,
  };
}

// CLI Execution
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  console.log('--- Generating Gujarati Drug PDF Manifest ---');
  const result = generateGujaratiManifest();

  console.log('\nGujarati Manifest Items:');
  console.table(
    result.items.map((i) => ({
      Category: i.category,
      Drug: i.drug,
      Status: i.mappingStatus,
      'Local File': i.localRelativePath || '(missing)',
      Size: i.fileSizeBytes ? `${(i.fileSizeBytes / 1024).toFixed(1)} KB` : '0',
      'Target Path': i.targetStoragePath || '(none)',
    }))
  );

  console.log('\nSummary:');
  console.log(`  Total approved drugs:   ${result.summary.totalApproved}`);
  console.log(`  Matched Gujarati files: ${result.summary.matched}`);
  console.log(`  Missing in Gujarati:    ${result.summary.missing}`);
  console.log(`  Unmapped extra files:   ${result.summary.unmappedExtraFiles.join(', ') || 'None'}`);

  const outputPath = path.join(rootDir, 'drug-manifest-gu.json');
  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), 'utf-8');
  console.log(`\nSaved Gujarati manifest to: ${path.relative(rootDir, outputPath)}`);
}
