import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Image
            src="/logo.png"
            alt="Ekalavya Prima"
            width={160}
            height={50}
            className="h-10 w-auto"
          />
          <p className="mt-3 text-sm italic text-accent">Sinergi dalam Kebersamaan</p>
        </div>
        <div className="text-sm text-muted sm:text-right">
          <p className="font-medium text-brand">Ekalavya Prima</p>
          <p>Training &amp; Consulting</p>
          <p className="mt-2">&copy; {year} Ekalavya Prima. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
