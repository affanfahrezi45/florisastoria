/**
 * @file AboutLoveStorySection.tsx
 * Fitur Utama (Bobot Terbesar): Cerita Personal & Histori Menyukai Bunga
 */

import React from 'react';
import { STORY_PHILOSOPHIES } from '../constants/flowerCatalogData';

export const AboutLoveStorySection: React.FC = () => {
  return (
    <section id="about" aria-labelledby="heading-about" className="space-y-10">
      <article
        className="relative overflow-hidden rounded-3xl border p-8 md:p-14 shadow-sm"
        style={{
          backgroundColor: 'var(--color-bg-surface)',
          borderColor: 'var(--color-border-subtle)',
        }}
      >
        <header className="space-y-3 mb-8 pb-6 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--color-accent-warm)' }}
          >
            Tentang Penulis & Histori
          </p>

          <h2
            id="heading-about"
            className="text-3xl sm:text-4xl font-bold leading-tight"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Bagaimana Aku Mulai Menyukai Bunga
          </h2>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Catatan pribadi tentang perubahan cara pandangku terhadap bunga dari waktu ke waktu.
          </p>
        </header>

        {/* Kartu Profil Penulis */}
        <div
          className="mb-10 p-6 sm:p-8 rounded-3xl border shadow-sm"
          style={{
            backgroundColor: 'var(--color-bg-primary)',
            borderColor: 'var(--color-border-subtle)',
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="shrink-0">
              <div
                className="w-36 h-48 sm:w-44 sm:h-56 rounded-2xl overflow-hidden shadow-md border-2"
                style={{ borderColor: 'var(--color-accent-warm)' }}
              >
                <img
                  src="/images/profile/fidyah-ayu-damayanti.jpg"
                  alt="Foto profil Fidyah Ayu Damayanti"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            <div className="space-y-3 text-center md:text-left flex-1">
              <span
                className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(232, 93, 117, 0.12)',
                  color: 'var(--color-accent-warm)',
                }}
              >
                Penulis FlorisaStoria
              </span>

              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold font-serif"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  Fidyah Ayu Damayanti
                </h3>
                <p className="text-xs sm:text-sm font-medium mt-1" style={{ color: 'var(--color-accent-warm)' }}>
                  Pemilik & Penulis Catatan Bunga
                </p>
              </div>

              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Halo! Aku <strong>Fidyah Ayu Damayanti</strong>, pemilik dan penulis di balik{' '}
                <strong>FlorisaStoria</strong>. Website ini kubuat untuk menceritakan perjalanan
                pribadiku mengenal dan menyukai bunga bersama sang kekasih.
              </p>
            </div>
          </div>
        </div>

        {/* Cerita Utama (Porsi Ruang Paling Besar) & List Pendukung */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5 leading-relaxed text-base" style={{ color: 'var(--color-text-secondary)' }}>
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

            <blockquote className="story-quote my-6">
              &ldquo;Awalnya aku hanya ingin memahami hal-hal yang membuat pacarku tersenyum.
              Tanpa sadar, kini setiap kali aku melihat bunga yang mekar, aku tidak hanya
              melihat keindahan tanaman—aku melihat pengingat tentang ketulusan dan rasa sayangku padanya.&rdquo;
            </blockquote>

            <p>
              Dari kebiasaan diam-diam mencari tahu jenis bunga apa yang paling ia sukai saat hari ulang tahunnya,
              mendengarkan ceritanya tentang mengapa ia menyukai aroma mawar dan warna putih anggrek, hingga
              menemaninya merawat pot-pot tanaman kecil di akhir pekan—rasa penasaran itu berubah menjadi kekaguman.
            </p>

            <p>
              Aku mulai membaca catatan asal-usul bunga, menelusuri bagaimana mawar Damask berasal dari Persia
              atau bagaimana edelweis mampu bertahan di tengah kawah dingin pegunungan Jawa.
              Semua catatan itu lalu kukumpulkan di sini bersama daftar bunga yang paling kusuka.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div
              className="p-6 rounded-2xl border space-y-4"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-border-subtle)',
              }}
            >
              <div>
                <h3 className="font-bold text-base" style={{ color: 'var(--color-text-primary)' }}>
                  Hal yang Kupelajari dari Bunga
                </h3>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
                  Tiga catatan yang kupelajari bersamanya
                </p>
              </div>

              <ul className="space-y-4 list-none">
                {STORY_PHILOSOPHIES.map((item, index) => (
                  <li
                    key={index}
                    className="pt-3 border-t space-y-1"
                    style={{ borderColor: 'var(--color-border-subtle)' }}
                  >
                    <h4 className="font-semibold text-xs" style={{ color: 'var(--color-accent-warm)' }}>
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </section>
  );
};
