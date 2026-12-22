'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { API_URL } from '@/lib/api';
import { SERVICE_PATH_BY_ID } from '@/lib/services';

type Service = {
  id: number;
  title: string;
  priceFrom: number;
  priceTo: number;
  unit: string;
  image: string;
};

const fallbackServices: Service[] = [
  { id: 1, title: 'Gilam yuvish',             priceFrom: 12000, priceTo: 15000,  unit: '1 kv.m', image: '/img/Gilam1.webp' },
  { id: 2, title: 'Yumshoq mebel va stullar', priceFrom: 30000, priceTo: 120000, unit: 'dona',   image: '/img/Divan.webp' },
  { id: 3, title: 'Korpacha',                 priceFrom: 50000, priceTo: 80000,  unit: 'dona',   image: '/img/Korpacha.webp' },
  { id: 4, title: 'Burchatka',                priceFrom: 15000, priceTo: 30000,  unit: 'dona',   image: '/img/Burchatka.webp' },
];

const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const FeatureSection = () => {
  const [services, setServices] = useState<Service[]>(fallbackServices);

  useEffect(() => {
    fetch(`${API_URL}/api/services`, { signal: AbortSignal.timeout(2000) })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(j => {
        if (j.success && j.data?.length) {
          // eski .svg yo'llar o'chirilgan — kelgan ma'lumotni .webp'ga normallashtiramiz
          const data: Service[] = j.data.map((s: Service) => ({
            ...s,
            image: s.image?.replace(/\/img\/(.+)\.svg$/i, '/img/$1.webp') ?? s.image,
          }));
          setServices(data);
        }
      })
      .catch(() => {});
  }, []);

  const scroll = (_dir: 'left' | 'right') => {};

  return (
    <section id="services" className="w-full bg-white py-10 md:py-14">
      <div className="max-w-screen-xl mx-auto px-6 md:px-16 lg:px-24">

        {/* Sarlavha */}
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-black text-center mb-8 md:mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Xizmatlar
        </motion.h2>

        {/* Scroll wrapper */}
        <div className="relative">

          {/* Kartalar — horizontal scroll, snap */}
          <div
            className="hide-scrollbar flex gap-5 overflow-x-auto"
            style={{
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                className="relative flex-shrink-0 rounded-3xl overflow-hidden bg-white shadow-sm group"
                style={{
                  /* Mobil: 85vw, Desktop: aynan 2 karta sig'sin */
                  width: 'clamp(260px, 85vw, calc(50% - 10px))',
                  scrollSnapAlign: 'start',
                }}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {/* Rasm */}
                <div className="relative w-full overflow-hidden" style={{ height: '280px' }}>
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-400"
                  />
                </div>

                {/* Yashil bar */}
                <div className="bg-[#3a7d1e] px-4 py-3 md:px-6 md:py-4 flex items-center justify-between gap-2 md:gap-4">
                  {/* after:inset-0 makes the whole card clickable */}
                  <Link
                    href={SERVICE_PATH_BY_ID[s.id] ?? '/#services'}
                    className="text-white font-bold text-sm md:text-lg leading-tight min-w-0 truncate after:absolute after:inset-0"
                  >
                    {s.title}
                  </Link>
                  <div className="w-px h-5 md:h-6 bg-white/40 flex-shrink-0" />
                  <span className="text-white/90 text-xs md:text-base whitespace-nowrap flex-shrink-0">
                    {fmt(s.priceFrom)}~{fmt(s.priceTo)} so&apos;m
                  </span>
                </div>
              </motion.div>
            ))}

            {/* O'ng padding spacer */}
            <div className="flex-shrink-0 w-1" />
          </div>
        </div>

      </div>
    </section>
  );
};
