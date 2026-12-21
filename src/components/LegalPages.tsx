import { useState } from 'react';
import { ArrowLeft, ChevronDown, Mail } from 'lucide-react';
import { BrandName } from './BrandName';
import { FAQ_ITEMS, type ModalType, type PageRoute } from '../data/platformData';

interface LegalPageProps {
  onBack: () => void;
  onNavigate?: (page: PageRoute) => void;
  onOpenModal?: (modal: ModalType) => void;
}

interface PolicySection {
  id: string;
  number: string;
  title: string;
  intro?: string;
  bullets: string[];
}

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'privacy-1',
    number: '1',
    title: 'Information Collected',
    intro: 'Omni AGI collects only the information necessary to provide, secure, and improve your autonomous workspace:',
    bullets: [
      'Account Details: Name, email address, workspace identifier, profile preferences, and authentication records created during onboarding.',
      'Prompts, Tasks & Workspace Inputs: Instructions, briefs, search queries, notes, and files you submit so AI agents and workflow modules can execute your requests.',
      'Usage Telemetry: Operational diagnostics including feature usage timestamps, request statuses, device/browser metadata, and error logs used strictly to maintain platform stability.',
      'Optional OAuth Tokens: When you voluntarily authorize integrations (such as YouTube channel management), we receive scoped access tokens issued through official OAuth consent flows. We never ask for or store your third-party account passwords.',
    ],
  },
  {
    id: 'privacy-2',
    number: '2',
    title: 'How AI Agents & Models Process Data',
    intro: 'Omni AGI coordinates specialized agents around the tasks you explicitly request:',
    bullets: [
      'Task Decomposition: Your submitted brief is structured by the orchestrating AI CEO and delegated only with the context needed to specialist modules (Research, Analysis, Document, and Quality Review).',
      'Scoped Processing: Prompts and outputs are processed to generate your requested deliverables—such as PDFs, reports, metadata suggestions, or market summaries.',
      'Human Review Control: Agents draft and organize work for your review. No external email, social post, or video publication is executed without your configured authorization.',
    ],
  },
  {
    id: 'privacy-3',
    number: '3',
    title: 'Market Data & Automation Integrations',
    intro: 'External connections operate transparently and strictly on a permission-based model:',
    bullets: [
      'Stock Signal & Market Feeds: Market price, candlestick, and indicator queries are routed to configured data providers without attaching your private prompts or personal contact details.',
      'YouTube Automation: Channel features rely solely on official Google OAuth authorization with granular scopes. You may inspect or revoke Omni AGI permissions at any time via your Google Account settings.',
      'Business Radar & LinkedIn Tools: Discovery queries return publicly available business information where accessible, and social workflow actions transmit only content you explicitly approve.',
    ],
  },
  {
    id: 'privacy-4',
    number: '4',
    title: 'Security & Encryption',
    intro: 'We protect workspace data using layered technical and organizational safeguards:',
    bullets: [
      'Encryption in Transit: All communications between your browser or app and Omni AGI services use modern TLS encryption.',
      'Encryption at Rest: Account records, saved workspace reports, and stored integration tokens are encrypted at rest and logically isolated by account.',
      'Least-Privilege Access: Internal administrative access is strictly limited to authorized personnel responsible for security monitoring, maintenance, and incident response.',
    ],
  },
  {
    id: 'privacy-5',
    number: '5',
    title: 'Cookies & Local Storage',
    intro: 'Omni AGI minimizes browser tracking and focuses on essential functionality:',
    bullets: [
      'Essential Session Storage: Maintains sign-in state, interface preferences, route navigation, and form protection.',
      'No Personal Data Sales: Omni AGI does not sell personal information, rent contact lists, or embed third-party behavioral ad trackers.',
    ],
  },
  {
    id: 'privacy-6',
    number: '6',
    title: 'Data Retention & Deletion Requests',
    intro: 'We keep data only for as long as needed to deliver the services you choose to use:',
    bullets: [
      'Active Workspace Retention: Your account profile, generated briefs, and integration settings remain stored while your account is active.',
      'Telemetry & Log Expiry: Diagnostic and execution logs are retained for limited operational periods before automated rotation and deletion.',
      'Deletion Requests: You may request permanent deletion of your account or specific workspace items at any time by emailing Omni.agi0@gmail.com. Upon verification, active records are queued for removal except where retention is required by law.',
    ],
  },
  {
    id: 'privacy-7',
    number: '7',
    title: 'User Rights',
    intro: 'Depending on applicable privacy laws in your jurisdiction, you hold the following rights:',
    bullets: [
      'Right of Access & Export: Request a copy of personal records and deliverables stored under your account.',
      'Right to Correction: Request updates to inaccurate or incomplete account information.',
      'Right to Deletion: Request erasure of personal data and workspace history.',
      'Right to Withdraw Consent & Opt Out: Revoke optional OAuth permissions or unsubscribe from newsletter updates at any time.',
    ],
  },
  {
    id: 'privacy-8',
    number: '8',
    title: 'Policy Updates',
    intro: 'We review and update this Privacy Policy periodically as Omni AGI evolves:',
    bullets: [
      'Revised Dates: Updated versions will always display the revised Effective and Last Updated dates at the top of this page.',
      'Notice of Material Changes: Significant changes affecting data collection or processing will be communicated clearly inside the workspace or via registered email.',
    ],
  },
  {
    id: 'privacy-9',
    number: '9',
    title: 'Contact',
    intro: 'For privacy inquiries, data export requests, OAuth questions, or account deletion requests, contact Omni AGI directly:',
    bullets: [
      'Official Privacy Email: Omni.agi0@gmail.com',
      'Verification Note: Please send requests from your registered email address and specify the action you are requesting so our team can assist efficiently.',
    ],
  },
];

const TERMS_SECTIONS: PolicySection[] = [
  {
    id: 'terms-1',
    number: '1',
    title: 'Acceptance of Terms',
    bullets: [
      'By accessing or using Omni AGI—including our website, mobile/web workspace, AI Agents, Stock Signal, Business Radar, and automation tools (the "Service")—you agree to be bound by these Terms of Service.',
      'If you do not agree to all terms listed here, do not access or use the Service.',
    ],
  },
  {
    id: 'terms-2',
    number: '2',
    title: 'Account & Access',
    bullets: [
      'Eligibility & Accuracy: You must provide accurate contact information when requesting access or registering an account and keep those details up to date.',
      'Credential Security: You are responsible for safeguarding your login credentials, API configurations, and connected OAuth authorizations.',
      'Account Activity: Any task, automation, upload, or API request initiated through your authenticated session is your responsibility. Notify Omni.agi0@gmail.com promptly if you suspect unauthorized access.',
    ],
  },
  {
    id: 'terms-3',
    number: '3',
    title: 'Autonomous AI Agents & Workflows',
    bullets: [
      'Human Oversight: Autonomous agents research, analyze, draft documents, and prepare workflows based on your instructions. Because AI-generated outputs may contain errors or omissions, you must review outputs before relying on them for critical decisions or external publication.',
      'Execution Boundaries: Automated actions involving external accounts (such as publishing content or sending communications) operate only within the workflows and permissions you explicitly configure.',
    ],
  },
  {
    id: 'terms-4',
    number: '4',
    title: 'Stock Signal & Market Intelligence Disclaimer',
    bullets: [
      'Informational & Analytical Only: Stock Signal charts, BTC/USDT candlestick visualizations, technical indicators, trend labels, entry levels, stop-loss references, and take-profit zones are provided exclusively for informational and analytical purposes.',
      'Not Financial or Investment Advice: Nothing within Omni AGI constitutes financial, investment, trading, tax, or legal advice, nor a recommendation to buy, sell, or hold any cryptocurrency, stock, or other asset.',
      'Risk & Preview Data Notice: Sample data shown on the homepage is strictly illustrative and does not represent live trading feeds. Digital asset and equity markets carry substantial risk of financial loss; conduct independent research and consult a licensed professional before trading.',
    ],
  },
  {
    id: 'terms-5',
    number: '5',
    title: 'YouTube Automation & OAuth Permissions',
    bullets: [
      'Official Authorization Required: YouTube Automation features connect exclusively via official Google OAuth and permission-based API scopes. Omni AGI does not access or claim a connected channel without explicit user consent.',
      'Platform Compliance: You remain solely responsible for ensuring your videos, titles, descriptions, tags, thumbnails, and upload schedules comply with applicable copyright laws and YouTube platform policies.',
      'Revoking Access: You may disconnect your channel and revoke OAuth permissions at any time from your account settings.',
    ],
  },
  {
    id: 'terms-6',
    number: '6',
    title: 'Business Radar & Third-Party Data',
    bullets: [
      'Public & Sample Directory Data: Business Radar surfaces discovery insights derived from configured sources and publicly available business records where permitted. Illustrative sample entries displayed on the landing page are for preview only.',
      'Verification Duty: Omni AGI does not warrant the completeness, timeliness, or commercial accuracy of third-party business data. Independently verify company details and contact records before outreach or business commitments.',
    ],
  },
  {
    id: 'terms-7',
    number: '7',
    title: 'Subscriptions, Billing & App Store Rules',
    bullets: [
      'Paid Plans: Where Omni AGI offers optional paid subscription tiers or usage plans, applicable pricing, billing cycles, and renewal terms will be clearly displayed prior to purchase.',
      'Taxes & Renewals: Unless canceled before the end of a billing cycle, recurring subscriptions renew automatically as disclosed at checkout, subject to applicable taxes.',
      'App Store Purchases: If you subscribe via a mobile app store platform, payment processing, refunds, and subscription cancellations are governed by that store’s billing rules in addition to these Terms.',
    ],
  },
  {
    id: 'terms-8',
    number: '8',
    title: 'Acceptable Use & Prohibited Actions',
    bullets: [
      'Lawful Use Only: You agree to use Omni AGI strictly for lawful personal, research, or commercial activities.',
      'Prohibited Conduct: You may not use the Service to distribute spam or malware, scrape protected systems without authorization, impersonate others, infringe intellectual property, circumvent rate limits or security controls, or automate abusive, deceptive, or illegal activities.',
    ],
  },
  {
    id: 'terms-9',
    number: '9',
    title: 'Intellectual Property',
    bullets: [
      'Omni AGI Property: The Omni AGI name, brand identity, software architecture, visual design, interface code, and documentation are owned exclusively by Omni AGI and protected under applicable intellectual property laws.',
      'Limited License: Subject to these Terms, Omni AGI grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Service for its intended purpose.',
      'Your Outputs: Subject to underlying third-party rights, you retain rights to your original prompts and the reports, drafts, or deliverables you generate inside your workspace.',
    ],
  },
  {
    id: 'terms-10',
    number: '10',
    title: 'Limitation of Liability',
    bullets: [
      'As-Is Provision: The Service is provided "as is" and "as available" without express or implied warranties of uninterrupted uptime, error-free results, or profitability.',
      'Damages Exclusion: To the fullest extent permitted by applicable law, Omni AGI shall not be liable for any indirect, incidental, consequential, special, or punitive damages—including trading or investment losses, lost profits, business interruption, or data loss—arising from your use of the Service, AI outputs, or third-party integrations.',
    ],
  },
  {
    id: 'terms-11',
    number: '11',
    title: 'Suspension & Termination',
    bullets: [
      'User Termination: You may discontinue use of Omni AGI and request account deletion at any time.',
      'Platform Enforcement: Omni AGI may suspend or terminate access if we reasonably determine that you have violated these Terms, abused automation quotas, or created a security, legal, or operational risk.',
      'Effect of Termination: Upon termination, your right to access the Service ceases immediately, though provisions covering disclaimers, intellectual property, liability limits, and governing law continue to apply.',
    ],
  },
  {
    id: 'terms-12',
    number: '12',
    title: 'Governing Law',
    bullets: [
      'These Terms of Service shall be governed by and interpreted in accordance with applicable laws without regard to conflict-of-law principles.',
      'Good-Faith Resolution: Before initiating formal proceedings, you agree to contact Omni AGI directly so both parties can attempt to resolve any dispute in good faith.',
    ],
  },
  {
    id: 'terms-13',
    number: '13',
    title: 'Contact',
    bullets: [
      'Official Legal & Support Email: Omni.agi0@gmail.com',
      'For questions regarding these Terms of Service, acceptable use, billing policies, or account requests, please write to us using the email above.',
    ],
  },
];

export function PrivacyPolicyPage({ onBack, onOpenModal }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
      <button
        type="button"
        onClick={onBack}
        className="btn-secondary-pill h-10 px-5 text-xs"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      <header className="mt-10 border-b border-[#1F1F1F] pb-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#71717A]">
          <span>Effective Date: December 20, 2026</span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: December 20, 2026</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          This Privacy Policy is written exclusively for <BrandName />. It explains what information we collect, how our autonomous AI agents process data, how integrations stay permission-based, and how you control your records.
        </p>

        {/* Quick Contents Jump List */}
        <nav aria-label="Privacy policy contents" className="mt-7 flex flex-wrap gap-2">
          {PRIVACY_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-[#272727] bg-[#09090B] px-3.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
            >
              {s.number}. {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-10 space-y-5">
        {PRIVACY_SECTIONS.map((section) => (
          <section
            id={section.id}
            key={section.id}
            className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
              {section.number}. {section.title}
            </h2>
            {section.intro && (
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {section.intro}
              </p>
            )}
            <ul className="mt-4 space-y-3 border-t border-[#1F1F1F] pt-4 text-sm leading-relaxed text-[#D4D4D8]">
              {section.bullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#272727] bg-[#09090B] p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <p className="font-display text-base font-semibold text-white">Privacy Team Contact</p>
          <a
            href="mailto:Omni.agi0@gmail.com"
            className="mt-1 inline-flex items-center gap-2 text-sm text-[#D4D4D8] hover:text-white"
          >
            <Mail className="h-4 w-4" />
            <span>Omni.agi0@gmail.com</span>
          </a>
        </div>
        {onOpenModal && (
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="btn-primary-pill h-11 px-6 text-sm shrink-0"
          >
            Send Privacy Inquiry
          </button>
        )}
      </div>
    </article>
  );
}

export function TermsOfServicePage({ onBack, onOpenModal }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
      <button
        type="button"
        onClick={onBack}
        className="btn-secondary-pill h-10 px-5 text-xs"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      <header className="mt-10 border-b border-[#1F1F1F] pb-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#71717A]">
          <span>Effective Date: December 20, 2026</span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: December 20, 2026</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          These Terms of Service govern your access to and use of <BrandName />—covering autonomous AI agents, Stock Signal market intelligence, YouTube Automation, Business Radar, billing, acceptable use, and liability terms.
        </p>

        {/* Quick Contents Jump List */}
        <nav aria-label="Terms of service contents" className="mt-7 flex flex-wrap gap-2">
          {TERMS_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-[#272727] bg-[#09090B] px-3.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
            >
              {s.number}. {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-10 space-y-5">
        {TERMS_SECTIONS.map((section) => (
          <section
            id={section.id}
            key={section.id}
            className="scroll-mt-28 rounded-2xl border border-[#1F1F1F] bg-[#09090B] p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
              {section.number}. {section.title}
            </h2>
            <ul className="mt-4 space-y-3 border-t border-[#1F1F1F] pt-4 text-sm leading-relaxed text-[#D4D4D8]">
              {section.bullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#272727] bg-[#09090B] p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <p className="font-display text-base font-semibold text-white">Legal & Support Contact</p>
          <a
            href="mailto:Omni.agi0@gmail.com"
            className="mt-1 inline-flex items-center gap-2 text-sm text-[#D4D4D8] hover:text-white"
          >
            <Mail className="h-4 w-4" />
            <span>Omni.agi0@gmail.com</span>
          </a>
        </div>
        {onOpenModal && (
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="btn-primary-pill h-11 px-6 text-sm shrink-0"
          >
            Contact Support
          </button>
        )}
      </div>
    </article>
  );
}

export function AboutPage({ onBack, onOpenModal }: LegalPageProps) {
  const pillars = [
    {
      title: 'Unified Architecture',
      description: 'Instead of managing fragmented tools for research, trading structure, business discovery, and publishing, Omni AGI connects them inside one calm, consistent workspace.',
    },
    {
      title: 'Human Review First',
      description: 'Autonomous agents prepare research, drafts, reports, and schedules while keeping approval gates in your hands before anything is published or sent externally.',
    },
    {
      title: 'Transparent Data',
      description: 'Preview datasets are always clearly marked as sample data. Real-time market intelligence and channel connections activate only after explicit configuration and OAuth authorization.',
    },
  ];

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
      <button
        type="button"
        onClick={onBack}
        className="btn-secondary-pill h-10 px-5 text-xs"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      <header className="mt-10 border-b border-[#1F1F1F] pb-8">
        <p className="font-mono text-xs text-[#71717A]">About</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          About <BrandName />
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          One intelligent workspace engineered to automate execution, surface market momentum, discover global businesses, and manage digital content operations with clarity.
        </p>
      </header>

      <div className="mt-10 space-y-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
        <p>
          Modern teams lose hours shifting context between isolated chat apps, spreadsheets, charting screens, research tabs, and publishing dashboards. <BrandName /> replaces that fragmentation with a focused autonomous workspace where specialized agents collaborate around a single brief.
        </p>
        <p>
          Whether you are analyzing Bitcoin market structure with Stock Signal, dispatching multi-agent research briefs, exploring companies through Business Radar, or coordinating YouTube publishing workflows, every interaction follows strict security, transparency, and design discipline.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="mono-card rounded-2xl p-6">
            <h2 className="font-display text-base font-semibold text-white">{p.title}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{p.description}</p>
          </div>
        ))}
      </div>

      {onOpenModal && (
        <div className="mt-12">
          <button
            type="button"
            onClick={() => onOpenModal('get-app')}
            className="btn-primary-pill h-12 px-8 text-sm"
          >
            Get App
          </button>
        </div>
      )}
    </article>
  );
}

export function FaqPage({ onBack, onOpenModal }: LegalPageProps) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
      <button
        type="button"
        onClick={onBack}
        className="btn-secondary-pill h-10 px-5 text-xs"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      <header className="mt-10 border-b border-[#1F1F1F] pb-8">
        <p className="font-mono text-xs text-[#71717A]">Support</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Answers about <BrandName />, multi-agent capabilities, sample market data, and OAuth security.
        </p>
      </header>

      <div className="mt-8 divide-y divide-[#1F1F1F] rounded-2xl border border-[#1F1F1F] bg-[#0A0A0A] px-6">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-medium text-white hover:text-[#D4D4D8] cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {onOpenModal && (
        <div className="mono-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-semibold text-white">Still have questions?</p>
            <p className="mt-1 text-sm text-[#A1A1AA]">Email us at Omni.agi0@gmail.com or send a note.</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="btn-primary-pill h-11 px-6 text-sm shrink-0"
          >
            Contact Us
          </button>
        </div>
      )}
    </article>
  );
}
