'use client';

import React, { useState, useEffect } from 'react';
import { PdfViewer } from '@/components/pdf/PdfViewer';
import { loadComparisonConcurrently } from '@/lib/pdf/client-pdf';
import {
  Download,
  FileArchive,
  ArrowLeftRight,
  Layers,
  Loader2,
  AlertCircle,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import {
  getTranslation,
  getLocalizedCategoryName,
  getLocalizedDrugName,
} from '@/lib/i18n/translations';

export interface ComparisonDrug {
  id: string;
  name: string;
  slug: string;
  categoryName?: string;
  categorySlug?: string;
}

interface ComparisonViewProps {
  drugs: ComparisonDrug[];
  initialDrug1Id?: string;
  initialDrug2Id?: string;
  fromQuery?: string;
  lang?: string;
}

export function ComparisonView({
  drugs,
  initialDrug1Id,
  initialDrug2Id,
  fromQuery,
  lang = 'en',
}: ComparisonViewProps) {
  const [drug1Id, setDrug1Id] = useState<string>(
    initialDrug1Id || drugs[0]?.id || ''
  );
  const [drug2Id, setDrug2Id] = useState<string>(
    initialDrug2Id || (drugs.length > 1 ? drugs[1]?.id : drugs[0]?.id || '')
  );

  const syncComparisonUrl = (newDrug1: string, newDrug2: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('ids', `${newDrug1},${newDrug2}`);
    if (fromQuery) {
      url.searchParams.set('from', fromQuery);
    }
    window.history.replaceState(null, '', url.toString());
  };

  const handleSelectDrug1 = (id: string) => {
    setDrug1Id(id);
    syncComparisonUrl(id, drug2Id);
  };

  const handleSelectDrug2 = (id: string) => {
    setDrug2Id(id);
    syncComparisonUrl(drug1Id, id);
  };

  const [buffer1, setBuffer1] = useState<ArrayBuffer | null>(null);
  const [buffer2, setBuffer2] = useState<ArrayBuffer | null>(null);
  const [loading1, setLoading1] = useState<boolean>(true);
  const [loading2, setLoading2] = useState<boolean>(true);
  const [error1, setError1] = useState<string | null>(null);
  const [error2, setError2] = useState<string | null>(null);

  const [activeMobileTab, setActiveMobileTab] = useState<'left' | 'right'>('left');
  const [mobileLayout, setMobileLayout] = useState<'tabbed' | 'stacked'>('tabbed');
  const [downloadingZip, setDownloadingZip] = useState<boolean>(false);
  const [downloadingCombined, setDownloadingCombined] = useState<boolean>(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const selectedDrug1 = drugs.find((d) => d.id === drug1Id);
  const selectedDrug2 = drugs.find((d) => d.id === drug2Id);

  // Concurrently stream both documents in parallel with instant cache hits
  useEffect(() => {
    if (!drug1Id || !drug2Id) return;

    setLoading1(true);
    setLoading2(true);
    setError1(null);
    setError2(null);

    const cleanup = loadComparisonConcurrently(
      drug1Id,
      drug2Id,
      (buf) => {
        setBuffer1(buf);
        setLoading1(false);
      },
      (buf) => {
        setBuffer2(buf);
        setLoading2(false);
      },
      (err) => {
        setError1(err.message || 'Failed to load document');
        setLoading1(false);
      },
      (err) => {
        setError2(err.message || 'Failed to load document');
        setLoading2(false);
      },
      lang
    );

    return cleanup;
  }, [drug1Id, drug2Id, lang]);

  // Track comparison_opened event
  useEffect(() => {
    if (drug1Id && drug2Id && drug1Id !== drug2Id) {
      fetch('/api/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'comparison_opened',
          drugId: drug1Id,
          relatedDrugIds: [drug1Id, drug2Id],
          details: {
            drug1: selectedDrug1?.name,
            drug2: selectedDrug2?.name,
          },
        }),
      }).catch((e) => console.error('Error logging comparison_opened:', e));
    }
  }, [drug1Id, drug2Id, selectedDrug1?.name, selectedDrug2?.name]);

  // Handle Download Combined Comparison PDF
  const handleDownloadCombined = async () => {
    if (!drug1Id || !drug2Id) return;
    setDownloadingCombined(true);
    setSuccessToast(null);

    try {
      const res = await fetch('/api/download/comparison', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drugId1: drug1Id, drugId2: drug2Id }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to generate comparison PDF');
      }

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `comparison_${selectedDrug1?.slug || 'drug1'}_vs_${selectedDrug2?.slug || 'drug2'}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);

      setSuccessToast(getTranslation(lang, 'combinedPdfSuccessToast'));
      setTimeout(() => setSuccessToast(null), 4000);
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setDownloadingCombined(false);
    }
  };

  // Handle Download Originals as ZIP
  const handleDownloadZip = async () => {
    const idsToDownload = Array.from(new Set([drug1Id, drug2Id])).filter(Boolean);
    if (idsToDownload.length === 0) return;

    setDownloadingZip(true);
    setSuccessToast(null);

    try {
      const res = await fetch('/api/download/zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drugIds: idsToDownload }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to download ZIP archive');
      }

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `original_research_pdfs_${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);

      setSuccessToast(getTranslation(lang, 'originalPdfsZipToast'));
      setTimeout(() => setSuccessToast(null), 4000);
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setDownloadingZip(false);
    }
  };

  const localizedDrug1Name = selectedDrug1 ? getLocalizedDrugName(selectedDrug1.slug, selectedDrug1.name, lang) : '';
  const localizedDrug2Name = selectedDrug2 ? getLocalizedDrugName(selectedDrug2.slug, selectedDrug2.name, lang) : '';

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Top Header & Actions Bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ArrowLeftRight className="w-5 h-5 text-blue-600" />
              {getTranslation(lang, 'comparisonTitle')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {getTranslation(lang, 'comparisonSubtitle')}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCombined}
              disabled={downloadingCombined || !buffer1 || !buffer2}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 active:scale-[0.98] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition-all duration-75 touch-manipulation cursor-pointer"
            >
              {downloadingCombined ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Layers className="w-4 h-4" />
              )}
              {getTranslation(lang, 'downloadCombinedPdf')}
            </button>

            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloadingZip}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 active:scale-[0.98] disabled:opacity-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-lg border border-slate-300 transition-all duration-75 touch-manipulation cursor-pointer"
            >
              {downloadingZip ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileArchive className="w-4 h-4 text-slate-600" />
              )}
              {getTranslation(lang, 'downloadBothZip')}
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successToast && (
          <div className="mt-3 flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-2 rounded-md text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {successToast}
          </div>
        )}

        {/* Drug Selection Pickers (for 3+ or changing pair) */}
        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Drug 1 Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {getTranslation(lang, 'paneA')}
            </label>
            <select
              value={drug1Id}
              onChange={(e) => handleSelectDrug1(e.target.value)}
              className="w-full text-xs sm:text-sm border border-slate-300 rounded px-2.5 py-1.5 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              {drugs.map((d) => (
                <option key={`drug1-${d.id}`} value={d.id}>
                  {getLocalizedDrugName(d.slug, d.name, lang)} {d.categoryName ? `(${getLocalizedCategoryName(d.categorySlug || '', d.categoryName, lang)})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Drug 2 Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {getTranslation(lang, 'paneB')}
            </label>
            <select
              value={drug2Id}
              onChange={(e) => handleSelectDrug2(e.target.value)}
              className="w-full text-xs sm:text-sm border border-slate-300 rounded px-2.5 py-1.5 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              {drugs.map((d) => (
                <option key={`drug2-${d.id}`} value={d.id}>
                  {getLocalizedDrugName(d.slug, d.name, lang)} {d.categoryName ? `(${getLocalizedCategoryName(d.categorySlug || '', d.categoryName, lang)})` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Layout & Tab Controls */}
      <div className="flex sm:hidden flex-col bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
        <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs">
          <span className="font-semibold text-slate-700">
            {getTranslation(lang, 'mobileViewStyle')}
          </span>
          <div className="inline-flex rounded-md p-0.5 bg-slate-200/80">
            <button
              type="button"
              onClick={() => setMobileLayout('tabbed')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded active:scale-95 transition-all duration-75 touch-manipulation cursor-pointer ${
                mobileLayout === 'tabbed'
                  ? 'bg-white text-blue-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {getTranslation(lang, 'tabs')}
            </button>
            <button
              type="button"
              onClick={() => setMobileLayout('stacked')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded active:scale-95 transition-all duration-75 touch-manipulation cursor-pointer ${
                mobileLayout === 'stacked'
                  ? 'bg-white text-blue-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {getTranslation(lang, 'stacked')}
            </button>
          </div>
        </div>

        {mobileLayout === 'tabbed' && (
          <div className="flex border-t border-slate-100">
            <button
              type="button"
              onClick={() => setActiveMobileTab('left')}
              className={`flex-1 py-2 px-2 text-xs font-bold text-center border-b-2 truncate active:bg-blue-100/60 transition-colors duration-75 touch-manipulation cursor-pointer ${
                activeMobileTab === 'left'
                  ? 'border-blue-600 text-blue-700 bg-blue-50/40'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {getTranslation(lang, 'paneA')} {localizedDrug1Name || '1'}
            </button>
            <button
              type="button"
              onClick={() => setActiveMobileTab('right')}
              className={`flex-1 py-2 px-2 text-xs font-bold text-center border-b-2 truncate active:bg-blue-100/60 transition-colors duration-75 touch-manipulation cursor-pointer ${
                activeMobileTab === 'right'
                  ? 'border-blue-600 text-blue-700 bg-blue-50/40'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {getTranslation(lang, 'paneB')} {localizedDrug2Name || '2'}
            </button>
          </div>
        )}
      </div>

      {/* Dual Viewer Panes Grid (Side-by-side on desktop/tablet, Tabbed or Stacked on mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 min-h-[600px]">
        {/* Left Pane (Drug 1) */}
        <div
          className={`flex flex-col bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm ${
            mobileLayout === 'tabbed' && activeMobileTab === 'right' ? 'hidden sm:flex' : 'flex'
          }`}
        >
          <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-800">
            <span className="flex items-center gap-1.5 truncate">
              <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              {getTranslation(lang, 'paneA')} {localizedDrug1Name}
            </span>
            <span className="text-slate-500 text-[11px] shrink-0">
              {getTranslation(lang, 'originalDocument')}
            </span>
          </div>
          <div className="flex-1 min-h-[500px]">
            {loading1 ? (
              <div className="h-full flex items-center justify-center p-8 text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin mr-2 text-blue-600" />
                {getTranslation(lang, 'loadingDrug', { name: localizedDrug1Name })}
              </div>
            ) : error1 ? (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center text-red-600">
                <AlertCircle className="w-8 h-8 mb-2" />
                <p className="text-xs font-medium">{error1}</p>
              </div>
            ) : buffer1 ? (
              <PdfViewer
                pdfBuffer={buffer1}
                drugId={drug1Id}
                drugName={localizedDrug1Name}
                height="100%"
                lang={lang}
              />
            ) : null}
          </div>
        </div>

        {/* Right Pane (Drug 2) */}
        <div
          className={`flex flex-col bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm ${
            mobileLayout === 'tabbed' && activeMobileTab === 'left' ? 'hidden sm:flex' : 'flex'
          }`}
        >
          <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-800">
            <span className="flex items-center gap-1.5 truncate">
              <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              {getTranslation(lang, 'paneB')} {localizedDrug2Name}
            </span>
            <span className="text-slate-500 text-[11px] shrink-0">
              {getTranslation(lang, 'originalDocument')}
            </span>
          </div>
          <div className="flex-1 min-h-[500px]">
            {loading2 ? (
              <div className="h-full flex items-center justify-center p-8 text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin mr-2 text-blue-600" />
                {getTranslation(lang, 'loadingDrug', { name: localizedDrug2Name })}
              </div>
            ) : error2 ? (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center text-red-600">
                <AlertCircle className="w-8 h-8 mb-2" />
                <p className="text-xs font-medium">{error2}</p>
              </div>
            ) : buffer2 ? (
              <PdfViewer
                pdfBuffer={buffer2}
                drugId={drug2Id}
                drugName={localizedDrug2Name}
                height="100%"
                lang={lang}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

