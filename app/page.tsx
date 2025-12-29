import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Karşılama Alanı (Hero Section) */}
      <section className="relative bg-[#0f172a] py-32 px-6 overflow-hidden text-left">
        <div className="absolute top-0 right-0 opacity-5 text-[20rem] font-serif -mr-20 -mt-20 select-none">§</div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
            Profesyonel Hukuki <br /> 
            <span className="text-amber-500">Çözümler ve Danışmanlık</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg font-light leading-relaxed">
            Avukat Gülşen İrem Baykara olarak, adalete erişiminizde güvenilir, şeffaf ve sonuç odaklı hukuk hizmeti sunuyoruz.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 uppercase tracking-widest text-sm font-bold">
            <Link href="/iletisim" className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 transition-all duration-300">
              Randevu Alın
            </Link>
            <Link href="/duyurular" className="border border-slate-700 text-slate-300 hover:bg-slate-800 px-10 py-4 transition-all duration-300">
              Güncel Yazılar
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Uzmanlık Alanları (Services Section) */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-slate-900 mb-4 uppercase tracking-wide">Uzmanlık Alanlarımız</h2>
          <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-left">
          {/* Kart 1 */}
          <div className="group p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-6">⚖️</div>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">Ceza Hukuku</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Savunma hakkının kutsallığı ilkesiyle, soruşturma ve kovuşturma aşamalarında profesyonel temsil sağlıyoruz.
            </p>
          </div>

          {/* Kart 2 - Hata Buradaydı, Div Kapatıldı */}
          <div className="group p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-6">📜</div>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">Aile & Miras</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Boşanma, mal paylaşımı, velayet ve miras uyuşmazlıklarında haklarınızı titizlikle koruyoruz.
            </p>
          </div>

          {/* Kart 3 */}
          <div className="group p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-6">🏢</div>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">Gayrimenkul</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Tapu iptali, tescil, kira uyuşmazlıkları ve gayrimenkul projeleri konularında hukuki danışmanlık veriyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Kısa Alt Bilgi */}
      <section className="bg-slate-50 py-16 px-6 text-center border-t border-slate-100">
        <p className="text-slate-400 text-xs tracking-[0.3em] uppercase mb-4">Güvenilir Hukuki Destek</p>
        <p className="font-serif italic text-slate-700 max-w-lg mx-auto leading-relaxed">
          "Adalet mülkün temelidir."
        </p>
      </section>
    </div>
  );
}