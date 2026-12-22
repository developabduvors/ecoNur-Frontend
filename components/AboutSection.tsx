import Image from 'next/image';
import Link from 'next/link';

export const AboutSection = () => (
  <section id="about-us" className="w-full bg-white py-10 md:py-16">
    <div className="max-w-screen-xl mx-auto px-6 md:px-16 lg:px-24">

      <div className="w-full bg-[#e8e8e8] rounded-3xl overflow-hidden
                      flex flex-col md:flex-row md:items-stretch">

        {/* Chap: matn */}
        <div className="flex flex-col justify-center gap-5 flex-1
                        px-6 py-8 md:px-12 md:py-14 lg:px-16 lg:py-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-black leading-tight">
            Biz haqimizda
          </h2>
          <p className="text-xl md:text-2xl lg:text-[1.7rem] text-gray-700 leading-relaxed">
            <span className="text-[#3a7d1e] font-bold underline underline-offset-4">
              Eco Nur
            </span>
            {' '}— Toshkentda gilam yuvish, mebel tozalash va professional klining
            xizmatlari. 7+ yillik tajriba, 3000 ga yaqin mamnun mijoz.
          </p>
          <p className="text-base md:text-lg text-gray-700">
            <Link href="/gilam-yuvish" className="text-[#3a7d1e] font-semibold hover:underline">
              Gilam yuvish narxi va jarayoni
            </Link>
            {' · '}
            <Link href="/baholar" className="text-[#3a7d1e] font-semibold hover:underline">
              Mijozlar sharhlari
            </Link>
          </p>
        </div>

        {/* O'ng / pastki: rasm */}
        <div className="relative flex-shrink-0
                        w-full aspect-[16/9] md:aspect-auto
                        md:w-[320px] md:h-auto
                        lg:w-[400px]">
          <Image
            src="/img/Rectangle 30.webp"
            alt="Toshkentda professional gilam yuvish xizmati — Eco Nur"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

      </div>
    </div>
  </section>
);
