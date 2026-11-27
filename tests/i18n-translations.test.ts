import { describe, it, expect } from 'vitest';
import {
  TRANSLATIONS,
  GUJARATI_CATEGORY_NAMES,
  GUJARATI_DRUG_NAMES,
  getTranslation,
  getLocalizedCategoryName,
  getLocalizedDrugName,
} from '../lib/i18n/translations';

describe('i18n Complete Localization Dictionary', () => {
  it('has identical keys for both English and Gujarati translations', () => {
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    const guKeys = Object.keys(TRANSLATIONS.gu).sort();

    expect(guKeys).toEqual(enKeys);

    // Verify no empty string values in Gujarati dictionary
    for (const key of enKeys) {
      const guVal = TRANSLATIONS.gu[key as keyof typeof TRANSLATIONS.gu];
      expect(guVal).toBeTruthy();
      expect(typeof guVal).toBe('string');
      expect(guVal.trim().length).toBeGreaterThan(0);
    }
  });

  it('maps all 8 approved categories into Gujarati', () => {
    const requiredCategories = [
      'biguanides',
      'dpp-4-inhibitors',
      'tzd-thiazolidinediones',
      'sulfonylureas',
      'alpha-glucosidase-inhibitors',
      'sglt-2-inhibitors',
      'non-sulphonylureas',
      'glp-1-receptor-agonists',
    ];

    for (const catSlug of requiredCategories) {
      expect(GUJARATI_CATEGORY_NAMES[catSlug]).toBeDefined();
      expect(GUJARATI_CATEGORY_NAMES[catSlug].length).toBeGreaterThan(0);
      const localized = getLocalizedCategoryName(catSlug, 'Fallback Category', 'gu');
      expect(localized).toBe(GUJARATI_CATEGORY_NAMES[catSlug]);
      expect(localized).not.toBe('Fallback Category');
    }
  });

  it('falls back to provided category name when lang is English', () => {
    const fallback = 'Biguanides';
    const localized = getLocalizedCategoryName('biguanides', fallback, 'en');
    expect(localized).toBe(fallback);
  });

  it('maps all 20 approved drugs into Gujarati', () => {
    const approvedDrugSlugs = [
      'metformin',
      'sitagliptin',
      'vildagliptin',
      'linagliptin',
      'saxagliptin',
      'teneligliptin',
      'pioglitazone',
      'glimepiride',
      'glipizide',
      'glibenclamide',
      'gliclazide',
      'acarbose',
      'miglitol',
      'voglibose',
      'empagliflozin',
      'canagliflozin',
      'dapagliflozin',
      'nateglinide',
      'repaglinide',
      'semaglutide',
    ];

    for (const slug of approvedDrugSlugs) {
      expect(GUJARATI_DRUG_NAMES[slug]).toBeDefined();
      expect(GUJARATI_DRUG_NAMES[slug].gu.length).toBeGreaterThan(0);
      const localized = getLocalizedDrugName(slug, 'Fallback Drug', 'gu');
      expect(localized).toBe(GUJARATI_DRUG_NAMES[slug].gu);
      expect(localized).not.toBe('Fallback Drug');
    }
  });

  it('falls back to provided drug name when lang is English', () => {
    const fallback = 'Metformin';
    const localized = getLocalizedDrugName('metformin', fallback, 'en');
    expect(localized).toBe(fallback);
  });

  it('translates UI strings correctly with parameters for both languages', () => {
    // Parameterized translation in English
    const enShowing = getTranslation('en', 'showingDrugs', { visible: 5, total: 19 });
    expect(enShowing).toBe('Showing 5 of 19 drugs');

    // Parameterized translation in Gujarati
    const guShowing = getTranslation('gu', 'showingDrugs', { visible: 5, total: 19 });
    expect(guShowing).toBe('19 માંથી 5 દવાઓ દર્શાવી રહ્યા છીએ');

    // Toast message with count
    const enToast = getTranslation('en', 'downloadedZipToast', { count: 3 });
    expect(enToast).toBe('Downloaded 3 PDFs as ZIP!');

    const guToast = getTranslation('gu', 'downloadedZipToast', { count: 3 });
    expect(guToast).toBe('3 પીડીએફ સફળતાપૂર્વક ઝિપ તરીકે ડાઉનલોડ થઈ!');
  });

  it('translates core navigation, header and viewer terms into Gujarati', () => {
    expect(getTranslation('gu', 'brandTitle')).toBe('દવા દસ્તાવેજ પુસ્તકાલય');
    expect(getTranslation('gu', 'documentLibrary')).toBe('દસ્તાવેજ પુસ્તકાલય');
    expect(getTranslation('gu', 'backToLibrary')).toBe('પુસ્તકાલય');
    expect(getTranslation('gu', 'activeSession')).toBe('સક્રિય સત્ર');
    expect(getTranslation('gu', 'endSession')).toBe('સત્ર સમાપ્ત કરો');
    expect(getTranslation('gu', 'viewPdf')).toBe('પીડીએફ જુઓ');
    expect(getTranslation('gu', 'downloadPdf')).toBe('પીડીએફ ડાઉનલોડ');
    expect(getTranslation('gu', 'compare')).toBe('સરખામણી કરો');
    expect(getTranslation('gu', 'zipArchive')).toBe('ઝિપ');
    expect(getTranslation('gu', 'clearSelection')).toBe('પસંદગી રદ કરો');
    expect(getTranslation('gu', 'singlePage')).toBe('એક પેજ');
    expect(getTranslation('gu', 'fit')).toBe('ફિટ');
    expect(getTranslation('gu', 'sharpening')).toBe('સ્પષ્ટ થઈ રહ્યું છે...');
    expect(getTranslation('gu', 'fullscreen')).toBe('ફુલસ્ક્રીન કરો');
    expect(getTranslation('gu', 'exitFullscreen')).toBe('ફુલસ્ક્રીન બંધ કરો');
    expect(getTranslation('gu', 'comparisonTitle')).toBe('દસ્તાવેજોની સામસામે સરખામણી');
    expect(getTranslation('gu', 'downloadCombinedPdf')).toBe('સંયુક્ત લેન્ડસ્કેપ પીડીએફ ડાઉનલોડ કરો');
    expect(getTranslation('gu', 'downloadBothZip')).toBe('બંને મૂળ દસ્તાવેજો ઝિપ તરીકે ડાઉનલોડ કરો');
    expect(getTranslation('gu', 'pdfUnavailableTitle')).toBe('પીડીએફ દસ્તાવેજ ઉપલબ્ધ નથી');
    expect(getTranslation('gu', 'returnToLibrary')).toBe('પુસ્તકાલયમાં પાછા ફરો');
  });
});
