export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="px-6 sm:px-10 md:px-20 py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm text-gray-500 tracking-widest">ARCHITECT OFFICE</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">
            森建築設計室
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-7">
            地域に寄り添う、小さな建築事務所。住まいと小さな商いのための、誠実で心地よい空間を設計します。
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-gray-800">
              相談する
            </a>
            <a href="#works" className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-medium hover:bg-gray-50">
              実績を見る
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 sm:px-10 md:px-20 py-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold">業務内容</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold">戸建て新築・リノベーション</h3>
              <p className="mt-2 text-gray-600 text-sm leading-6">
                家族の暮らしに合わせた設計。断熱・動線・素材感に配慮し、長く愛せる住まいを提案します。
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold">小規模店舗・改修</h3>
              <p className="mt-2 text-gray-600 text-sm leading-6">
                カフェや物販など小さな商いの空間づくり。限られた予算でも魅力を引き出す計画を行います。
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold">申請・監理</h3>
              <p className="mt-2 text-gray-600 text-sm leading-6">
                各種申請や現場監理まで一貫して対応。安心してお任せいただける体制を整えています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Works */}
      <section id="works" className="px-6 sm:px-10 md:px-20 py-14 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold">実績</h2>
          <p className="mt-2 text-gray-600 text-sm">準備中です。随時更新いたします。</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-lg bg-white border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm"
              >
                Coming soon
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 sm:px-10 md:px-20 py-14">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-semibold">私たちについて</h2>
            <p className="mt-4 text-gray-700 leading-7">
              森建築設計室は、長野県松本市を拠点に活動する小さな設計事務所です。日々の暮らしに寄り添い、風土や素材を大切にした設計を心がけています。家づくりや店舗改装の最初のご相談から、計画、設計、申請、現場監理まで丁寧に伴走します。
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-6 h-fit">
            <h3 className="font-semibold">事務所情報</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex gap-3"><dt className="text-gray-500 w-20">名称</dt><dd>森建築設計室</dd></div>
              <div className="flex gap-3"><dt className="text-gray-500 w-20">代表</dt><dd>森 太郎</dd></div>
              <div className="flex gap-3"><dt className="text-gray-500 w-20">拠点</dt><dd>長野県松本市</dd></div>
              <div className="flex gap-3"><dt className="text-gray-500 w-20">業務</dt><dd>建築設計・監理 / リノベーション / 小規模店舗</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 sm:px-10 md:px-20 py-16 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold">ご相談・お問い合わせ</h2>
          <p className="mt-3 text-gray-200 text-sm leading-6">
            初回のご相談は無料です。お気軽にお問い合わせください。
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <a href="tel:0263-000-000" className="rounded-xl bg-white text-gray-900 px-6 py-4 font-medium hover:bg-gray-100">
              0263-000-000（平日 10:00–17:00）
            </a>
            <a href="mailto:info@example.com" className="rounded-xl border border-white/20 px-6 py-4 font-medium hover:bg-white/10">
              info@example.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
