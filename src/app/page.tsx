import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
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

export const metadata: Metadata = {
  title: { absolute: "TracePoint | Operational Management. Verified Readiness." },
  description:
    "Operational management and readiness software for law enforcement. Connect people, training, equipment, armory, range, and fleet workflows in one agency platform.",
  alternates: { canonical: "https://tracepointhq.com/" },
  openGraph: {
    title: "TracePoint | Operational Management. Verified Readiness.",
    description:
      "A connected operational management platform built for law enforcement.",
    siteName: "TracePoint",
    type: "website",
    url: "https://tracepointhq.com/",
  },
};

const modules = [
  {
    icon: UsersRound,
    number: "01",
    title: "People & qualifications",
    body: "Keep training, credentials, qualifications, and expiring requirements connected to the people who need them.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Armory & range",
    body: "Manage firearms, ammunition, inspections, range qualifications, and digital range workflows.",
  },
  {
    icon: Boxes,
    number: "03",
    title: "Equipment accountability",
    body: "See inventory, assignment, service condition, inspection history, and the record behind each handoff.",
  },
  {
    icon: CarFront,
    number: "04",
    title: "Fleet readiness",
    body: "Connect vehicle inspections, maintenance, work orders, documents, and installed equipment.",
  },
  {
    icon: ClipboardCheck,
    number: "05",
    title: "Daily operations",
    body: "Bring approvals, due dates, notifications, and follow-up work into view across desktop and mobile access.",
  },
  {
    icon: FileCheck2,
    number: "06",
    title: "Reporting & standards",
    body: "Give teams useful reports and a clearer view of operational records that support readiness.",
  },
];

const stages = [
  { label: "Record", note: "A person, vehicle, or asset", icon: Boxes },
  { label: "Verify", note: "Requirements and condition", icon: BadgeCheck },
  { label: "Act", note: "Follow-up with ownership", icon: ArrowDownRight },
];

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`} href="/" aria-label="TracePoint home">
      <span className="brand-art" aria-hidden="true">
        <Image src="/tracepoint-logo.png" alt="" width={505} height={145} priority={!footer} />
        <span className="legacy-tagline-cover" />
      </span>
      <span className="brand-tagline">Operational Management. Verified Readiness.</span>
    </Link>
  );
}

function WorkflowGraphic() {
  return (
    <div className="workflow-graphic" role="img" aria-label="Illustration of connected people, training, armory, and fleet workflows around one operational readiness view">
      <div className="graphic-topline">
        <span className="graphic-mark"><Siren size={15} aria-hidden="true" /> OPERATIONS / READINESS</span>
        <span className="graphic-live"><i aria-hidden="true" /> CONNECTED WORKFLOWS</span>
      </div>
      <div className="graphic-center">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hub-card">
          <div className="hub-icon"><RadioTower size={23} aria-hidden="true" /></div>
          <span className="hub-label">ONE AGENCY VIEW</span>
          <strong>Operational<br />readiness</strong>
          <span className="hub-caption">People · assets · accountability</span>
        </div>
        <span className="orbit-node node-a"><UsersRound size={17} aria-hidden="true" /><span>PEOPLE</span></span>
        <span className="orbit-node node-b"><Wrench size={17} aria-hidden="true" /><span>FLEET</span></span>
        <span className="orbit-node node-c"><ShieldCheck size={17} aria-hidden="true" /><span>ARMORY</span></span>
        <span className="orbit-node node-d"><ClipboardCheck size={17} aria-hidden="true" /><span>TRAINING</span></span>
      </div>
      <div className="graphic-footer"><span>CONNECTED BY RECORDS</span><span>DESIGNED FOR ACCOUNTABILITY</span></div>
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
            <a href="#how-it-works">How it works</a>
            <a href="#readiness">Readiness</a>
          </div>
          <div className="nav-actions">
            <Link className="sign-in-link" href={signInUrl}>Agency sign in</Link>
            <Link className="button button-primary button-small" href={demoUrl}>Request a demo <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><Menu size={22} aria-hidden="true" /></summary>
            <div className="mobile-menu-panel"><a href="#platform">Platform</a><a href="#how-it-works">How it works</a><a href="#readiness">Readiness</a><Link href={signInUrl}>Agency sign in</Link></div>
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
              <p className="hero-description">Bring people, equipment, fleet, training, and accountability into one connected operational picture—built for the demands of law enforcement.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={demoUrl}>Request a demo <ArrowRight size={17} aria-hidden="true" /></Link>
                <a className="button button-ghost" href="#platform">Explore the platform <span className="button-arrow">↓</span></a>
              </div>
              <div className="field-note"><span className="note-rule" /><p>In operational use in New Jersey. Designed for law enforcement agencies nationwide.</p></div>
            </div>
            <WorkflowGraphic />
          </div>
          <div className="hero-base"><span>BUILT FOR THE REALITY OF THE SHIFT</span><span>01 — 06 / CONNECTED OPERATIONS</span></div>
        </section>

        <section className="proof-band" aria-label="Platform principles">
          <div><span className="proof-icon"><ShieldCheck size={19} aria-hidden="true" /></span><span>Accountability<br /><strong>with context</strong></span></div>
          <div><span className="proof-icon"><BadgeCheck size={19} aria-hidden="true" /></span><span>Readiness<br /><strong>you can verify</strong></span></div>
          <div><span className="proof-icon"><RadioTower size={19} aria-hidden="true" /></span><span>Connected<br /><strong>operational records</strong></span></div>
        </section>

        <section className="intro-section" id="how-it-works">
          <div className="section-shell intro-grid">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE TRACEPOINT APPROACH</p>
              <h2>Readiness is built<br />in the daily work.</h2>
            </div>
            <div className="intro-copy">
              <p>Records matter when they help people make the next operational decision. TracePoint connects the work of maintaining people, equipment, vehicles, and qualifications with the follow-up that keeps an agency ready.</p>
              <p>One shared operational context gives officers, supervisors, and command staff clearer ownership of what is current, what needs attention, and what happens next.</p>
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
              <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE PLATFORM</p><h2>Every part of readiness,<br /><span>connected to the next.</span></h2></div>
              <p>TracePoint brings essential operational workflows together around the people and resources they support.</p>
            </div>
            <div className="module-grid">
              {modules.map(({ icon: Icon, number, title, body }) => (
                <article className="module-card" key={number}>
                  <div className="module-card-top"><span className="module-icon"><Icon size={20} aria-hidden="true" /></span><span className="module-number">{number}</span></div>
                  <h3>{title}</h3><p>{body}</p><span className="module-rule" />
                </article>
              ))}
            </div>
            <p className="capability-note">Capabilities and availability vary by agency and rollout. Ask us about the current platform experience for your department.</p>
          </div>
        </section>

        <section className="readiness-section" id="readiness">
          <div className="section-shell readiness-layout">
            <div className="readiness-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> FROM OPERATIONS TO READINESS</p>
              <h2>Make the status clear.<br /><span>Make the next step actionable.</span></h2>
              <p>When records share context, teams spend less time reconciling separate lists and more time resolving the work in front of them. TracePoint supports practical accountability across the shift, the unit, and the agency.</p>
              <Link className="text-link" href={demoUrl}>See how it fits your agency <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="readiness-list">
              <div><span>01</span><div><h3>Know what needs attention</h3><p>Bring due, expired, incomplete, and out-of-service records into view.</p></div></div>
              <div><span>02</span><div><h3>Keep ownership visible</h3><p>Connect follow-up work to the people responsible for resolving it.</p></div></div>
              <div><span>03</span><div><h3>Support confident decisions</h3><p>Give leaders operational context across personnel and resources.</p></div></div>
            </div>
          </div>
        </section>

        <section className="systems-section" aria-labelledby="systems-title">
          <div className="section-shell systems-layout">
            <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BUILT TO FIT YOUR OPERATION</p><h2 id="systems-title">Complements the systems your agency already relies on.</h2></div>
            <p>TracePoint focuses on operational management and readiness workflows alongside your CAD/RMS and agency policies. It is designed to add shared context and accountability without replacing your core systems of record.</p>
          </div>
        </section>

        <section className="accreditation-section">
          <div className="section-shell accreditation-card">
            <div className="accreditation-icon"><FileCheck2 size={24} aria-hidden="true" /></div>
            <div className="accreditation-copy"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LIMITED ROLLOUT</p><h2>Operational records can support accreditation readiness.</h2><p>For supported standards, TracePoint can organize evidence from operational records and help teams see where documentation may be missing. Accreditation support is in limited rollout and does not replace an accreditation management system or guarantee compliance.</p></div>
            <span className="accreditation-stamp">SUPPORTING<br />EVIDENCE</span>
          </div>
        </section>

        <section className="closing-section" id="demo">
          <div className="closing-orbit" aria-hidden="true" />
          <div className="section-shell closing-content">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A CLEARER OPERATIONAL PICTURE STARTS HERE</p>
            <h2>See what connected<br />readiness can look like.</h2>
            <p>Explore TracePoint with a walkthrough tailored to your department’s operational priorities.</p>
            <div className="hero-actions"><Link className="button button-light" href={demoUrl}>Request a demo <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-outline-light" href={signInUrl}>Agency sign in</Link></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-top"><BrandLockup footer /><p>Operational management for law enforcement.<br />Built for accountability. Designed for readiness.</p><Link className="footer-contact" href={demoUrl}>Contact TracePoint <ArrowRight size={14} aria-hidden="true" /></Link></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} TracePoint</span><span>Operational Management. Verified Readiness.</span><Link href={signInUrl}>Agency sign in</Link></div>
      </footer>
    </>
  );
}
