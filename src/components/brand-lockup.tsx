import Image from "next/image";
import Link from "next/link";

const accessibleName =
  "TracePoint — Operational Management. Verified Readiness. Built for Law Enforcement";

export function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`}
      href="/"
      aria-label={accessibleName}
    >
      <Image
        className="brand-logo"
        src="/brand/TracePoint_Logo_Final_Larger_Descriptor.png"
        alt=""
        width={2172}
        height={724}
        priority={!footer}
      />
    </Link>
  );
}
