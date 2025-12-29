export const revalidate = 0; // Bu satır sayfanın her seferinde güncellenmesini sağlar

import { client } from "@/lib/sanity";

export default async function Duyurular() {
  const duyurular = await client.fetch(`*[_type == "duyuru"] | order(_createdAt desc)`);

  return (
    <div className="min-h-screen bg-white text-left">
      {/* Üst Karşılama Alanı - Ana Sayfa ile Aynı Stil */}
      <section className="relative bg-[#0f172a] py-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 opacity-5 text-[15rem] font-serif -mr-10 -mt-10 select-none">§</div>
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Güncel Duyurular</h1>
          <div className="w-20 h-1 bg-amber-600 mx-auto mb-4"></div>
          <p className="text-slate-400 max-w-xl mx-auto font-light">
            Hukuki süreçler ve büromuz hakkındaki en son gelişmeleri buradan takip edebilirsiniz.
          </p>
        </div>
      </section>

      {/* Duyuru Listesi */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="grid gap-12">
          {duyurular.length > 0 ? (
            duyurular.map((d: any) => (
              <article key={d._id} className="group p-8 border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full w-1 bg-amber-600 transition-all group-hover:w-2"></div>
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-serif font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {d.baslik}
                  </h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 font-light whitespace-pre-wrap">
                  {d.icerik}
                </p>
                <div className="text-xs text-slate-400 font-bold tracking-[0.2em] uppercase">
                  {new Date(d._createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </article>
            ))
          ) : (
            <div className="text-center py-20 border border-dashed border-slate-200 text-slate-400 italic">
              Henüz yayınlanmış bir duyuru bulunmamaktadır.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}