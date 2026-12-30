// TEMPORARY prank / maintenance placeholder page. Delete app/prank and proxy.ts to restore the site.
export const metadata = {
  title: "pay our salaryyyyyyy!!",
};

const EMOJIS = ["💀", "😭", "🤡", "🤑", "💸", "🫠", "🥀", "😹"];

export default function PrankPage() {
  return (
    <main className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-6 overflow-hidden bg-black px-6 text-center">
      <div className="flex flex-wrap items-center justify-center gap-3 text-4xl sm:text-5xl">
        {EMOJIS.map((emoji) => (
          <span key={emoji} aria-hidden="true">
            {emoji}
          </span>
        ))}
      </div>
      <h1
        className="font-heading text-5xl font-black tracking-tight text-red-600 sm:text-7xl md:text-8xl lg:text-9xl"
        style={{ textShadow: "0 0 30px rgba(255,0,0,0.7), 0 0 80px rgba(255,0,0,0.45)" }}
      >
        pay our salaryyyyyyy!!
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-3 text-4xl sm:text-5xl">
        {EMOJIS.map((emoji) => (
          <span key={`r-${emoji}`} aria-hidden="true">
            {emoji}
          </span>
        ))}
      </div>
    </main>
  );
}
