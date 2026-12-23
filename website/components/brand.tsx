// The B8 wordmark: the 8 lies on its side and becomes the infinity mark (docs/02-brand.md).
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={"inline-flex items-center font-semibold tracking-[-0.04em] " + className} aria-label="B8">
      <span aria-hidden>B</span>
      <span aria-hidden className="inline-block origin-center rotate-90 translate-y-[0.02em] ml-[0.07em] mr-[0.06em] scale-[0.92]">
        8
      </span>
    </span>
  );
}
