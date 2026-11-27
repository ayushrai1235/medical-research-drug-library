/**
 * Complete Localization Dictionary for Medical Research Drug Library
 * Supported Languages:
 * - 'en': English (Default)
 * - 'gu': Gujarati (ગુજરાતી)
 */

export type SupportedLanguage = 'en' | 'gu';

export const GUJARATI_CATEGORY_NAMES: Record<string, string> = {
  'biguanides': 'બિગુઆનાઇડ્સ',
  'dpp-4-inhibitors': 'ડીપીપી-૪ અવરોધકો',
  'tzd-thiazolidinediones': 'ટીઝેડડી (થિયાઝોલિડિનેડાયોન)',
  'sulfonylureas': 'સલ્ફોનિલ્યુરિયા',
  'alpha-glucosidase-inhibitors': 'આલ્ફા-ગ્લુકોસિડેઝ અવરોધકો',
  'sglt-2-inhibitors': 'એસજીએલટી-૨ અવરોધકો',
  'non-sulphonylureas': 'નોન-સલ્ફોનિલ્યુરિયા',
  'glp-1-receptor-agonists': 'GLP-1 રિસેપ્ટર એગોનિસ્ટ્સ',
};

export const GUJARATI_DRUG_NAMES: Record<string, { gu: string; en: string }> = {
  'metformin': { gu: 'મેટફોર્મિન', en: 'Metformin' },
  'sitagliptin': { gu: 'સિટાગ્લિપ્ટિન', en: 'Sitagliptin' },
  'vildagliptin': { gu: 'વિલ્ડાગ્લિપ્ટિન', en: 'Vildagliptin' },
  'linagliptin': { gu: 'લિનાગ્લિપ્ટિન', en: 'Linagliptin' },
  'saxagliptin': { gu: 'સક્સાગ્લિપ્ટિન', en: 'Saxagliptin' },
  'teneligliptin': { gu: 'ટેનેલિગ્લિપ્ટિન', en: 'Teneligliptin' },
  'pioglitazone': { gu: 'પિયોગ્લિટાઝોન', en: 'Pioglitazone' },
  'glimepiride': { gu: 'ગ્લિમેપિરાઇડ', en: 'Glimepiride' },
  'glipizide': { gu: 'ગ્લિપિઝાઇડ', en: 'Glipizide' },
  'glibenclamide': { gu: 'ગ્લિબેનક્લામાઇડ', en: 'Glibenclamide' },
  'gliclazide': { gu: 'ગ્લિકલાઝાઇડ', en: 'Gliclazide' },
  'acarbose': { gu: 'અકાર્બોઝ', en: 'Acarbose' },
  'miglitol': { gu: 'મિગ્લિટોલ', en: 'Miglitol' },
  'voglibose': { gu: 'વોગ્લિબોઝ', en: 'Voglibose' },
  'empagliflozin': { gu: 'એમ્પાગ્લિફ્લોઝિન', en: 'Empagliflozin' },
  'canagliflozin': { gu: 'કેનાગ્લિફ્લોઝિન', en: 'Canagliflozin' },
  'dapagliflozin': { gu: 'ડાપાગ્લિફ્લોઝિન', en: 'Dapagliflozin' },
  'nateglinide': { gu: 'નેટેગ્લિનાઇડ', en: 'Nateglinide' },
  'repaglinide': { gu: 'રેપાગ્લિનાઇડ', en: 'Repaglinide' },
  'semaglutide': { gu: 'સેમાગ્લુટાઇડ', en: 'Semaglutide' },
};

export const TRANSLATIONS = {
  en: {
    // Header & Navigation
    brandTitle: 'Drug Document Library',
    documentLibrary: 'Document Library',
    backToLibrary: 'Library',
    activeSession: 'Active Session',
    sessionActive: 'Session Active',
    endSession: 'End Session',
    signOut: 'Sign Out',
    researcher: 'Researcher',
    admin: 'Admin',
    administrator: 'Administrator',
    adminDashboard: 'Admin Dashboard',
    activityExplorer: 'Activity Explorer',
    excelExports: 'Excel Exports',

    // Landing & Sign-in
    officialRepo: 'Official diabetes meds Repository',
    knowYourMeds: 'Know your diabetes meds !',
    userSignIn: 'User Sign In',
    enterNameSubtitle: 'Enter your display name to start or resume exploring',
    displayNameLabel: 'Display Name',
    displayNamePlaceholder: 'Enter your name',
    nameHelpText: 'Visible during your session and recorded in document access telemetry.',
    langPreference: 'Language Preference',
    english: 'English',
    gujarati: 'ગુજરાતી (Gujarati)',
    hindi: 'हिन्दी (Hindi)',
    comingSoon: 'Coming Soon',
    full19Pubs: 'Full 20 drug publications active',
    guPubsCount: 'Full 20 drug publications active',
    translationsInReview: 'Translations in review',
    continueAsUser: 'Continue as User',
    initializingSession: 'Initializing Session...',
    openingLibrary: 'Opening Library...',
    openLibrary: 'Open Library',
    nameLengthMinError: 'Please enter a display name with at least 2 characters.',
    nameLengthMaxError: 'Display name must be 50 characters or fewer.',
    sessionIdentityNotice: 'A unique internal session UUID is generated for every user. The display name is not identity verification and does not require an email or password.',
    backToSelection: 'Back to Selection',
    enterLibrary: 'Enter Library',

    // Library Page
    approvedDocLibrary: 'Approved Document Library',
    clinicalResearchDocs: 'Know your diabetes meds',
    libraryDescription: 'Select documents to compare, download individually, or bundle into a single research archive.',
    searchPlaceholder: 'Search by drug name or category...',
    clear: 'Clear',
    categoriesLabel: 'Categories:',
    allCategories: 'All (8 Categories)',
    showingDrugs: 'Showing {visible} of {total} drugs',
    selectDeselectVisible: 'Select / Deselect Visible',
    pdfAvailable: 'PDF Available',
    unavailable: 'Unavailable',
    viewPdf: 'View PDF',
    downloadPdf: 'Download PDF',
    noMatchingDocs: 'No matching documents found',
    noMatchingPrompt: 'Try adjusting your search query or select "All Categories" to see all 20 approved drug documents.',
    drugsUnit: 'drugs',
    drugUnit: 'drug',
    storageLabel: 'Deterministic Storage:',

    // Selection Bar
    selectedCount: '{count} {label} Selected',
    compare: 'Compare',
    zipArchive: 'ZIP',
    opening: 'Opening...',
    archiving: 'Archiving...',
    clearSelection: 'Clear Selection',
    downloadedZipToast: 'Downloaded {count} PDFs as ZIP!',
    compareMinAlert: 'Please select at least two drugs to compare.',

    // Drug Detail
    compareWithAnother: 'Compare with Another Drug',
    pdfUnavailableTitle: 'PDF Document Unavailable',
    returnToLibrary: 'Return to Library',

    // Comparison View
    comparisonAnalysis: 'Comparison Analysis',
    comparisonTitle: 'Side-by-Side Document Comparison',
    comparisonSubtitle: 'Select any two clinical publications to examine formulations, pharmacology, dosages, and safety profiles simultaneously.',
    selectDrug1: 'Select Drug 1',
    selectDrug2: 'Select Drug 2',
    allApprovedOptions: 'All Approved Drugs',
    downloadCombinedPdf: 'Download Combined Landscape PDF',
    downloadBothZip: 'Download Both Originals as ZIP',
    generatingCombined: 'Preparing combined comparison PDF...',
    generatingZip: 'Archiving original publications...',
    mobileViewStyle: 'Mobile View Style:',
    tabs: 'Tabs',
    stacked: 'Stacked',
    paneA: 'Pane A:',
    paneB: 'Pane B:',
    originalDocument: 'Original Document',
    loadingDrug: 'Loading {name}...',
    diffWarning: 'Comparison analysis displays two different approved drugs.',
    downloadCombinedSuccess: 'Combined landscape PDF downloaded successfully!',

    // PDF Viewer
    singlePage: 'Single Page',
    fit: 'Fit',
    sharpening: 'Sharpening...',
    loadingPdf: 'Loading high-resolution research publication...',
    pubNotice: 'Publication Display Notice',
    downloadOriginalPdf: 'Download Original PDF',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    rotatePage: 'Rotate Page',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    previousPage: 'Previous Page',
    nextPage: 'Next Page',
    fitToWidth: 'Fit to Width',
    pendingUpload: 'Pending upload',
    loadingCatalog: 'Loading document catalog...',
    combinedPdfSuccessToast: 'Combined comparison PDF generated and downloaded successfully!',
    originalPdfsZipToast: 'Original PDFs archive downloaded successfully!',
    adminLogin: 'Admin Login',
    selectOptionDefault: 'Select drug...',
    userAccess: 'User Access',
    userAccessDesc: 'Enter your display name to begin your session.',
  },

  gu: {
    // Header & Navigation
    brandTitle: 'દવા દસ્તાવેજ પુસ્તકાલય',
    documentLibrary: 'દસ્તાવેજ પુસ્તકાલય',
    backToLibrary: 'પુસ્તકાલય',
    activeSession: 'સક્રિય સત્ર',
    sessionActive: 'સત્ર સક્રિય',
    endSession: 'સત્ર સમાપ્ત કરો',
    signOut: 'બહાર નીકળો',
    researcher: 'સંશોધન વપરાશકર્તા',
    admin: 'એડમિન',
    administrator: 'સંચાલક',
    adminDashboard: 'એડમિન ડેશબોર્ડ',
    activityExplorer: 'પ્રવૃત્તિ એક્સપ્લોરર',
    excelExports: 'એક્સેલ નિકાસ',

    // Landing & Sign-in
    officialRepo: 'સત્તાવાર ડાયાબિટીસ દવા ભંડાર',
    knowYourMeds: 'તમારી ડાયાબિટીસની દવાઓ જાણો!',
    userSignIn: 'વપરાશકર્તા પ્રવેશ',
    enterNameSubtitle: 'અન્વેષણ શરૂ કરવા અથવા ચાલુ રાખવા માટે તમારું નામ દાખલ કરો',
    displayNameLabel: 'દર્શાવવાનું નામ',
    displayNamePlaceholder: 'તમારું નામ દાખલ કરો',
    nameHelpText: 'તમારા સત્ર દરમિયાન દૃશ્યમાન અને દસ્તાવેજ ઍક્સેસ ટેલિમેટ્રીમાં નોંધાયેલ.',
    langPreference: 'ભાષા પસંદગી',
    english: 'English (અંગ્રેજી)',
    gujarati: 'ગુજરાતી (Gujarati)',
    hindi: 'हिन्दी (Hindi)',
    comingSoon: 'ટૂંક સમયમાં આવી રહ્યું છે',
    full19Pubs: 'સંપૂર્ણ ૨૦ દવા પ્રકાશનો સક્રિય',
    guPubsCount: 'સંપૂર્ણ ૨૦ દવા પ્રકાશનો સક્રિય',
    translationsInReview: 'ભાષાંતર પ્રક્રિયા હેઠળ છે',
    continueAsUser: 'વપરાશકર્તા તરીકે આગળ વધો',
    initializingSession: 'સત્ર શરૂ થઈ રહ્યું છે...',
    openingLibrary: 'પુસ્તકાલય ખુલી રહ્યું છે...',
    openLibrary: 'પુસ્તકાલય ખોલો',
    nameLengthMinError: 'કૃપા કરીને ઓછામાં ઓછા ૨ અક્ષરોનું નામ દાખલ કરો.',
    nameLengthMaxError: 'નામ ૫૦ અક્ષરોથી ઓછું હોવું જોઈએ.',
    sessionIdentityNotice: 'દરેક વપરાશકર્તા માટે અનન્ય સત્ર આઈડી જનરેટ થાય છે. આ માટે ઈમેલ કે પાસવર્ડની જરૂર નથી.',
    backToSelection: 'પસંદગી પર પાછા જાઓ',
    enterLibrary: 'પુસ્તકાલયમાં પ્રવેશ કરો',

    // Library Page
    approvedDocLibrary: 'માન્યતા પ્રાપ્ત દસ્તાવેજ પુસ્તકાલય',
    clinicalResearchDocs: 'તમારી ડાયાબિટીસની દવાઓ જાણો',
    libraryDescription: 'સરખામણી કરવા, વ્યક્તિગત રીતે ડાઉનલોડ કરવા અથવા એક આર્કાઇવમાં સંગ્રહવા માટે દસ્તાવેજો પસંદ કરો.',
    searchPlaceholder: 'દવાનું નામ અથવા શ્રેણી દ્વારા શોધો...',
    clear: 'સાફ કરો',
    categoriesLabel: 'શ્રેણીઓ:',
    allCategories: 'બધી (૮ શ્રેણીઓ)',
    showingDrugs: '{total} માંથી {visible} દવાઓ દર્શાવી રહ્યા છીએ',
    selectDeselectVisible: 'દેખાતી દવાઓ પસંદ / નાપસંદ કરો',
    pdfAvailable: 'પીડીએફ ઉપલબ્ધ',
    unavailable: 'અનુપલબ્ધ',
    viewPdf: 'પીડીએફ જુઓ',
    downloadPdf: 'પીડીએફ ડાઉનલોડ',
    noMatchingDocs: 'કોઈ મેળ ખાતા દસ્તાવેજો મળ્યા નથી',
    noMatchingPrompt: 'તમારી શોધ તપાસો અથવા બધી ૨૦ માન્ય દવાઓ જોવા માટે "બધી શ્રેણીઓ" પસંદ કરો.',
    drugsUnit: 'દવાઓ',
    drugUnit: 'દવા',
    storageLabel: 'સંગ્રહ સ્થાન:',

    // Selection Bar
    selectedCount: '{count} {label} પસંદ કરેલ',
    compare: 'સરખામણી કરો',
    zipArchive: 'ઝિપ',
    opening: 'ખુલી રહ્યું છે...',
    archiving: 'ઝિપ તૈયાર થઈ રહી છે...',
    clearSelection: 'પસંદગી રદ કરો',
    downloadedZipToast: '{count} પીડીએફ સફળતાપૂર્વક ઝિપ તરીકે ડાઉનલોડ થઈ!',
    compareMinAlert: 'સરખામણી કરવા માટે કૃપા કરીને ઓછામાં ઓછી બે દવાઓ પસંદ કરો.',

    // Drug Detail
    compareWithAnother: 'બીજી દવા સાથે સરખામણી કરો',
    pdfUnavailableTitle: 'પીડીએફ દસ્તાવેજ ઉપલબ્ધ નથી',
    returnToLibrary: 'પુસ્તકાલયમાં પાછા ફરો',

    // Comparison View
    comparisonAnalysis: 'તુલનાત્મક વિશ્લેષણ',
    comparisonTitle: 'દસ્તાવેજોની સામસામે સરખામણી',
    comparisonSubtitle: 'ફોર્મ્યુલેશન, ફાર્માકોલોજી, ડોઝ અને સલામતી પ્રોફાઇલની એકસાથે સમીક્ષા કરવા માટે કોઈપણ બે ક્લિનિકલ પ્રકાશનો પસંદ કરો.',
    selectDrug1: 'દવા ૧ પસંદ કરો',
    selectDrug2: 'દવા ૨ પસંદ કરો',
    allApprovedOptions: 'બધી માન્ય દવાઓ',
    downloadCombinedPdf: 'સંયુક્ત લેન્ડસ્કેપ પીડીએફ ડાઉનલોડ કરો',
    downloadBothZip: 'બંને મૂળ દસ્તાવેજો ઝિપ તરીકે ડાઉનલોડ કરો',
    generatingCombined: 'સંયુક્ત તુલના પીડીએફ તૈયાર થઈ રહી છે...',
    generatingZip: 'મૂળ પ્રકાશનો ઝિપમાં તૈયાર થઈ રહ્યાં છે...',
    mobileViewStyle: 'મોબાઇલ દૃશ્ય શૈલી:',
    tabs: 'ટેબ્સ',
    stacked: 'સ્ટેક્ડ',
    paneA: 'વિભાગ અ:',
    paneB: 'વિભાગ બ:',
    originalDocument: 'મૂળ દસ્તાવેજ',
    loadingDrug: '{name} લોડ થઈ રહ્યું છે...',
    diffWarning: 'તુલનાત્મક વિશ્લેષણ બે અલગ અલગ માન્ય દવાઓ દર્શાવે છે.',
    downloadCombinedSuccess: 'સંયુક્ત લેન્ડસ્કેપ પીડીએફ સફળતાપૂર્વક ડાઉનલોડ થઈ!',

    // PDF Viewer
    singlePage: 'એક પેજ',
    fit: 'ફિટ',
    sharpening: 'સ્પષ્ટ થઈ રહ્યું છે...',
    loadingPdf: 'ઉચ્ચ ગુણવત્તાવાળું સંશોધન પ્રકાશન લોડ થઈ રહ્યું છે...',
    pubNotice: 'પ્રકાશન પ્રદર્શન સૂચના',
    downloadOriginalPdf: 'મૂળ પીડીએફ ડાઉનલોડ કરો',
    zoomIn: 'મોટું કરો',
    zoomOut: 'નાનું કરો',
    rotatePage: 'પેજ ફેરવો',
    fullscreen: 'ફુલસ્ક્રીન કરો',
    exitFullscreen: 'ફુલસ્ક્રીન બંધ કરો',
    previousPage: 'પાછલું પેજ',
    nextPage: 'આગલું પેજ',
    fitToWidth: 'પહોળાઈ અનુસાર ગોઠવો',
    pendingUpload: 'અપલોડ બાકી',
    loadingCatalog: 'દસ્તાવેજ સૂચિ લોડ થઈ રહી છે...',
    combinedPdfSuccessToast: 'સંયુક્ત તુલના પીડીએફ તૈયાર થઈ અને સફળતાપૂર્વક ડાઉનલોડ થઈ!',
    originalPdfsZipToast: 'મૂળ પીડીએફ આર્કાઇવ સફળતાપૂર્વક ડાઉનલોડ થયું!',
    adminLogin: 'એડમિન પ્રવેશ',
    selectOptionDefault: 'દવા પસંદ કરો...',
    userAccess: 'વપરાશકર્તા પ્રવેશ',
    userAccessDesc: 'તમારું સત્ર શરૂ કરવા માટે તમારું નામ દાખલ કરો.',
  },
};

/**
 * Returns translated string for a key with interpolation support.
 */
export function getTranslation(lang: string = 'en', key: keyof typeof TRANSLATIONS.en, params?: Record<string, string | number>): string {
  const selectedLang = lang === 'gu' ? 'gu' : 'en';
  let text = TRANSLATIONS[selectedLang][key] || TRANSLATIONS.en[key] || '';
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return text;
}

/**
 * Resolves localized category name.
 */
export function getLocalizedCategoryName(categorySlug: string, fallbackName: string, lang: string = 'en'): string {
  if (lang === 'gu' && GUJARATI_CATEGORY_NAMES[categorySlug]) {
    return GUJARATI_CATEGORY_NAMES[categorySlug];
  }
  return fallbackName;
}

/**
 * Resolves localized drug name.
 * When lang === 'gu', returns Gujarati name (with phonetic clarity).
 */
export function getLocalizedDrugName(drugSlug: string, fallbackName: string, lang: string = 'en'): string {
  if (lang === 'gu' && GUJARATI_DRUG_NAMES[drugSlug.toLowerCase()]) {
    return GUJARATI_DRUG_NAMES[drugSlug.toLowerCase()].gu;
  }
  return fallbackName;
}
