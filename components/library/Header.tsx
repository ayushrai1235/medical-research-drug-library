'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText,
  LogOut,
  User,
  Shield,
  Layers,
  BookOpen,
  Menu,
  X,
  FileSpreadsheet,
} from 'lucide-react';
import { getTranslation } from '@/lib/i18n/translations';

interface HeaderProps {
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
  langOverride?: string;
}

export function Header({ researchSession, adminUser, langOverride }: HeaderProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lang = langOverride || researchSession?.preferredLanguage || 'en';

  const handleEndResearchSession = async () => {
    try {
      await fetch('/api/research/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdminLogout = async () => {
    try {
      const { createBrowserSupabaseClient } = await import('@/lib/supabase/client');
      const supabase = createBrowserSupabaseClient();
      await supabase.auth.signOut();
      router.push('/admin-login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="p-2 rounded-lg md:hidden text-slate-600 hover:text-slate-900 active:bg-slate-200 active:scale-90 transition-all duration-75 mr-1 touch-manipulation cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 text-blue-900 font-bold text-sm sm:text-base hover:opacity-90 active:scale-[0.98] transition-all duration-75 touch-manipulation">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </div>
            <span className="leading-tight font-bold text-sm sm:text-base tracking-tight text-blue-900">
              {getTranslation(lang, 'brandTitle')}
            </span>
          </Link>

          {/* Quick Nav for Library & Admin (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 ml-6 text-xs font-medium text-slate-600">
            <Link
              href="/library"
              className="px-3 py-1.5 rounded hover:bg-slate-100 active:bg-slate-200 active:scale-95 text-slate-700 hover:text-slate-900 transition-all duration-75 flex items-center gap-1.5 touch-manipulation"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              {getTranslation(lang, 'documentLibrary')}
            </Link>

            {adminUser && (
              <>
                <Link
                  href="/admin/dashboard"
                  className="px-3 py-1.5 rounded hover:bg-slate-100 active:bg-slate-200 active:scale-95 text-slate-700 hover:text-slate-900 transition-all duration-75 flex items-center gap-1.5 touch-manipulation"
                >
                  <Shield className="w-3.5 h-3.5 text-blue-600" />
                  {getTranslation(lang, 'adminDashboard')}
                </Link>
                <Link
                  href="/admin/activity"
                  className="px-3 py-1.5 rounded hover:bg-slate-100 active:bg-slate-200 active:scale-95 text-slate-700 hover:text-slate-900 transition-all duration-75 flex items-center gap-1.5 touch-manipulation"
                >
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  {getTranslation(lang, 'activityExplorer')}
                </Link>
                <Link
                  href="/admin/exports"
                  className="px-3 py-1.5 rounded hover:bg-slate-100 active:bg-slate-200 active:scale-95 text-slate-700 hover:text-slate-900 transition-all duration-75 flex items-center gap-1.5 touch-manipulation"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-teal-600" />
                  {getTranslation(lang, 'excelExports')}
                </Link>
              </>
            )}
          </nav>
        </div>

        {/* User Status and Logout */}
        <div className="flex items-center gap-2 sm:gap-4">
          {adminUser ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-900 flex items-center justify-end gap-1">
                  <Shield className="w-3 h-3 text-blue-600" />
                  {adminUser.displayName || getTranslation(lang, 'administrator')}
                </span>
                <span className="text-[10px] text-slate-500">
                  {adminUser.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{getTranslation(lang, 'signOut')}</span>
              </button>
            </div>
          ) : researchSession ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-900 flex items-center justify-end gap-1 truncate max-w-[120px] sm:max-w-none">
                  <User className="w-3 h-3 text-teal-600 shrink-0" />
                  <span className="truncate">{researchSession.displayName}</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
                  {lang === 'gu' ? 'ગુજરાતી • સત્ર સક્રિય' : 'English • Session Active'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleEndResearchSession}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 active:bg-red-200 active:scale-95 border border-red-200 rounded-lg transition-all duration-75 touch-manipulation cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-red-600" />
                <span className="hidden sm:inline">{getTranslation(lang, 'endSession')}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                href="/research-entry"
                className="px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 active:scale-95 rounded-lg transition-all duration-75 whitespace-nowrap touch-manipulation cursor-pointer"
              >
                {getTranslation(lang, 'researcher')}
              </Link>
              <Link
                href="/admin-login"
                className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 active:scale-95 rounded-lg transition-all duration-75 whitespace-nowrap touch-manipulation cursor-pointer"
              >
                {getTranslation(lang, 'admin')}
              </Link>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-100">
          <Link
            href="/library"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] text-slate-800 transition-all duration-75 touch-manipulation"
          >
            <BookOpen className="w-4 h-4 text-blue-600" />
            {getTranslation(lang, 'documentLibrary')}
          </Link>

          {adminUser && (
            <>
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] text-slate-800 transition-all duration-75 touch-manipulation"
              >
                <Shield className="w-4 h-4 text-blue-600" />
                {getTranslation(lang, 'adminDashboard')}
              </Link>
              <Link
                href="/admin/activity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] text-slate-800 transition-all duration-75 touch-manipulation"
              >
                <Layers className="w-4 h-4 text-blue-600" />
                {getTranslation(lang, 'activityExplorer')}
              </Link>
              <Link
                href="/admin/exports"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] text-slate-800 transition-all duration-75 touch-manipulation"
              >
                <FileSpreadsheet className="w-4 h-4 text-teal-600" />
                {getTranslation(lang, 'excelExports')}
              </Link>
            </>
          )}

          {!researchSession && !adminUser && (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href="/research-entry"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-blue-50 text-blue-700 active:bg-blue-100 active:scale-[0.98] font-semibold text-center transition-all duration-75 touch-manipulation"
              >
                {getTranslation(lang, 'continueAsUser')}
              </Link>
              <Link  
                href="/admin-login"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-100 text-slate-700 active:bg-slate-200 active:scale-[0.98] font-semibold text-center transition-all duration-75 touch-manipulation"
              >
                {getTranslation(lang, 'adminLogin')}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
