import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-[#0f172a] text-white shadow-xl border-b border-amber-900/20">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xl font-serif font-bold tracking-widest uppercase">Av. Gülşen İrem Baykara</span>
          <span className="text-[10px] text-amber-500 tracking-[0.2em] uppercase">Hukuk & Danışmanlık</span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-sm tracking-wide">
          <Link href="/" className="hover:text-amber-500 transition-colors">ANA SAYFA</Link>
          <Link href="/duyurular" className="hover:text-amber-500 transition-colors">DUYURULAR</Link>
          <Link href="/iletisim" className="hover:text-amber-500 transition-colors">İLETİŞİM</Link>
        </div>
      </div>
    </nav>
  );
}