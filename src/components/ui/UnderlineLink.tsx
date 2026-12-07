import Link from "next/link";
import type { ReactNode } from "react";

export default function UnderlineLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative inline-block w-fit text-ink"
      style={{ fontFamily: "var(--font-aux)" }}
    >
      {children}
      <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-burgundy transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </Link>
  );
}
