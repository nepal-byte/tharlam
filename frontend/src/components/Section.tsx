import type { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  bg?: 'default' | 'neutral' | 'black';
  py?: 'md';
  center?: boolean;
  className?: string;
}

const bgClasses: Record<NonNullable<SectionProps['bg']>, string> = {
  default: '',
  neutral: 'bg-neutral-50',
  black: 'bg-black text-white',
};

const pyClasses: Record<NonNullable<SectionProps['py']>, string> = {
  md: 'py-12 md:py-16 lg:py-20',
};

export default function Section({
  children,
  bg = 'default',
  py = 'md',
  center = false,
  className = '',
}: SectionProps) {
  return (
    <section className={`${bgClasses[bg]} ${pyClasses[py]} ${className}`}>
      <div
        className={`max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 ${
          center ? 'text-center' : ''
        }`}
      >
        {children}
      </div>
    </section>
  );
}
