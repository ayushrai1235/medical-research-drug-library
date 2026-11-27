/**
 * Centralized Language-Aware PDF Mapping for Medical Research Drug Library
 * Maps canonical 19 approved diabetes medicines across English and Gujarati documents.
 * 
 * Local Root Folders:
 * - English: drugs/
 * - Gujarati: drugs-gu/
 * 
 * Supabase Storage Paths:
 * - English: drugs/{categorySlug}/{DrugName}.pdf
 * - Gujarati: drugs-gu/{categorySlug}/{DrugName}.pdf
 */

export interface MedicineLanguageMapping {
  drug: string;
  drugSlug: string;
  category: string;
  categorySlug: string;
  englishLocalPath: string;
  englishStoragePath: string;
  gujaratiCategoryName: string;
  gujaratiFileName: string | null;
  gujaratiLocalPath: string | null;
  gujaratiStoragePath: string | null;
  isGujaratiAvailable: boolean;
}

export const GUJARATI_CATEGORY_NAME_MAP: Record<string, string> = {
  'biguanides': 'બિગુઆનાઇડ્સ',
  'dpp-4-inhibitors': 'ડીપીપી-૪-અવરોધકો',
  'tzd-thiazolidinediones': 'ટીઝેડડી-થિયાઝોલિડિનેડાયોન',
  'sulfonylureas': 'સલ્ફોનિલ્યુરિયા',
  'alpha-glucosidase-inhibitors': 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
  'sglt-2-inhibitors': 'એસજીએલટી-૨-અવરોધકો',
  'non-sulphonylureas': 'નોન-સલ્ફોનિલ્યુરિયા',
  'glp-1-receptor-agonists': 'GLP-1 રિસેપ્ટર એગોનિસ્ટ્સ',
};

export const MEDICINE_LANGUAGE_MAPPINGS: MedicineLanguageMapping[] = [
  // 1. Biguanides
  {
    drug: 'Metformin',
    drugSlug: 'metformin',
    category: 'Biguanides',
    categorySlug: 'biguanides',
    englishLocalPath: 'drugs/biguanides/Metformin.pdf',
    englishStoragePath: 'drugs/biguanides/Metformin.pdf',
    gujaratiCategoryName: 'બિગુઆનાઇડ્સ',
    gujaratiFileName: 'મેટફોર્મિન.pdf',
    gujaratiLocalPath: 'drugs-gu/બિગુઆનાઇડ્સ/મેટફોર્મિન.pdf',
    gujaratiStoragePath: 'drugs-gu/biguanides/Metformin.pdf',
    isGujaratiAvailable: true,
  },

  // 2. DPP-4 Inhibitors
  {
    drug: 'Sitagliptin',
    drugSlug: 'sitagliptin',
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    englishLocalPath: 'drugs/dpp-4-inhibitors/Sitagliptin.pdf',
    englishStoragePath: 'drugs/dpp-4-inhibitors/Sitagliptin.pdf',
    gujaratiCategoryName: 'ડીપીપી-૪-અવરોધકો',
    gujaratiFileName: 'સિટાગ્લિપ્ટિન.pdf',
    gujaratiLocalPath: 'drugs-gu/ડીપીપી-૪-અવરોધકો/સિટાગ્લિપ્ટિન.pdf',
    gujaratiStoragePath: 'drugs-gu/dpp-4-inhibitors/Sitagliptin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Vildagliptin',
    drugSlug: 'vildagliptin',
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    englishLocalPath: 'drugs/dpp-4-inhibitors/Vildagliptin.pdf',
    englishStoragePath: 'drugs/dpp-4-inhibitors/Vildagliptin.pdf',
    gujaratiCategoryName: 'ડીપીપી-૪-અવરોધકો',
    gujaratiFileName: 'વિલ્ડાગ્લિપ્ટિન.pdf',
    gujaratiLocalPath: 'drugs-gu/ડીપીપી-૪-અવરોધકો/વિલ્ડાગ્લિપ્ટિન.pdf',
    gujaratiStoragePath: 'drugs-gu/dpp-4-inhibitors/Vildagliptin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Linagliptin',
    drugSlug: 'linagliptin',
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    englishLocalPath: 'drugs/dpp-4-inhibitors/Linagliptin.pdf',
    englishStoragePath: 'drugs/dpp-4-inhibitors/Linagliptin.pdf',
    gujaratiCategoryName: 'ડીપીપી-૪-અવરોધકો',
    gujaratiFileName: 'લિનાગ્લિપ્ટિન.pdf',
    gujaratiLocalPath: 'drugs-gu/ડીપીપી-૪-અવરોધકો/લિનાગ્લિપ્ટિન.pdf',
    gujaratiStoragePath: 'drugs-gu/dpp-4-inhibitors/Linagliptin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Saxagliptin',
    drugSlug: 'saxagliptin',
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    englishLocalPath: 'drugs/dpp-4-inhibitors/Saxagliptin.pdf',
    englishStoragePath: 'drugs/dpp-4-inhibitors/Saxagliptin.pdf',
    gujaratiCategoryName: 'ડીપીપી-૪-અવરોધકો',
    gujaratiFileName: 'સક્સાગ્લિપ્ટિન.pdf',
    gujaratiLocalPath: 'drugs-gu/ડીપીપી-૪-અવરોધકો/સક્સાગ્લિપ્ટિન.pdf',
    gujaratiStoragePath: 'drugs-gu/dpp-4-inhibitors/Saxagliptin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Teneligliptin',
    drugSlug: 'teneligliptin',
    category: 'DPP-4 Inhibitors',
    categorySlug: 'dpp-4-inhibitors',
    englishLocalPath: 'drugs/dpp-4-inhibitors/Teneligliptin.pdf',
    englishStoragePath: 'drugs/dpp-4-inhibitors/Teneligliptin.pdf',
    gujaratiCategoryName: 'ડીપીપી-૪-અવરોધકો',
    gujaratiFileName: 'ટેનેલિગ્લિપ્ટિન.pdf',
    gujaratiLocalPath: 'drugs-gu/ડીપીપી-૪-અવરોધકો/ટેનેલિગ્લિપ્ટિન.pdf',
    gujaratiStoragePath: 'drugs-gu/dpp-4-inhibitors/Teneligliptin.pdf',
    isGujaratiAvailable: true,
  },

  // 3. TZDs (Thiazolidinediones)
  {
    drug: 'Pioglitazone',
    drugSlug: 'pioglitazone',
    category: 'TZDs (Thiazolidinediones)',
    categorySlug: 'tzd-thiazolidinediones',
    englishLocalPath: 'drugs/tzd-thiazolidinediones/Pioglitazone.pdf',
    englishStoragePath: 'drugs/tzd-thiazolidinediones/Pioglitazone.pdf',
    gujaratiCategoryName: 'ટીઝેડડી-થિયાઝોલિડિનેડાયોન',
    gujaratiFileName: 'પિયોગ્લિટાઝોન.pdf',
    gujaratiLocalPath: 'drugs-gu/ટીઝેડડી-થિયાઝોલિડિનેડાયોન/પિયોગ્લિટાઝોન.pdf',
    gujaratiStoragePath: 'drugs-gu/tzd-thiazolidinediones/Pioglitazone.pdf',
    isGujaratiAvailable: true,
  },

  // 4. Sulfonylureas
  {
    drug: 'Glimepiride',
    drugSlug: 'glimepiride',
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    englishLocalPath: 'drugs/sulfonylureas/Glimepiride.pdf',
    englishStoragePath: 'drugs/sulfonylureas/Glimepiride.pdf',
    gujaratiCategoryName: 'સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'ગ્લિમેપિરાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/સલ્ફોનિલ્યુરિયા/ગ્લિમેપિરાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/sulfonylureas/Glimepiride.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Glipizide',
    drugSlug: 'glipizide',
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    englishLocalPath: 'drugs/sulfonylureas/Glipizide.pdf',
    englishStoragePath: 'drugs/sulfonylureas/Glipizide.pdf',
    gujaratiCategoryName: 'સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'ગ્લિપિઝાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/સલ્ફોનિલ્યુરિયા/ગ્લિપિઝાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/sulfonylureas/Glipizide.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Glibenclamide',
    drugSlug: 'glibenclamide',
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    englishLocalPath: 'drugs/sulfonylureas/Glibenclamide.pdf',
    englishStoragePath: 'drugs/sulfonylureas/Glibenclamide.pdf',
    gujaratiCategoryName: 'સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'ગ્લિબેનક્લામાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/સલ્ફોનિલ્યુરિયા/ગ્લિબેનક્લામાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/sulfonylureas/Glibenclamide.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Gliclazide',
    drugSlug: 'gliclazide',
    category: 'Sulfonylureas',
    categorySlug: 'sulfonylureas',
    englishLocalPath: 'drugs/sulfonylureas/Gliclazide.pdf',
    englishStoragePath: 'drugs/sulfonylureas/Gliclazide.pdf',
    gujaratiCategoryName: 'સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'ગ્લિકલાઝાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/સલ્ફોનિલ્યુરિયા/ગ્લિકલાઝાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/sulfonylureas/Gliclazide.pdf',
    isGujaratiAvailable: true,
  },

  // 5. Alpha-glucosidase Inhibitors
  {
    drug: 'Acarbose',
    drugSlug: 'acarbose',
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    englishLocalPath: 'drugs/alpha-glucosidase-inhibitors/Acarbose.pdf',
    englishStoragePath: 'drugs/alpha-glucosidase-inhibitors/Acarbose.pdf',
    gujaratiCategoryName: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    gujaratiFileName: 'અકાર્બોઝ.pdf',
    gujaratiLocalPath: 'drugs-gu/આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો/અકાર્બોઝ.pdf',
    gujaratiStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Acarbose.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Miglitol',
    drugSlug: 'miglitol',
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    englishLocalPath: 'drugs/alpha-glucosidase-inhibitors/Miglitol.pdf',
    englishStoragePath: 'drugs/alpha-glucosidase-inhibitors/Miglitol.pdf',
    gujaratiCategoryName: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    gujaratiFileName: 'મિગ્લિટોલ.pdf',
    gujaratiLocalPath: 'drugs-gu/આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો/મિગ્લિટોલ.pdf',
    gujaratiStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Miglitol.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Voglibose',
    drugSlug: 'voglibose',
    category: 'Alpha-glucosidase Inhibitors',
    categorySlug: 'alpha-glucosidase-inhibitors',
    englishLocalPath: 'drugs/alpha-glucosidase-inhibitors/Voglibose.pdf',
    englishStoragePath: 'drugs/alpha-glucosidase-inhibitors/Voglibose.pdf',
    gujaratiCategoryName: 'આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો',
    gujaratiFileName: 'વોગ્લિબોઝ.pdf',
    gujaratiLocalPath: 'drugs-gu/આલ્ફા-ગ્લુકોસિડેઝ-અવરોધકો/વોગ્લિબોઝ.pdf',
    gujaratiStoragePath: 'drugs-gu/alpha-glucosidase-inhibitors/Voglibose.pdf',
    isGujaratiAvailable: true,
  },

  // 6. SGLT-2 Inhibitors
  {
    drug: 'Empagliflozin',
    drugSlug: 'empagliflozin',
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    englishLocalPath: 'drugs/sglt-2-inhibitors/Empagliflozin.pdf',
    englishStoragePath: 'drugs/sglt-2-inhibitors/Empagliflozin.pdf',
    gujaratiCategoryName: 'એસજીએલટી-૨-અવરોધકો',
    gujaratiFileName: 'એમ્પાગ્લિફ્લોઝિન.pdf',
    gujaratiLocalPath: 'drugs-gu/એસજીએલટી-૨-અવરોધકો/એમ્પાગ્લિફ્લોઝિન.pdf',
    gujaratiStoragePath: 'drugs-gu/sglt-2-inhibitors/Empagliflozin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Canagliflozin',
    drugSlug: 'canagliflozin',
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    englishLocalPath: 'drugs/sglt-2-inhibitors/Canagliflozin.pdf',
    englishStoragePath: 'drugs/sglt-2-inhibitors/Canagliflozin.pdf',
    gujaratiCategoryName: 'એસજીએલટી-૨-અવરોધકો',
    gujaratiFileName: 'કેનાગ્લિફ્લોઝિન.pdf',
    gujaratiLocalPath: 'drugs-gu/એસજીએલટી-૨-અવરોધકો/કેનાગ્લિફ્લોઝિન.pdf',
    gujaratiStoragePath: 'drugs-gu/sglt-2-inhibitors/Canagliflozin.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Dapagliflozin',
    drugSlug: 'dapagliflozin',
    category: 'SGLT-2 Inhibitors',
    categorySlug: 'sglt-2-inhibitors',
    englishLocalPath: 'drugs/sglt-2-inhibitors/Dapagliflozin.pdf',
    englishStoragePath: 'drugs/sglt-2-inhibitors/Dapagliflozin.pdf',
    gujaratiCategoryName: 'એસજીએલટી-૨-અવરોધકો',
    gujaratiFileName: 'ડાપાગ્લિફ્લોઝિન.pdf',
    gujaratiLocalPath: 'drugs-gu/એસજીએલટી-૨-અવરોધકો/ડાપાગ્લિફ્લોઝિન.pdf',
    gujaratiStoragePath: 'drugs-gu/sglt-2-inhibitors/Dapagliflozin.pdf',
    isGujaratiAvailable: true,
  },

  // 7. Non-Sulphonylureas
  {
    drug: 'Nateglinide',
    drugSlug: 'nateglinide',
    category: 'Non-Sulphonylureas',
    categorySlug: 'non-sulphonylureas',
    englishLocalPath: 'drugs/non-sulphonylureas/Nateglinide.pdf',
    englishStoragePath: 'drugs/non-sulphonylureas/Nateglinide.pdf',
    gujaratiCategoryName: 'નોન-સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'નેટેગ્લિનાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/નોન-સલ્ફોનિલ્યુરિયા/નેટેગ્લિનાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/non-sulphonylureas/Nateglinide.pdf',
    isGujaratiAvailable: true,
  },
  {
    drug: 'Repaglinide',
    drugSlug: 'repaglinide',
    category: 'Non-Sulphonylureas',
    categorySlug: 'non-sulphonylureas',
    englishLocalPath: 'drugs/non-sulphonylureas/Repaglinide.pdf',
    englishStoragePath: 'drugs/non-sulphonylureas/Repaglinide.pdf',
    gujaratiCategoryName: 'નોન-સલ્ફોનિલ્યુરિયા',
    gujaratiFileName: 'રેપાગ્લિનાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/નોન-સલ્ફોનિલ્યુરિયા/રેપાગ્લિનાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/non-sulphonylureas/Repaglinide.pdf',
    isGujaratiAvailable: true,
  },
  // 8. GLP-1 Receptor Agonists
  {
    drug: 'Semaglutide',
    drugSlug: 'semaglutide',
    category: 'GLP-1 Receptor Agonists',
    categorySlug: 'glp-1-receptor-agonists',
    englishLocalPath: 'drugs/glp-1-receptor-agonists/Semaglutide.pdf',
    englishStoragePath: 'drugs/glp-1-receptor-agonists/Semaglutide.pdf',
    gujaratiCategoryName: 'GLP-1 રિસેપ્ટર એગોનિસ્ટ્સ',
    gujaratiFileName: 'સેમાગ્લુટાઇડ.pdf',
    gujaratiLocalPath: 'drugs-gu/GLP-1 રિસેપ્ટર એગોનિસ્ટ્સ/સેમાગ્લુટાઇડ.pdf',
    gujaratiStoragePath: 'drugs-gu/glp-1-receptor-agonists/Semaglutide.pdf',
    isGujaratiAvailable: true,
  },
];

const MAPPING_BY_SLUG = new Map<string, MedicineLanguageMapping>(
  MEDICINE_LANGUAGE_MAPPINGS.map((m) => [m.drugSlug, m])
);

/**
 * Returns the mapping for a drug slug.
 */
export function getMedicineMappingBySlug(slug: string): MedicineLanguageMapping | undefined {
  return MAPPING_BY_SLUG.get(slug.toLowerCase().trim());
}

/**
 * Resolves the appropriate Supabase Storage path for a drug given the requested language.
 * Handles graceful fallback or explicit null with error logging if Gujarati document is missing.
 */
export function resolveDrugStoragePath(
  drug: { slug: string; name?: string; pdf_storage_path?: string | null },
  language: string = 'en'
): {
  storagePath: string | null;
  status: 'available' | 'missing';
  errorReason?: string;
} {
  const normLang = language === 'gu' ? 'gu' : 'en';

  if (normLang === 'en') {
    const path = drug.pdf_storage_path || getMedicineMappingBySlug(drug.slug)?.englishStoragePath || null;
    return {
      storagePath: path,
      status: path ? 'available' : 'missing',
      errorReason: path ? undefined : `English PDF path for ${drug.name || drug.slug} not found`,
    };
  }

  // Gujarati resolution
  const mapping = getMedicineMappingBySlug(drug.slug);
  if (!mapping || !mapping.isGujaratiAvailable || !mapping.gujaratiStoragePath) {
    console.warn(`[Gujarati Mapping] Missing Gujarati PDF mapping for drug: ${drug.name || drug.slug}`);
    return {
      storagePath: null,
      status: 'missing',
      errorReason: `Gujarati publication for ${drug.name || drug.slug} is currently unavailable`,
    };
  }

  return {
    storagePath: mapping.gujaratiStoragePath,
    status: 'available',
  };
}
