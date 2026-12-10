import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Section from './Section';

export interface LegalSection {
  heading: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  intro: string;
  sections: LegalSection[];
  otherDocument: {
    label: string;
    to: string;
  };
  lastUpdated?: string;
}

export default function LegalPageLayout({
  title,
  intro,
  sections,
  otherDocument,
  lastUpdated = 'November 24, 2026',
}: LegalPageLayoutProps) {
  return (
    <Section bg="neutral" className="pt-12 md:pt-16 lg:pt-20">
      <div className="max-w-3xl">
        <div className="eyebrow-row">
          <div className="eyebrow-rule" />
          <span className="eyebrow">
            Legal
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1.05] mb-4">
          {title}
        </h1>
        <p className="text-sm text-neutral-500 mb-4">Last updated: {lastUpdated}</p>
        <p className="text-neutral-600 text-base md:text-lg leading-relaxed mb-12">
          {intro}
        </p>

        <div className="space-y-10">
          {sections.map((section, index) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight mb-3">
                <span className="text-neutral-400 mr-2">{index + 1}.</span>
                {section.heading}
              </h2>
              <div className="text-neutral-600 text-sm md:text-base leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-black">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 pt-6 border-t border-neutral-200 text-sm text-neutral-500">
          See also our{' '}
          <Link to={otherDocument.to} className="underline underline-offset-2 hover:text-black">
            {otherDocument.label}
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
