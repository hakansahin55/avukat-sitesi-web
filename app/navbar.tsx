import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <div className="font-bold text-xl tracking-wider">AV. PROJESİ</div>
        <div className="space-x-6">
          <Link href="/" className="hover:text-blue-400 transition">Ana Sayfa</Link>
          <Link href="/duyurular" className="hover:text-blue-400 transition">Duyurular</Link>
          <Link href="/iletisim" className="hover:text-blue-400 transition">İletişim</Link>
        </div>
      </div>
    </nav>
  );
}