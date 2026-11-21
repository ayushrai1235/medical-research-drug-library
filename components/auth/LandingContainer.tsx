'use client';

import React, { useState } from 'react';
import { FileCheck } from 'lucide-react';
import { Header } from '@/components/library/Header';
import { ResearchSignInForm } from '@/components/auth/ResearchSignInForm';
import { getTranslation } from '@/lib/i18n/translations';

interface LandingContainerProps {
  researchSession?: {
    id: string;
    displayName: string;
    preferredLanguage: string;
  } | null;
  adminUser?: {
    id: string;
    email?: string | null;
    displayName: string;
  } | null;
}

export function LandingContainer({ researchSession, adminUser }: LandingContainerProps) {
  const initialLang = researchSession?.preferredLanguage || 'en';
  const [lang, setLang] = useState<'en' | 'hi' | 'gu'>((initialLang as any) || 'en');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        researchSession={researchSession}
        adminUser={adminUser}
        langOverride={lang}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 sm:py-14 flex flex-col items-center justify-center text-center">
        {/* Verification Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold uppercase tracking-wider mb-4 sm:mb-6">
          <FileCheck className="w-4 h-4 text-blue-600" />
          {getTranslation(lang, 'officialRepo')}
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight max-w-3xl leading-tight">
          {getTranslation(lang, 'knowYourMeds')}
        </h1>

        {/* Primary Research Sign-In Section */}
        <div className="mt-8 sm:mt-10 w-full flex justify-center">
          <ResearchSignInForm
            activeSession={researchSession}
            onLanguageChange={(newLang) => setLang(newLang)}
          />
        </div>
      </main>
    </div>
  );
}
