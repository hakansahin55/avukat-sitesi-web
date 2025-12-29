export default function Iletisim() {
  return (
    <div className="min-h-screen bg-white text-left">
      {/* Üst Karşılama Alanı */}
      <section className="relative bg-[#0f172a] py-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 opacity-5 text-[15rem] font-serif -mr-10 -mt-10 select-none">§</div>
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">İletişim</h1>
          <div className="w-20 h-1 bg-amber-600 mx-auto mb-4"></div>
          <p className="text-slate-400 max-w-xl mx-auto font-light">
            Sorularınız ve randevu talepleriniz için bize ulaşabilirsiniz.
          </p>
        </div>
      </section>

      {/* İletişim Detayları */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Adres Kartı */}
          <div className="p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 text-center">
            <div className="text-3xl mb-4">📍</div>
            <h3 className="font-serif font-bold text-slate-900 mb-4 uppercase tracking-widest text-sm text-amber-700">Adres</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Adalet Plaza, No:123 <br /> Kat:4, Beşiktaş / İstanbul
            </p>
          </div>

          {/* Telefon Kartı */}
          <div className="p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 text-center">
            <div className="text-3xl mb-4">📞</div>
            <h3 className="font-serif font-bold text-slate-900 mb-4 uppercase tracking-widest text-sm text-amber-700">Telefon</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              +90 (212) 000 00 00 <br /> +90 (500) 000 00 00
            </p>
          </div>

          {/* E-Posta Kartı */}
          <div className="p-10 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 text-center">
            <div className="text-3xl mb-4">✉️</div>
            <h3 className="font-serif font-bold text-slate-900 mb-4 uppercase tracking-widest text-sm text-amber-700">E-Posta</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              info@av-arkadasiniz.com <br /> randevu@av-arkadasiniz.com
            </p>
          </div>
        </div>

        {/* Alt Bilgi Mesajı */}
        <div className="mt-16 bg-[#0f172a] p-12 text-center text-white relative overflow-hidden">
          <h3 className="text-2xl font-serif mb-4 relative z-10">Çalışma Saatlerimiz</h3>
          <p className="text-slate-400 font-light relative z-10">
            Hafta içi: 09:00 – 18:00 <br />
            Cumartesi: 10:00 – 14:00 (Randevu ile)
          </p>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-600"></div>
        </div>
      </section>
    </div>
  );
}