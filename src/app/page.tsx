import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BrandLockup } from "@/components/brand-lockup";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  BellRing,
  CalendarDays,
  QrCode,
  Smartphone,
  Sparkles,
  Workflow,
  Boxes,
  CarFront,
  ClipboardCheck,
  FileCheck2,
  Menu,
  RadioTower,
  ShieldCheck,
  Siren,
  UsersRound,
  Wrench,
} from "lucide-react";

const signInUrl = "https://tracepoint-amber.vercel.app/login?next=%2F";
const demoUrl = "mailto:contact@tracepointhq.com?subject=TracePoint%20Demo%20Request";
const appStoreUrl = "https://apps.apple.com/us/app/tracepoint-public-safety/id6822857673";
const googlePlayUrl = "https://play.google.com/store/apps/details?id=com.jphares65.tracepointmobile";

export const metadata: Metadata = {
  title: { absolute: "TracePoint | Operational Management. Verified Readiness." },
  description: "The unified operational management platform for law enforcement.",
  alternates: { canonical: "https://tracepointhq.com/" },
  openGraph: {
    title: "TracePoint | Operational Management. Verified Readiness.",
    description: "The unified operational management platform for law enforcement.",
    siteName: "TracePoint",
    type: "website",
    url: "https://tracepointhq.com/",
    images: ["/brand/TracePoint_Logo_Final_Larger_Descriptor.png"],
  },
};

const modules = [
  {
    icon: UsersRound,
    number: "01",
    title: "Personnel, training & certifications",
    body: "Track officer training, certifications, firearms qualifications, expiration dates and outstanding requirements.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Armory & range management",
    body: "Manage duty and off-duty firearms, ammunition, firearm inspections, range days, digital range packets and qualification records.",
  },
  {
    icon: Boxes,
    number: "03",
    title: "Equipment management",
    body: "Track department-issued equipment, officer assignments, inspections, inventory and serviceability.",
  },
  {
    icon: CarFront,
    number: "04",
    title: "Fleet management",
    body: "Manage patrol vehicles, inspections, maintenance, work orders, records and vehicle equipment.",
  },
  {
    icon: ClipboardCheck,
    number: "05",
    title: "Daily operations",
    body: "Track approvals, deadlines, outstanding tasks and notifications in one place.",
  },
  {
    icon: FileCheck2,
    number: "06",
    title: "Operational accountability",
    body: "Give supervisors and command staff a clear view of operational status, responsible personnel and records that need attention.",
  },
];

const differentiators = [
  { icon: Smartphone, title: "Web and mobile access", body: "Access supported records and complete operational tasks from the station, a patrol vehicle or the field." },
  { icon: QrCode, title: "QR code scanning", body: "Scan supported equipment and vehicle identifiers to pull up the right records and workflows without searching through lists." },
  { icon: BellRing, title: "Automated notifications", body: "Keep upcoming deadlines, expiring requirements and outstanding tasks in view through automated reminders and notifications." },
  { icon: Workflow, title: "Automated administrative work", body: "Connect training, qualifications, inspections and operational records to reduce repetitive data entry and manual tracking." },
  { icon: ShieldCheck, title: "Readiness monitoring", body: "Identify overdue, expired, incomplete and out-of-service records before they get overlooked." },
  { icon: Sparkles, title: "AI-assisted scheduling", body: "In development: interpret collective bargaining agreements and department policies with AI assistance, then apply approved rules to scheduling decisions." },
];

const stages = [
  { label: "Record", note: "Training, inspections and assignments", icon: Boxes },
  { label: "Verify", note: "Check qualifications and requirements", icon: BadgeCheck },
  { label: "Act", note: "Address problems and track follow-up", icon: ArrowDownRight },
];

function WorkflowGraphic() {
  const domains = [
    {
      icon: UsersRound,
      number: "01",
      title: "People & qualifications",
      entries: [
        { label: "Personnel & officer records" },
        { label: "Training" },
        { label: "Certifications & qualifications" },
      ],
    },
    {
      icon: ShieldCheck,
      number: "02",
      title: "Armory & resources",
      entries: [
        { label: "Armory & range" },
        { label: "Equipment management" },
        { label: "Fleet management" },
        { label: "Inspections" },
      ],
    },
    {
      icon: Smartphone,
      number: "03",
      title: "Field operations",
      entries: [
        { label: "Mobile app access" },
        { label: "QR scanning" },
        { label: "Notifications & reminders" },
        { label: "Scheduling", status: "In development" },
      ],
    },
    {
      icon: Workflow,
      number: "04",
      title: "Automation & accountability",
      entries: [
        { label: "Automated workflows" },
        { label: "Operational accountability & audit trails" },
        { label: "Accreditation", status: "Limited rollout" },
        { label: "AI-assisted capabilities", status: "In development" },
      ],
    },
  ];

  return (
    <div
      className="workflow-graphic"
      role="img"
      aria-label="TracePoint centralized operations platform: personnel and officer records, training, certifications and qualifications, armory and range, equipment, fleet, inspections, mobile app access, QR scanning, notifications and reminders, automated workflows, operational reporting and audit trails. Accreditation is in limited rollout; scheduling and AI-assisted capabilities are in development."
    >
      <div className="graphic-topline">
        <span className="graphic-mark"><Siren size={15} aria-hidden="true" /> TRACEPOINT / PLATFORM OVERVIEW</span>
        <span className="graphic-live"><i aria-hidden="true" /> CENTRALIZED OPERATIONS</span>
      </div>
      <div className="graphic-center graphic-overview">
        <div className="hub-card hub-card-wide">
          <div className="hub-icon"><RadioTower size={22} aria-hidden="true" /></div>
          <div className="hub-copy">
            <span className="hub-label">ONE CONNECTED LAW ENFORCEMENT PLATFORM</span>
            <strong>Operational management</strong>
            <span className="hub-caption">Readiness · accountability · automation</span>
          </div>
        </div>
        <div className="domain-grid">
          {domains.map(({ icon: Icon, number, title, entries }) => (
            <section className="domain-card" key={number} aria-label={title}>
              <div className="domain-heading">
                <span className="domain-icon"><Icon size={16} aria-hidden="true" /></span>
                <span className="domain-number">{number}</span>
                <h3>{title}</h3>
              </div>
              <ul className="domain-list">
                {entries.map(({ label, status }) => (
                  <li key={label}>
                    <span>{label}</span>
                    {status && <small className={status === "Limited rollout" ? "domain-status domain-status-limited" : "domain-status"}>{status}</small>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="graphic-footer"><span>OPERATIONS · READINESS · ACCOUNTABILITY</span><span>WEB + MOBILE</span></div>
    </div>
  );
}
export default function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <BrandLockup />
          <div className="nav-links">
            <a href="#platform">Platform</a>
            <a href="#why-tracepoint">Why TracePoint</a>
            <a href="#readiness">Readiness</a>
          </div>
          <div className="nav-actions">
            <Link className="sign-in-link" href={signInUrl}>Agency sign in</Link>
            <Link className="button button-primary button-small" href={demoUrl}>Request a demo <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><Menu size={22} aria-hidden="true" /></summary>
            <div className="mobile-menu-panel"><a href="#platform">Platform</a><a href="#why-tracepoint">Why TracePoint</a><a href="#readiness">Readiness</a><a href="#mobile">Mobile app</a><Link href={signInUrl}>Agency sign in</Link></div>
          </details>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-shell">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> LAW ENFORCEMENT OPERATIONS</p>
              <h1>Operational management.<br /><span>Verified readiness.</span></h1>
              <p className="hero-description">Replace spreadsheets, paper forms and disconnected records with one platform built for law enforcement. Automate routine administrative work, manage your department’s operations and keep your personnel, equipment and vehicles ready for duty.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={demoUrl}>Request a demo <ArrowRight size={17} aria-hidden="true" /></Link>
                <a className="button button-ghost" href="#platform">Explore the platform <span className="button-arrow">↓</span></a>
              </div>
              <div className="field-note"><span className="note-rule" /><p>In operational use in New Jersey. Designed for law enforcement agencies nationwide.</p></div>
            </div>
            <WorkflowGraphic />
          </div>
          <div className="hero-base"><span>LESS PAPERWORK. MORE TIME FOR POLICE WORK.</span><span>WEB + MOBILE</span></div>
        </section>

        <section className="proof-band" aria-label="Platform principles">
          <div><span className="proof-icon"><ShieldCheck size={19} aria-hidden="true" /></span><span>Replace spreadsheets<br /><strong>and paper forms</strong></span></div>
          <div><span className="proof-icon"><BadgeCheck size={19} aria-hidden="true" /></span><span>Readiness<br /><strong>you can verify</strong></span></div>
          <div><span className="proof-icon"><RadioTower size={19} aria-hidden="true" /></span><span>Automate<br /><strong>routine administrative work</strong></span></div>
        </section>

        <section className="platform-section !bg-white !py-20" id="why-tracepoint" aria-labelledby="why-title">
          <div className="section-shell">
            <div className="section-heading">
              <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> WHY TRACEPOINT</p><h2 id="why-title">More than digital records.<br /><span>Tools that do the work.</span></h2></div>
              <p>Spreadsheets store information. TracePoint helps your department act on it — with mobile access, automation, notifications and readiness monitoring.</p>
            </div>
            <div className="module-grid">
              {differentiators.map(({ icon: Icon, title, body }, index) => (
                <article className="module-card !min-h-[215px]" key={title}>
                  <div className="module-card-top"><span className="module-icon"><Icon size={22} aria-hidden="true" /></span><span className="module-number">0{index + 1}</span></div>
                  <h3>{title}</h3><p>{body}</p><span className="module-rule" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="intro-section !bg-[#f5f7fa]" id="how-it-works">
          <div className="section-shell intro-grid">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE TRACEPOINT APPROACH</p>
              <h2>Less paperwork.<br />More time for police work.</h2>
            </div>
            <div className="intro-copy">
              <p>Stop searching through spreadsheets, binders and separate files. Record inspections, qualifications, equipment assignments and vehicle maintenance in one centralized system.</p>
              <p>TracePoint helps track deadlines, flag outstanding requirements and notify responsible personnel. Supervisors can see what needs attention without chasing down records or manually checking multiple lists.</p>
            </div>
          </div>
          <div className="section-shell stages" aria-label="Operational readiness workflow">
            {stages.map(({ label, note, icon: Icon }, index) => (
              <div className="stage" key={label}>
                <span className="stage-index">0{index + 1}</span>
                <span className="stage-icon"><Icon size={19} aria-hidden="true" /></span>
                <div><h3>{label}</h3><p>{note}</p></div>
                {index < stages.length - 1 && <span className="stage-connector" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="platform-section" id="platform">
          <div className="section-shell">
            <div className="section-heading">
              <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE PLATFORM</p><h2>Manage your department’s<br /><span>operations in one place.</span></h2></div>
              <p>From firearms qualifications to patrol vehicle inspections, keep the records your department relies on together.</p>
            </div>
            <div className="module-grid">
              {modules.map(({ icon: Icon, number, title, body }) => (
                <article className="module-card" key={number}>
                  <div className="module-card-top"><span className="module-icon"><Icon size={20} aria-hidden="true" /></span><span className="module-number">{number}</span></div>
                  <h3>{title}</h3><p>{body}</p><span className="module-rule" />
                </article>
              ))}
            </div>
            <p className="capability-note">Feature availability may vary by agency and rollout. Ask us what is available for your department.</p>
          </div>
        </section>

        <section className="intro-section !py-20" id="mobile" aria-labelledby="mobile-title">
          <div className="section-shell grid items-center gap-10 md:grid-cols-2 md:gap-20">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> TRACEPOINT MOBILE</p>
              <h2 id="mobile-title">Built for the station.<br />Ready for the field.</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-600">Take TracePoint with you on iPhone or Android. Officers can access authorized records, scan supported QR codes, review assigned equipment and vehicles, and complete supported inspections from their mobile devices.</p>
              <p className="mt-5 text-sm font-bold text-slate-800">Available on the App Store and Google Play.</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a href={appStoreUrl} aria-label="Download TracePoint on the App Store">
                  <Image unoptimized src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83" alt="Download on the App Store" width={250} height={83} className="h-[46px] w-auto" />
                </a>
                <a href={googlePlayUrl} aria-label="Get TracePoint on Google Play">
                  <Image unoptimized src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png" alt="Get it on Google Play" width={646} height={250} className="h-[65px] w-auto" />
                </a>
              </div>
              <p className="mt-2 text-xs text-slate-500">Agency-authorized account required. Mobile capabilities vary by app version and permissions.</p>
            </div>
            <div className="grid gap-3 border border-slate-200 bg-[#0a1728] p-7 text-white sm:p-10" aria-label="Examples of mobile workflows">
              <div className="flex items-center gap-3 border-b border-white/15 pb-5 text-[#77b8ff]"><Smartphone size={28} aria-hidden="true" /><span className="text-xs font-bold tracking-widest">MOBILE WORKFLOWS</span></div>
              {[
                { icon: QrCode, title: "Scan a QR code", detail: "Access supported equipment or vehicle records." },
                { icon: ClipboardCheck, title: "Complete vehicle inspections", detail: "Document inspection results and maintenance concerns." },
                { icon: ShieldCheck, title: "Review assigned equipment", detail: "See authorized equipment and firearm information." },
              ].map(({icon: Icon, title, detail}) => (
                <div className="flex items-start gap-4 border-b border-white/10 py-4 last:border-0" key={title}><Icon className="shrink-0 text-[#77b8ff]" size={24} aria-hidden="true" /><div><h3 className="text-base font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p></div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="readiness-section" id="readiness">
          <div className="section-shell readiness-layout">
            <div className="readiness-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> COMMAND-LEVEL READINESS</p>
              <h2>Know what is ready.<br /><span>Know what needs attention.</span></h2>
              <p>Give supervisors and command staff a clear view of personnel, equipment and fleet readiness. Spend less time checking spreadsheets and more time addressing problems before they affect operations.</p>
              <Link className="text-link" href={demoUrl}>See how it fits your agency <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="readiness-list">
              <div><span>01</span><div><h3>Know what needs attention</h3><p>See upcoming expirations, overdue inspections, missing requirements and out-of-service equipment.</p></div></div>
              <div><span>02</span><div><h3>Know who is responsible</h3><p>Track outstanding tasks and the personnel responsible for follow-up.</p></div></div>
              <div><span>03</span><div><h3>See the big picture</h3><p>Review the status of personnel, equipment and vehicles across your department.</p></div></div>
            </div>
          </div>
        </section>

        <section className="systems-section" aria-labelledby="systems-title">
          <div className="section-shell systems-layout">
            <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BUILT TO FIT YOUR OPERATION</p><h2 id="systems-title">Complements the systems your agency already relies on.</h2></div>
            <p>TracePoint replaces manual operational tracking, not your CAD or RMS. Manage training, qualifications, equipment, vehicles and related administrative work alongside the systems your department already uses.</p>
          </div>
        </section>

        <section className="intro-section !py-16" aria-labelledby="aws-title">
          <div className="section-shell grid items-center gap-8 border-y border-slate-200 py-10 md:grid-cols-[1fr_auto] md:gap-16">
            <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> CLOUD INFRASTRUCTURE</p><h2 id="aws-title" className="!text-3xl">Hosted on Amazon Web Services</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">The TracePoint operational application runs on AWS cloud infrastructure. Agency records are protected by role-based access controls, and audit trails support accountability for authorized activity.</p></div>
            <a href="https://aws.amazon.com/what-is-cloud-computing/" className="inline-flex w-fit p-8" aria-label="Powered by AWS cloud computing">
              <Image unoptimized src="https://d0.awsstatic.com/logos/powered-by-aws.png" alt="Powered by AWS" width={200} height={72} className="h-auto w-[160px]" />
            </a>
          </div>
        </section>

        <section className="accreditation-section !pb-20">
          <div className="section-shell accreditation-card">
            <div className="accreditation-icon"><FileCheck2 size={24} aria-hidden="true" /></div>
            <div className="accreditation-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LIMITED ROLLOUT</p><h2>Put everyday records to work for accreditation.</h2><p>For supported standards, TracePoint collects evidence from existing operational records and identifies documentation gaps. Background collection and automatic corrective actions are in development. Accreditation support is in limited rollout and does not guarantee compliance or replace a full accreditation management system.</p></div>
            <span className="accreditation-stamp">SUPPORTING<br />EVIDENCE</span>
          </div>
        </section>

        <section className="accreditation-section !pb-20" aria-labelledby="scheduling-title">
          <div className="section-shell accreditation-card">
            <div className="accreditation-icon"><CalendarDays size={24} aria-hidden="true" /></div>
            <div className="accreditation-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> IN DEVELOPMENT</p><h2 id="scheduling-title">Intelligent police scheduling.</h2><p>Designed for shift rotations, daily rosters, leave, overtime and staffing coverage. Planned AI-assisted CBA and department policy interpretation will help agencies turn approved rules into scheduling requirements and connect staffing decisions with officer readiness.</p></div>
            <span className="accreditation-stamp">IN<br />DEVELOPMENT</span>
          </div>
        </section>

        <section className="closing-section" id="demo">
          <div className="closing-orbit" aria-hidden="true" />
          <div className="section-shell closing-content">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> SEE TRACEPOINT IN ACTION</p>
            <h2>See what TracePoint can do<br />for your department.</h2>
            <p>Request a demonstration tailored to your department. See how TracePoint can help replace spreadsheets and paper, reduce administrative work and improve accountability.</p>
            <div className="hero-actions"><Link className="button button-light" href={demoUrl}>Request a demo <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-outline-light" href={signInUrl}>Agency sign in</Link></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-top"><BrandLockup footer /><p>The unified operational management platform for law enforcement.</p><Link className="footer-contact" href={demoUrl}>Contact TracePoint <ArrowRight size={14} aria-hidden="true" /></Link></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} TracePoint</span><span>Operational Management. Verified Readiness.</span><Link href={signInUrl}>Agency sign in</Link></div>
      </footer>
    </>
  );
}
