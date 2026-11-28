/**
 * @file AboutLoveStorySection.tsx
 * Fitur About: Cerita Personal & Hangat Menyukai Bunga Karena Sang Kekasih
 * Sesuai Spesifikasi PRD Bagian 02 & 03
 */

import React from 'react';
import { Heart, Compass, Hourglass, Smile, Sparkles, User } from 'lucide-react';
import { STORY_PHILOSOPHIES } from '../constants/flowerCatalogData';

export const AboutLoveStorySection: React.FC = () => {
  return (
    <section id="about" aria-labelledby="heading-about" className="space-y-12">
      {/* 1. Main Personal Story Article */}
      <article
        className="relative overflow-hidden rounded-3xl border p-8 md:p-14 shadow-sm"
        style={{
          backgroundColor: 'var(--color-bg-surface)',
          borderColor: 'var(--color-border-subtle)',
        }}
      >
        {/* Soft Warm Radial Glow */}
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-72 w-72 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: 'var(--color-accent-warm)' }}
          aria-hidden="true"
        />

        <header className="space-y-3 mb-8">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider border"
            style={{
              backgroundColor: 'var(--color-bg-primary)',
              borderColor: 'var(--color-border-subtle)',
              color: 'var(--color-accent-warm)',
            }}
          >
            <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>Cerita Personal & Di Balik Layar</span>
          </div>

          <h2
            id="heading-about"
            className="text-3xl sm:text-4xl font-bold leading-tight"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Bagaimana Aku Jatuh Cinta pada Dunia Bunga Karena Sang Kekasih
          </h2>
          <p className="text-sm font-medium italic" style={{ color: 'var(--color-accent-warm)' }}>
            Sebuah catatan kecil tentang bagaimana cinta seseorang mengubah cara kita memandang semesta.
          </p>
        </header>

        {/* 2. Kartu Profil Pemilik Website: Fidyah Ayu Damayanti */}
        <div
          className="mb-10 p-6 sm:p-8 rounded-3xl border shadow-sm transition-all relative overflow-hidden"
          style={{
            backgroundColor: 'var(--color-bg-primary)',
            borderColor: 'var(--color-border-subtle)',
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            {/* Frame Foto Profil */}
            <div className="relative shrink-0 group">
              <div
                className="w-36 h-48 sm:w-44 sm:h-56 rounded-2xl overflow-hidden shadow-md border-2 transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ borderColor: 'var(--color-accent-warm)' }}
              >
                <img
                  src="/images/profile/fidyah-ayu-damayanti.jpg"
                  alt="Foto profil Fidyah Ayu Damayanti - Pemilik & Penggagas FlorisaStoria"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              {/* Decorative badge */}
              <div
                className="absolute -bottom-2 -right-2 p-2 rounded-xl border shadow-sm"
                style={{
                  backgroundColor: 'var(--color-bg-surface)',
                  borderColor: 'var(--color-border-subtle)',
                  color: 'var(--color-accent-warm)',
                }}
                aria-hidden="true"
              >
                <Sparkles className="w-4 h-4 fill-current" />
              </div>
            </div>

            {/* Informasi Profil */}
            <div className="space-y-3 text-center md:text-left flex-1">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(232, 93, 117, 0.12)',
                  color: 'var(--color-accent-warm)',
                }}
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pemilik & Penggagas FlorisaStoria</span>
              </div>

              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold font-serif"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  Fidyah Ayu Damayanti
                </h3>
                <p className="text-xs sm:text-sm font-medium mt-1" style={{ color: 'var(--color-accent-warm)' }}>
                  Pencinta Bunga • Kurator Romansa Botani
                </p>
              </div>

              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                "Halo! Aku <strong>Fidyah Ayu Damayanti</strong>, pemilik dan penulis di balik <strong>FlorisaStoria</strong>.
                Website ini lahir dari perjalanan pribadiku belajar mencintai bunga, memahami bahasa kelopaknya, dan
                merawat ketulusan rasa bersama sang kekasih yang telah mengajariku melihat keindahan hidup dengan lebih hangat."
              </p>
            </div>
          </div>
        </div>

        {/* Narrative Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 leading-relaxed text-base" style={{ color: 'var(--color-text-secondary)' }}>
            <p>
              Jujur saja, jika kamu bertanya padaku beberapa tahun lalu tentang nama bunga di taman kota,
              aku mungkin hanya akan menjawab dengan tatapan bingung. Dulu, aku adalah tipe orang yang berjalan
              terburu-buru melintasi toko bunga atau trotoar rimbun tanpa pernah menengok ke bawah. Bagiku saat itu,
              semua tanaman terlihat sama: serba hijau dan sekadar penghias latar belakang kota.
            </p>

            <p>
              Namun segalanya perlahan berubah saat aku bertemu dengan <strong>kekasihku</strong>.
              Dia memiliki cara pandang yang begitu lembut terhadap hal-hal kecil di sekitarnya.
              Setiap kali kami berjalan sore dan melewati pekarangan rumah orang atau pedagang bunga di tepi jalan,
              langkahnya selalu terhenti. Matanya berbinar hangat dan senyumnya merekah setiap kali melihat
              kuntum bunga yang sedang mekar sempurna.
            </p>

            {/* Romantic Blockquote Sesuai PRD */}
            <blockquote className="story-quote my-6">
              "Awalnya aku hanya ingin memahami hal-hal yang membuat pacarku tersenyum.
              Tanpa sadar, kini setiap kali aku melihat bunga yang mekar, aku tidak hanya
              melihat keindahan botani—aku melihat pengingat tentang ketulusan dan rasa sayangku padanya."
            </blockquote>

            <p>
              Dari kebiasaan diam-diam mencari tahu jenis bunga apa yang paling ia sukai saat hari ulang tahunnya,
              mendengarkan ceritanya tentang mengapa ia menyukai aroma mawar dan warna putih anggrek, hingga
              menemaninya merawat pot-pot tanaman kecil di akhir pekan—rasa penasaran itu bermetamorfosis menjadi kekaguman.
            </p>

            <p>
              Aku mulai membaca buku-buku botani kuno, menelusuri bagaimana sekuntum mawar Damask menempuh ribuan kilometer
              di Jalur Sutra, atau bagaimana edelweis mampu bertahan di tengah kawah dingin pegunungan Jawa.
              Setiap nama ilmiah, setiap era sejarah penemuan, dan setiap adaptasi unik tanaman bunga menjadi cerita
              yang ingin kusampaikan padanya di setiap perjalanan kami.
            </p>

            <p>
              Website <strong>FlorisaStoria</strong> ini adalah ruang persembahan kecilku—<strong>Fidyah Ayu Damayanti</strong>—sebagai perpaduan antara
              kekagumanku pada keajaiban sains botani bumi dan rasa terima kasihku yang terdalam kepada sosok yang
              mengajariku cara melihat keindahan hidup dengan hati yang lebih tenang.
            </p>
          </div>

          {/* Kolom Kanan: Kartu Filosofi Hubungan & Bunga */}
          <aside className="lg:col-span-5 space-y-4">
            <div
              className="p-6 rounded-2xl border space-y-4"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-border-subtle)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="p-2.5 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(232, 93, 117, 0.15)',
                    color: 'var(--color-accent-warm)',
                  }}
                  aria-hidden="true"
                >
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ color: 'var(--color-text-primary)' }}>
                    Pelajaran Cinta dari Kelopak Bunga
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                    Tiga renungan yang kupelajari bersamanya
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {STORY_PHILOSOPHIES.map((item, index) => {
                  const getIcon = () => {
                    if (item.icon === 'compass') return <Compass className="w-4 h-4" />;
                    if (item.icon === 'hourglass') return <Hourglass className="w-4 h-4" />;
                    return <Heart className="w-4 h-4 fill-current" />;
                  };

                  return (
                    <div
                      key={index}
                      className="p-3.5 rounded-xl border text-sm space-y-1 transition-all hover:translate-x-1"
                      style={{
                        backgroundColor: 'var(--color-bg-surface)',
                        borderColor: 'var(--color-border-subtle)',
                      }}
                    >
                      <div className="flex items-center gap-2 font-semibold text-xs" style={{ color: 'var(--color-accent-warm)' }}>
                        {getIcon()}
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div
                className="pt-3 border-t text-center space-y-1"
                style={{ borderColor: 'var(--color-border-subtle)' }}
              >
                <p className="text-xs italic" style={{ color: 'var(--color-text-secondary)' }}>
                  "Untuk seseorang yang selalu menjadi musim semi di setiap langkahku."
                </p>
                <p className="text-[11px] font-semibold" style={{ color: 'var(--color-accent-warm)' }}>
                  — Fidyah Ayu Damayanti
                </p>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </section>
  );
};
