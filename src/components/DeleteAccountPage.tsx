import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Mail,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { BrandName } from './BrandName';
import type { ModalType, PageRoute } from '../data/platformData';

interface DeleteAccountPageProps {
  onBack: () => void;
  onNavigate?: (page: PageRoute) => void;
  onOpenModal?: (modal: ModalType) => void;
}

interface DeletionSection {
  id: string;
  number: string;
  title: string;
}

const JUMP_SECTIONS: DeletionSection[] = [
  { id: 'del-overview', number: '1', title: 'Developer & Auth Overview' },
  { id: 'del-data', number: '2', title: 'Data Stored vs. Local-Only' },
  { id: 'del-how', number: '3', title: 'How to Request Deletion' },
  { id: 'del-scope', number: '4', title: 'Deletion Scope & Retention' },
  { id: 'del-template', number: '5', title: 'Request Form & Template' },
  { id: 'del-contact', number: '6', title: 'Contacts' },
];

const COMPLIANCE_EMAIL = 'kajaj8837@gmail.com';
const EMAIL_SUBJECT = 'Delete Omni AGI Account';

export function DeleteAccountPage({ onBack, onNavigate }: DeleteAccountPageProps) {
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [optionalNote, setOptionalNote] = useState('');
  const [copied, setCopied] = useState(false);

  const emailBody = useMemo(() => {
    const emailLine = registeredEmail.trim() || '[Enter your registered Gmail address]';
    const lines = [
      'Hello Ajaz Khan / Omni AGI Legal & Compliance Team,',
      '',
      'I would like to permanently delete my Omni AGI account and associated personal data.',
      '',
      `Registered Gmail Address: ${emailLine}`,
      'Sign-In Method: Google OAuth ("Continue with Google")',
      'Request: Delete profile details, saved trial/session records, and app-linked history from the Admin server.',
    ];
    if (optionalNote.trim()) {
      lines.push('', `Additional Note: ${optionalNote.trim()}`);
    }
    lines.push(
      '',
      'I understand that mandatory Google Play billing, tax, fraud-prevention, and audit records may be retained where required by law, and that encrypted local-only YouTube OAuth credentials on my device can be removed by clearing app data or uninstalling the app.',
      '',
      'Thank you.',
    );
    return lines.join('\n');
  }, [registeredEmail, optionalNote]);

  const mailtoHref = useMemo(() => {
    return `mailto:${COMPLIANCE_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(emailBody)}`;
  }, [emailBody]);

  const handleCopy = async () => {
    const fullText = `To: ${COMPLIANCE_EMAIL}\nSubject: ${EMAIL_SUBJECT}\n\n${emailBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary-pill h-10 px-5 text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        {onNavigate && (
          <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="transition-colors hover:text-[#3B82F6] cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#3F3F46]">·</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="transition-colors hover:text-[#3B82F6] cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        )}
      </div>

      {/* Header */}
      <header className="mt-10 border-b border-[#1F1F1F] pb-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#71717A]">
          <span>Effective Date: December 23, 2026</span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: December 23, 2026</span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Delete Your <BrandName /> Account
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          This page explains how to permanently delete your <BrandName /> account and associated server data, what is stored strictly on your device, and which limited records may be retained under applicable law.
        </p>

        {/* Jump Links */}
        <nav aria-label="Account deletion page contents" className="mt-7 flex flex-wrap gap-2">
          {JUMP_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-[#272727] bg-[#09090B] px-3.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#3B82F6] hover:text-white"
            >
              {s.number}. {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-10 space-y-5">
        {/* Section 1: Brand, Developer & Authentication */}
        <section
          id="del-overview"
          className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#3B82F6]" strokeWidth={1.8} />
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
              1. Developer &amp; Authentication Overview
            </h2>
          </div>

          <ul className="mt-4 space-y-3 border-t border-[#1F1F1F] pt-4 text-sm leading-relaxed text-[#D4D4D8]">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
              <span>
                <strong className="font-semibold text-white">Brand &amp; Developer:</strong> Omni AGI is developed and operated by <strong className="font-semibold text-white">Ajaz Khan</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
              <span>
                <strong className="font-semibold text-white">Account Creation &amp; Sign-In:</strong> Users authenticate exclusively through <strong className="font-semibold text-white">Google OAuth (&ldquo;Continue with Google&rdquo;)</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
              <span>
                <strong className="font-semibold text-white">No Usernames or Passwords:</strong> Omni AGI does <strong className="font-semibold text-white">NOT</strong> collect, create, or store user usernames or passwords.
              </span>
            </li>
          </ul>
        </section>

        {/* Section 2: Admin Server Data vs Local-Only Encrypted Data */}
        <section
          id="del-data"
          className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            2. Admin Server Data vs. Local-Only Encrypted Data
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Before submitting a deletion request, review the clear distinction between data held on the Omni AGI Admin server and credentials stored strictly on your own device:
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#272727] bg-black p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Trash2 className="h-4 w-4 text-[#38BDF8]" />
                <span>Admin Server Data</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>Full name from your Google profile</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>Email address (registered Gmail account)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>Mobile number entered for profile security/verification (collected without OTP)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>Current Plan, Free Trial, and Google Play Billing subscription status</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#272727] bg-black p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Smartphone className="h-4 w-4 text-[#3B82F6]" />
                <span>Local-Only Encrypted Data</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                  <span>YouTube OAuth Client ID and Client Secret are stored encrypted on your device only.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                  <span>These credentials are <strong className="font-semibold text-white">NEVER</strong> uploaded to or saved on the Admin server.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                  <span>Clearing app storage or uninstalling Omni AGI immediately removes all local-only credentials from your device.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: How to Request Deletion */}
        <section
          id="del-how"
          className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            3. How to Request Account &amp; Data Deletion
          </h2>
          <ol className="mt-4 space-y-3 border-t border-[#1F1F1F] pt-4 text-sm leading-relaxed text-[#D4D4D8]">
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#38BDF8] mt-0.5">01</span>
              <span>
                Send an email from your <strong className="font-semibold text-white">registered Gmail address</strong> to{' '}
                <a
                  href={`mailto:${COMPLIANCE_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}
                  className="font-medium text-[#38BDF8] underline underline-offset-4 hover:text-white"
                >
                  {COMPLIANCE_EMAIL}
                </a>
                .
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#38BDF8] mt-0.5">02</span>
              <span>
                Use the exact subject line:{' '}
                <span className="rounded-md border border-[#272727] bg-black px-2 py-0.5 font-mono text-xs text-white">
                  {EMAIL_SUBJECT}
                </span>
                .
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#38BDF8] mt-0.5">03</span>
              <span>
                <strong className="font-semibold text-white">In-App Option:</strong> Where available inside your app version, you may also initiate account removal directly from the in-app profile/account settings screen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#38BDF8] mt-0.5">04</span>
              <span>
                <strong className="font-semibold text-white">Optional Subscription &amp; Local Cleanup:</strong> Cancel any active Google Play subscription via Google Play &rarr; Payments &amp; subscriptions, and clear app data or uninstall the app to remove local encrypted YouTube OAuth keys.
              </span>
            </li>
          </ol>
        </section>

        {/* Section 4: Deletion Scope & Retention */}
        <section
          id="del-scope"
          className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            4. Deletion Scope, Timeline &amp; Legal Retention
          </h2>
          <ul className="mt-4 space-y-3 border-t border-[#1F1F1F] pt-4 text-sm leading-relaxed text-[#D4D4D8]">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
              <span>
                <strong className="font-semibold text-white">Deleted Within 7 Business Days:</strong> Following verification of your request from your registered Gmail address, your profile details (name, email, mobile number), saved free-trial/session records, and app-linked history are permanently deleted from the Admin server within <strong className="font-semibold text-white">7 business days</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
              <span>
                <strong className="font-semibold text-white">Retained as Required by Law:</strong> Mandatory Google Play billing receipts, tax documentation, fraud-prevention records, and security audit logs may be retained for the minimum period required under applicable financial, tax, and legal regulations.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>
                <strong className="font-semibold text-white">Irreversibility:</strong> Once completed, account deletion cannot be undone. Signing in again later with Google OAuth creates a new account with no prior history.
              </span>
            </li>
          </ul>
        </section>

        {/* Section 5: Interactive Request Form & Copyable Email Template */}
        <section
          id="del-template"
          className="scroll-mt-28 rounded-2xl border border-[#2563EB]/40 bg-[#09090B] p-6 shadow-[0_0_40px_rgba(37,99,235,0.12)] sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            5. Deletion Request Form &amp; Copyable Email Template
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
            Fill in your registered Gmail address below to pre-populate the request email, then launch your mail app directly or copy the ready-to-send template.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="del-email" className="block text-xs font-medium text-[#A1A1AA]">
                Registered Gmail Address
              </label>
              <input
                id="del-email"
                type="email"
                value={registeredEmail}
                onChange={(e) => setRegisteredEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="mt-1.5 h-12 w-full rounded-full border border-[#3F3F46] bg-black px-5 text-sm text-white placeholder-[#71717A] transition-colors focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="del-note" className="block text-xs font-medium text-[#A1A1AA]">
                Optional Note (e.g. reason or device)
              </label>
              <input
                id="del-note"
                type="text"
                value={optionalNote}
                onChange={(e) => setOptionalNote(e.target.value)}
                placeholder="Optional additional details"
                className="mt-1.5 h-12 w-full rounded-full border border-[#3F3F46] bg-black px-5 text-sm text-white placeholder-[#71717A] transition-colors focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#272727] bg-black p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1F1F] pb-3 font-mono text-xs text-[#A1A1AA]">
              <span>
                To: <span className="text-white">{COMPLIANCE_EMAIL}</span>
              </span>
              <span>
                Subject: <span className="text-white">{EMAIL_SUBJECT}</span>
              </span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#D4D4D8]">
              {emailBody}
            </pre>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={mailtoHref}
              className="btn-primary-pill h-12 w-full px-7 text-sm sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              <span>Email Deletion Request</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-secondary-pill h-12 w-full border-[#3B82F6]/50 px-7 text-sm hover:border-[#3B82F6] sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#22C55E]" />
                  <span>Template Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#38BDF8]" />
                  <span>Copy Email Template</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Section 6: Contacts */}
        <section
          id="del-contact"
          className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            6. Legal &amp; Support Contacts
          </h2>
          <div className="mt-4 border-t border-[#1F1F1F] pt-5">
            <div className="rounded-xl border border-[#272727] bg-black p-5">
              <p className="text-xs font-medium text-[#71717A]">
                Legal, Compliance, Account Deletion &amp; General Support
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">Ajaz Khan (Operator)</p>
              <a
                href={`mailto:${COMPLIANCE_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}
                className="mt-2 inline-flex items-center gap-2 text-sm text-[#38BDF8] hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{COMPLIANCE_EMAIL}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
