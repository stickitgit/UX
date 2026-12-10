import type { ReactNode, RefObject } from "react";

export default function Page({
  title,
  subtitle,
  children,
  headingRef,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <main className="page">
      <p className="eyebrow">ZÁPIS PREDMETOV</p>
      <h1 ref={headingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="subtitle">{subtitle}</p>
      <div className="page-content">{children}</div>
    </main>
  );
}
