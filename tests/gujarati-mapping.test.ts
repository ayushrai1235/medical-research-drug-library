import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  MEDICINE_LANGUAGE_MAPPINGS,
  getMedicineMappingBySlug,
  resolveDrugStoragePath,
  GUJARATI_CATEGORY_NAME_MAP,
} from '../lib/pdf/gujarati-mapping';

describe('Gujarati PDF Mapping & Language System', () => {
  it('contains exactly 20 approved diabetes medicines', () => {
    expect(MEDICINE_LANGUAGE_MAPPINGS.length).toBe(20);
  });

  it('preserves the approved 8 categories across both languages', () => {
    const categorySlugs = new Set(MEDICINE_LANGUAGE_MAPPINGS.map((m) => m.categorySlug));
    expect(categorySlugs.size).toBe(8);
    expect(categorySlugs.has('biguanides')).toBe(true);
    expect(categorySlugs.has('dpp-4-inhibitors')).toBe(true);
    expect(categorySlugs.has('tzd-thiazolidinediones')).toBe(true);
    expect(categorySlugs.has('sulfonylureas')).toBe(true);
    expect(categorySlugs.has('alpha-glucosidase-inhibitors')).toBe(true);
    expect(categorySlugs.has('sglt-2-inhibitors')).toBe(true);
    expect(categorySlugs.has('non-sulphonylureas')).toBe(true);
    expect(categorySlugs.has('glp-1-receptor-agonists')).toBe(true);
  });

  it('maps all 20 medicines to available Gujarati PDFs', () => {
    const available = MEDICINE_LANGUAGE_MAPPINGS.filter((m) => m.isGujaratiAvailable);
    expect(available.length).toBe(20);
  });

  it('identifies Teneligliptin under DPP-4 Inhibitors and Semaglutide under GLP-1 Receptor Agonists', () => {
    const teneligliptin = getMedicineMappingBySlug('teneligliptin');
    expect(teneligliptin).toBeDefined();
    expect(teneligliptin?.categorySlug).toBe('dpp-4-inhibitors');
    expect(teneligliptin?.isGujaratiAvailable).toBe(true);
    expect(teneligliptin?.gujaratiStoragePath).toBe('drugs-gu/dpp-4-inhibitors/Teneligliptin.pdf');

    const semaglutide = getMedicineMappingBySlug('semaglutide');
    expect(semaglutide).toBeDefined();
    expect(semaglutide?.categorySlug).toBe('glp-1-receptor-agonists');
    expect(semaglutide?.englishStoragePath).toBe('drugs/glp-1-receptor-agonists/Semaglutide.pdf');
    expect(semaglutide?.gujaratiStoragePath).toBe('drugs-gu/glp-1-receptor-agonists/Semaglutide.pdf');
  });

  it('resolves English paths for all 19 medicines', () => {
    for (const item of MEDICINE_LANGUAGE_MAPPINGS) {
      const resolved = resolveDrugStoragePath({ slug: item.drugSlug }, 'en');
      expect(resolved.status).toBe('available');
      expect(resolved.storagePath).toBe(item.englishStoragePath);
    }
  });

  it('resolves Gujarati paths for all 19 available medicines', () => {
    for (const item of MEDICINE_LANGUAGE_MAPPINGS) {
      const resolved = resolveDrugStoragePath({ slug: item.drugSlug }, 'gu');
      expect(resolved.status).toBe('available');
      expect(resolved.storagePath).toBe(item.gujaratiStoragePath);
      expect(resolved.storagePath?.startsWith('drugs-gu/')).toBe(true);
    }
  });

  it('handles unknown drug in Gujarati without throwing', () => {
    const resolved = resolveDrugStoragePath({ slug: 'non-existent-drug', name: 'Unknown' }, 'gu');
    expect(resolved.status).toBe('missing');
    expect(resolved.storagePath).toBeNull();
    expect(resolved.errorReason).toContain('currently unavailable');
  });

  it('verifies both standalone root folders exist on disk with valid PDFs', () => {
    const rootDir = path.resolve(__dirname, '..');
    const englishDir = path.join(rootDir, 'drugs');
    const gujaratiDir = path.join(rootDir, 'drugs-gu');

    expect(fs.existsSync(englishDir)).toBe(true);
    expect(fs.existsSync(gujaratiDir)).toBe(true);

    // Verify all 18 available Gujarati local files exist in drugs-gu
    for (const item of MEDICINE_LANGUAGE_MAPPINGS) {
      if (item.isGujaratiAvailable && item.gujaratiLocalPath) {
        const fullLocalPath = path.join(rootDir, item.gujaratiLocalPath);
        expect(fs.existsSync(fullLocalPath)).toBe(true);
      }
    }
  });
});
