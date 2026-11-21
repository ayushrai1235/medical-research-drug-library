'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  ArrowRight,
  Globe,
  Check,
  Loader2,
  Shield,
  BookOpen,
} from 'lucide-react';
import { getTranslation } from '@/lib/i18n/translations';

interface ResearchSignInFormProps {
  activeSession?: {
    id: string;
    displayName: string;
    preferredLanguage: string;
  } | null;
  onLanguageChange?: (lang: 'en' | 'hi' | 'gu') => void;
}

export function ResearchSignInForm({ activeSession, onLanguageChange }: ResearchSignInFormProps) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(activeSession?.displayName || '');
  const [language, setLanguage] = useState<'en' | 'hi' | 'gu'>((activeSession?.preferredLanguage as any) || 'en');
  const [loading, setLoading] = useState(false);
  const [isNavigating, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSelectLanguage = (newLang: 'en' | 'hi' | 'gu') => {
    setLanguage(newLang);
    onLanguageChange?.(newLang);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = displayName.trim();
    if (trimmed.length < 2) {
      setError(getTranslation(language, 'nameLengthMinError'));
      return;
    }
    if (trimmed.length > 50) {
      setError(getTranslation(language, 'nameLengthMaxError'));
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/research/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: trimmed,
          language,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to initialize research session');
      }

      startTransition(() => {
        router.push('/library');
      });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Existing Session Alert if active */}
      {activeSession && (
        <div className="mb-4 p-4 rounded-xl bg-blue-50/90 border border-blue-200 text-left shadow-2xs">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              <div className="truncate">
                <p className="text-xs text-blue-700 font-medium">
                  {getTranslation(language, 'activeSession')}
                </p>
                <p className="text-sm font-bold text-blue-950 truncate">
                  {activeSession.displayName}
                </p>
              </div>
            </div>
            <Link
              href="/library"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg shadow-2xs transition shrink-0"
            >
              {getTranslation(language, 'openLibrary')}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Primary Card: Research User Sign-In */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 text-left">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shrink-0 shadow-2xs">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {getTranslation(language, 'userSignIn')}
            </h2>
            <p className="text-xs text-slate-500">
              {getTranslation(language, 'enterNameSubtitle')}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Display Name Input */}
          <div>
            <label
              htmlFor="landingDisplayName"
              className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5"
            >
              {getTranslation(language, 'displayNameLabel')} <span className="text-red-500">*</span>
            </label>
            <input
              id="landingDisplayName"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={getTranslation(language, 'displayNamePlaceholder')}
              required
              maxLength={50}
              className="w-full h-11 sm:h-12 px-3.5 text-sm sm:text-base bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              {getTranslation(language, 'nameHelpText')}
            </p>
          </div>

          {/* Language Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              {getTranslation(language, 'langPreference')}
            </label>
            <div className="space-y-2">
              {/* English */}
              <button
                type="button"
                onClick={() => handleSelectLanguage('en')}
                className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl border-2 text-left transition ${
                  language === 'en'
                    ? 'border-blue-600 bg-blue-50/40 text-blue-950 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${language === 'en' ? 'bg-blue-600' : 'bg-slate-300'} shrink-0`} />
                  <div>
                    <p className="text-xs font-bold">English</p>
                    <p className="text-[11px] text-slate-500">
                      {getTranslation(language, 'full19Pubs')}
                    </p>
                  </div>
                </div>
                {language === 'en' && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
              </button>

              {/* Gujarati */}
              <button
                type="button"
                onClick={() => handleSelectLanguage('gu')}
                className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl border-2 text-left transition ${
                  language === 'gu'
                    ? 'border-blue-600 bg-blue-50/40 text-blue-950 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${language === 'gu' ? 'bg-blue-600' : 'bg-slate-300'} shrink-0`} />
                  <div>
                    <p className="text-xs font-bold">ગુજરાતી (Gujarati)</p>
                    <p className="text-[11px] text-slate-500">
                      {getTranslation(language, 'guPubsCount')}
                    </p>
                  </div>
                </div>
                {language === 'gu' && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
              </button>

              {/* Hindi - Disabled */}
              <div className="p-2 sm:p-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-400 flex items-center justify-between text-left opacity-75 cursor-not-allowed">
                <div>
                  <p className="text-[11px] font-semibold">हिन्दी (Hindi)</p>
                  <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500">
                    {getTranslation(language, 'comingSoon')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={loading || isNavigating}
            className="w-full h-11 sm:h-12 inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-900 hover:bg-blue-800 active:bg-blue-950 active:scale-[0.98] disabled:opacity-60 text-white text-sm sm:text-base font-bold rounded-xl shadow-xs hover:shadow-md transition-all duration-75 touch-manipulation cursor-pointer"
          >
            {loading || isNavigating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isNavigating ? getTranslation(language, 'openingLibrary') : getTranslation(language, 'initializingSession')}</span>
              </>
            ) : (
              <>
                <span>{getTranslation(language, 'continueAsUser')}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

