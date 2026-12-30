// TEMPORARY prank / maintenance placeholder page. Delete app/prank and proxy.ts to restore the site.
export const metadata = {
  title: "pay our salaryyyyyyy!!",
};

export default function PrankPage() {
  return (
    <main className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-6 overflow-hidden bg-black px-6 text-center">
      <h1
        className="font-heading text-5xl font-black tracking-tight text-red-600 sm:text-7xl md:text-8xl lg:text-9xl"
        style={{ textShadow: "0 0 30px rgba(255,0,0,0.7), 0 0 80px rgba(255,0,0,0.45)" }}
      >
        pay our salaryyyyyyy!!
      </h1>
    </main>
  );
}
