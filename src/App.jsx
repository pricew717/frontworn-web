import { useState } from 'react';
import Lightbox from './components/Lightbox';
import {
  DISCORD_URL,
  DOWNLOAD_URL,
  FILE_SIZE,
  MIRROR_URL,
  PATCH_NOTES,
  SCREENSHOTS,
  VERSION,
} from './config';

const FEATURES = [
  {
    code: '01',
    title: 'Zırhlı Araçlar',
    body: 'M1A2 Abrams SEPv2, Leopard 2A6, Leopard 2A4 Modernize, T-90A, M60 MZK, M3 Bradley, BMP-3. Termal görüş, lazer mesafe ölçer, palet tamiri.',
  },
  {
    code: '02',
    title: 'Piyade & Teçhizat',
    body: 'Bodycam kamera, ızgara envanter, gerçek şarjör yönetimi, GPS, gece görüşü (NVD).',
  },
  {
    code: '03',
    title: 'Çok Oyunculu',
    body: 'ABD, Rusya, Türkiye, Almanya. Port açmadan EOS P2P davet koduyla bağlantı, 3D yakın ses ve takım telsizi.',
  },
  {
    code: '04',
    title: 'Görev Editörü',
    body: 'Oyun içi harita/arazi düzenleyici, .fw görev paylaşımı, dinamik hava ve 24 saat döngüsü.',
  },
];

const REQUIREMENTS = [
  { label: 'OS', value: 'Windows 10/11 (64-bit)' },
  {
    label: 'CPU',
    value: 'Intel Core i5-4460 / AMD Ryzen 3 1200 (Min) — Ryzen 5 3600 / i5-10400+ (Önerilen)',
  },
  { label: 'RAM', value: '8 GB (Min) — 16 GB (Önerilen)' },
  { label: 'GPU', value: 'GTX 1050 Ti (Min) / RX 580 - RTX 2060+ (Önerilen)' },
  { label: 'API', value: 'DirectX 11' },
  { label: 'Alan', value: '~8 GB' },
];

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryGridCols =
    SCREENSHOTS.length >= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className="min-h-screen bg-[#0B0C0B] text-[#E8E6DF] selection:bg-[#A49B74] selection:text-[#0B0C0B]">
      {/* 1. ÜST ŞERİT */}
      <header className="border-b border-[#262924] bg-[#0B0C0B]">
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
          >
            <img
              src="/images/logo.jpg"
              alt="Frontworn"
              width="287"
              height="40"
              className="h-8 md:h-10 w-auto object-contain mix-blend-screen"
            />
          </a>

          <nav aria-label="Bölümler" className="flex items-center gap-3.5 sm:gap-7">
            <a
              href="#medya"
              className="whitespace-nowrap font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#858880] hover:text-[#E8E6DF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
            >
              MEDYA
            </a>
            <a
              href="#kurulum"
              className="whitespace-nowrap font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#858880] hover:text-[#E8E6DF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
            >
              KURULUM
            </a>
            <a
              href="#yama-notlari"
              className="whitespace-nowrap font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#858880] hover:text-[#E8E6DF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
            >
              YAMA NOTLARI
            </a>
            <span className="hidden sm:inline-block h-3.5 w-px bg-[#262924]" aria-hidden="true" />
            <span className="hidden sm:inline font-mono text-xs tracking-wider text-[#A49B74]">
              {VERSION}
            </span>
          </nav>
        </div>
      </header>

      <main>
        {/* 2. HERO */}
        <section
          id="top"
          className="relative flex min-h-[580px] h-[calc(100svh-3.5rem)] max-h-[960px] items-end overflow-hidden border-b border-[#262924] bg-[#0B0C0B]"
        >
          <img
            src="/images/hero-abrams.jpg"
            alt="M60 MZK Roketsan — Dağ Arazisi"
            fetchPriority="high"
            width="1920"
            height="1080"
            className="absolute inset-0 h-full w-full object-cover object-top origin-top scale-110"
          />

          {/* Alt ve sol kenardan hafifçe #0B0C0B'ye karışan düz karartma */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #0B0C0B 0%, rgba(11,12,11,0.72) 28%, rgba(11,12,11,0.12) 62%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(11,12,11,0.86) 0%, rgba(11,12,11,0.45) 38%, transparent 72%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-10 pt-24 sm:px-8 sm:pb-14">
            <div className="max-w-3xl">
              <h1 className="font-display text-6xl sm:text-8xl font-bold uppercase leading-[0.88] tracking-[0.04em] text-[#E8E6DF]">
                FRONTWORN
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-snug text-[#E8E6DF]">
                Çok mürettebatlı zırhlı araçlar, piyade çatışması ve oyun içi görev editörü.
              </p>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href={DOWNLOAD_URL}
                  className="inline-flex items-center justify-center bg-[#A49B74] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-[0.08em] text-[#0B0C0B] hover:bg-[#B5AC85] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8E6DF] rounded-none"
                >
                  DEMOYU İNDİR (.RAR — {FILE_SIZE})
                </a>

                {MIRROR_URL && MIRROR_URL !== '#' && (
                  <a
                    href={MIRROR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-[#858880] pb-0.5 text-sm text-[#E8E6DF] hover:border-[#A49B74] hover:text-[#A49B74] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
                  >
                    Alternatif Link (Google Drive)
                  </a>
                )}
              </div>

              <p className="mt-4 font-mono text-xs tracking-wide text-[#858880]">
                Windows 10/11 x64 • DirectX 11 • Ücretsiz Demo
              </p>
            </div>
          </div>
        </section>

        {/* 3. EKRAN GÖRÜNTÜLERİ */}
        <section id="medya" className="border-b border-[#262924] bg-[#0B0C0B] py-14 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#262924] pb-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E8E6DF]">
                EKRAN GÖRÜNTÜLERİ
              </h2>
              <span className="font-mono text-xs uppercase tracking-wider text-[#858880]">
                OYUN İÇİ GÖRÜNTÜLER
              </span>
            </div>

            <div className={`grid ${galleryGridCols} gap-[4px]`}>
              {SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Ekran görüntüsünü büyüt: ${shot.alt}`}
                  className="group relative aspect-video w-full overflow-hidden border border-[#262924] bg-[#161815] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A49B74] hover:border-[#A49B74] rounded-none cursor-pointer"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    width="1280"
                    height="720"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-[#262924] bg-[#0B0C0B]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#E8E6DF]">
                    <span className="truncate">{shot.caption}</span>
                    <span className="ml-2 shrink-0 text-[#A49B74]">
                      [{String(idx + 1).padStart(2, '0')}]
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. OYUNDA NELER VAR? */}
        <section id="icerik" className="border-b border-[#262924] bg-[#0B0C0B] py-14 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="mb-8 flex items-baseline justify-between">
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E8E6DF]">
                OYUNDA NELER VAR
              </h2>
              <span className="font-mono text-xs uppercase tracking-wider text-[#858880]">
                TEKNİK KAPSAM
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {FEATURES.map((item) => (
                <div
                  key={item.code}
                  className="border-t border-[#262924] py-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#A49B74]">{item.code}</span>
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#E8E6DF]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#858880]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. KURULUM & SİSTEM GEREKSİNİMLERİ */}
        <section id="kurulum" className="border-b border-[#262924] bg-[#0B0C0B] py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="border-b border-[#262924] pb-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E8E6DF]">
                KURULUM
              </h2>

              <ol className="mt-6 space-y-5">
                <li className="flex gap-4 border-b border-[#262924] pb-5">
                  <span className="font-mono text-sm font-medium text-[#A49B74]">01</span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#E8E6DF]">
                    <code className="font-mono text-xs bg-[#161815] border border-[#262924] px-1.5 py-0.5 text-[#E8E6DF]">
                      .rar
                    </code>{' '}
                    arşivini indirip bir klasöre çıkarın.
                  </p>
                </li>
                <li className="flex gap-4 border-b border-[#262924] pb-5">
                  <span className="font-mono text-sm font-medium text-[#A49B74]">02</span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#E8E6DF]">
                    Windows SmartScreen uyarısı çıkarsa{' '}
                    <span className="font-mono text-xs text-[#A49B74]">
                      &quot;Ek Bilgi -&gt; Yine de Çalıştır&quot;
                    </span>{' '}
                    deyin.
                  </p>
                </li>
                <li className="flex gap-4 border-b border-[#262924] pb-5">
                  <span className="font-mono text-sm font-medium text-[#A49B74]">03</span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#E8E6DF]">
                    <code className="font-mono text-xs bg-[#161815] border border-[#262924] px-1.5 py-0.5 text-[#E8E6DF]">
                      Frontworn.exe
                    </code>{' '}
                    (çok oyunculu için{' '}
                    <code className="font-mono text-xs bg-[#161815] border border-[#262924] px-1.5 py-0.5 text-[#E8E6DF]">
                      start_protected_game.exe
                    </code>
                    ) ile başlatın.
                  </p>
                </li>
              </ol>
            </div>

            <div>
              <h2 className="border-b border-[#262924] pb-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E8E6DF]">
                SİSTEM GEREKSİNİMLERİ
              </h2>

              <table className="mt-6 w-full border-collapse text-left">
                <caption className="sr-only">Frontworn sistem gereksinimleri</caption>
                <tbody>
                  {REQUIREMENTS.map((row) => (
                    <tr key={row.label} className="border-b border-[#262924]">
                      <th
                        scope="row"
                        className="w-24 py-4 pr-4 align-top font-mono text-xs uppercase tracking-wider text-[#858880] font-normal"
                      >
                        {row.label}
                      </th>
                      <td className="py-4 font-mono text-xs sm:text-sm text-[#E8E6DF]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. YAMA NOTLARI */}
        <section id="yama-notlari" className="bg-[#0B0C0B] py-14 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 className="border-b border-[#262924] pb-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E8E6DF]">
              YAMA NOTLARI
            </h2>

            <div className="mt-8 space-y-10">
              {PATCH_NOTES.map((release) => (
                <article key={release.version} className="max-w-3xl">
                  <div className="flex items-baseline gap-4">
                    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[#A49B74]">
                      {release.version}
                    </h3>
                    <time
                      dateTime={release.date}
                      className="font-mono text-xs text-[#858880]"
                    >
                      {release.date}
                    </time>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {release.changes.map((line) => (
                      <li
                        key={line}
                        className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-[#E8E6DF]"
                      >
                        <span aria-hidden="true" className="font-mono text-[#858880]">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer className="border-t border-[#262924] bg-[#0B0C0B]">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-6 sm:px-8">
          <div className="flex items-center gap-4">
            <span className="font-display text-base font-bold uppercase tracking-[0.12em] text-[#E8E6DF]">
              FRONTWORN
            </span>
            <span className="font-mono text-xs text-[#858880]">{VERSION}</span>
          </div>

          {DISCORD_URL && (
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#858880] hover:text-[#A49B74] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74]"
            >
              DISCORD
            </a>
          )}
        </div>
      </footer>

      <Lightbox
        screenshots={SCREENSHOTS}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
