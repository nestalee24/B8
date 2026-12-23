export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="wrap pb-28 pt-14 md:pt-20">
      <div className="mx-auto max-w-[720px]">
        <p className="kicker">Last updated {updated}</p>
        <h1 className="display mt-5 text-[clamp(44px,5.6vw,72px)]">{title}</h1>
        <div className="legal mt-12 space-y-5 text-[16px] leading-relaxed text-bone-2">{children}</div>
      </div>
    </section>
  );
}
