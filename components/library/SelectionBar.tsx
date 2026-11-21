'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeftRight,
  Download,
  X,
  FileArchive,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { getTranslation } from '@/lib/i18n/translations';

interface SelectionBarProps {
  selectedDrugIds: string[];
  onClearSelection: () => void;
  lang?: string;
}

export function SelectionBar({
  selectedDrugIds,
  onClearSelection,
  lang = 'en',
}: SelectionBarProps) {
  const router = useRouter();
  const [downloadingZip, setDownloadingZip] = useState<boolean>(false);
  const [isNavigating, startTransition] = useTransition();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (selectedDrugIds.length === 0) {
    return null;
  }

  const handleCompare = () => {
    if (selectedDrugIds.length < 2) {
      alert(getTranslation(lang, 'compareMinAlert'));
      return;
    }
    const query = selectedDrugIds.join(',');
    const currentSearch = typeof window !== 'undefined' ? window.location.search.replace(/^\?/, '') : '';
    const targetUrl = currentSearch
      ? `/compare?ids=${encodeURIComponent(query)}&from=${encodeURIComponent(currentSearch)}`
      : `/compare?ids=${encodeURIComponent(query)}`;

    startTransition(() => {
      router.push(targetUrl);
    });
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    setToastMessage(null);

    try {
      const res = await fetch('/api/download/zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drugIds: selectedDrugIds }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to download ZIP');
      }

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `medical_research_selected_drugs_${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);

      setToastMessage(getTranslation(lang, 'downloadedZipToast', { count: selectedDrugIds.length }));
      setTimeout(() => setToastMessage(null), 4000);
    } catch (err: any) {
      alert(`ZIP Download Error: ${err.message}`);
    } finally {
      setDownloadingZip(false);
    }
  };

  const countLabel = getTranslation(lang, selectedDrugIds.length === 1 ? 'drugUnit' : 'drugsUnit');
  const selectedText = getTranslation(lang, 'selectedCount', {
    count: selectedDrugIds.length,
    label: countLabel,
  });

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 animate-in fade-in slide-in-from-bottom-4 duration-150">
      <div className="bg-slate-900 text-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Count */}
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
            {selectedDrugIds.length}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-slate-100">
            {selectedText}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleCompare}
            disabled={selectedDrugIds.length < 2 || isNavigating}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 active:scale-[0.97] disabled:opacity-40 text-white text-xs font-semibold rounded-xl shadow-xs transition-all duration-75 touch-manipulation cursor-pointer"
            title={selectedDrugIds.length < 2 ? getTranslation(lang, 'compareMinAlert') : getTranslation(lang, 'compare')}
          >
            {isNavigating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{getTranslation(lang, 'opening')}</span>
              </>
            ) : (
              <>
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>{getTranslation(lang, 'compare')} {selectedDrugIds.length >= 2 ? `(${selectedDrugIds.length})` : ''}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={downloadingZip}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 active:scale-[0.97] disabled:opacity-40 text-slate-200 text-xs font-semibold rounded-xl border border-slate-600 transition-all duration-75 touch-manipulation cursor-pointer"
          >
            {downloadingZip ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{getTranslation(lang, 'archiving')}</span>
              </>
            ) : (
              <>
                <FileArchive className="w-3.5 h-3.5 text-slate-400" />
                <span>{getTranslation(lang, 'zipArchive')} ({selectedDrugIds.length})</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClearSelection}
            aria-label={getTranslation(lang, 'clearSelection')}
            title={getTranslation(lang, 'clearSelection')}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 active:scale-90 rounded-xl transition-all duration-75 touch-manipulation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="mt-2 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium text-center shadow-lg animate-in fade-in flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}
