import Image from 'next/image';
import type { ReactNode } from 'react';

type AuthSplitLayoutProps = {
  imageSrc: string;
  badge: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthSplitLayout({ imageSrc, badge, title, description, children }: AuthSplitLayoutProps) {
  return (
    <main className="mx-auto min-h-screen max-w-[1280px] p-4 md:p-6">
      <div className="grid min-h-[calc(100vh-2rem)] overflow-hidden rounded-2xl border border-neutral-200 bg-[#f3f0ea] lg:grid-cols-2">
        <section className="relative hidden lg:block">
          <Image src={imageSrc} alt="Fresh Fruit" fill sizes="(max-width: 1024px) 0px, 50vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/70" />

          <div className="absolute inset-0 z-10 flex flex-col justify-end p-10 text-white">
            <span className="mb-6 inline-flex w-fit rounded-xl border border-amber-300/40 bg-amber-300/15 px-4 py-2 text-sm font-semibold text-amber-200">
              {badge}
            </span>
            <h1 className="max-w-md text-5xl font-bold leading-[1.1]">{title}</h1>
            <p className="mt-6 max-w-md text-lg text-white/85">{description}</p>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">{children}</section>
      </div>
    </main>
  );
}