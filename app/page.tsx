"use client";

import { useState, ReactNode } from "react";

import {
  Wifi,
  Car,
  ShieldCheck,
  CookingPot,
  Droplets,
  Sparkles,
  Fan,
  Snowflake,
  MapPin,
  ExternalLink 
} from "lucide-react";

export default function landingPage() {
  return (
    <div className="bg-[#F8F7F5] text-[#2B2B2B]">
      <Navbar />
      <Hero />
      <RoomTypes />
      <Facilities />
      <Location />
      <Footer />
    </div>
  );
}

// function scrollToId(id: string) {
//   const element = document.getElementById(id);
//   if (!element) return;

//   const yOffset = -80;
//   const y =
//     element.getBoundingClientRect().top +
//     window.pageYOffset +
//     yOffset;

//   window.scrollTo({
//     top: y,
//     behavior: "smooth",
//   });
// }

function scrollToId(id: string) {
  const element = document.getElementById(id);
  const header = document.querySelector("header");

  if (!element) return;

  const headerHeight = header?.offsetHeight ?? 0;
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  const offsetPosition = elementPosition - headerHeight - 8;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
}

// function Navbar() {
//   return (
//     <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-[#E5E0DA]">
//       <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
//         <h1 className="font-bold text-xl text-[#F97316]">DKOSTTUBAN</h1>

//         <nav className="hidden md:flex gap-6 text-sm text-gray-600">
//           <button onClick={() => scrollToId("beranda")} className="hover:text-black">
//             Beranda
//           </button>
//           <button onClick={() => scrollToId("kamar")} className="hover:text-black">
//             Tipe Kamar
//           </button>
//           <button onClick={() => scrollToId("fasilitas")} className="hover:text-black">
//             Fasilitas
//           </button>
//           <button onClick={() => scrollToId("lokasi")} className="hover:text-black">
//             Lokasi
//           </button>
//         </nav>

//         <button className="bg-[#F97316] text-white px-5 py-2 rounded-full text-sm hover:bg-orange-600 transition">
//           Booking Sekarang!
//         </button>
//       </div>
//     </header>
//   );
// }

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItem =
    "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg text-left";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-[#E5E0DA]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <h1 className="font-bold text-xl text-[#F97316]">DKOSTTUBAN</h1>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <button onClick={() => scrollToId("beranda")} className="hover:text-black">
            Beranda
          </button>
          <button onClick={() => scrollToId("kamar")} className="hover:text-black">
            Tipe Kamar
          </button>
          <button onClick={() => scrollToId("fasilitas")} className="hover:text-black">
            Fasilitas
          </button>
          <button onClick={() => scrollToId("lokasi")} className="hover:text-black">
            Lokasi
          </button>

          <a
            href="https://wa.me/6282139266360"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 bg-[#F97316] text-white px-5 py-2 rounded-full text-sm hover:bg-orange-600 transition"
          >
            Booking Sekarang!
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                open
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#E5E0DA]">
          <nav className="max-w-7xl mx-auto px-6 py-4 space-y-2">
            <button onClick={() => { scrollToId("beranda"); setOpen(false); }} className={navItem}>
              Beranda
            </button>
            <button onClick={() => { scrollToId("kamar"); setOpen(false); }} className={navItem}>
              Tipe Kamar
            </button>
            <button onClick={() => { scrollToId("fasilitas"); setOpen(false); }} className={navItem}>
              Fasilitas
            </button>
            <button onClick={() => { scrollToId("lokasi"); setOpen(false); }} className={navItem}>
              Lokasi
            </button>

            <a
              href="https://wa.me/6282139266360"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-1/2 bg-[#F97316] text-white text-center px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition block"
            >
              Booking Sekarang!
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="beranda" className="relative scroll-mt-20">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
        className="w-full h-[70vh] object-cover"
        alt="Kost"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h2 className="text-4xl md:text-6xl font-semibold mb-4">
            Kost Nyaman di Kota Tuban
          </h2>
          <p className="max-w-xl text-lg leading-snug md:leading-normal mb-6">
            Harian • Mingguan • Bulanan
            <br className="block md:hidden" />
            <span className="hidden md:inline"> — </span>
            Bersih, Aman, dan Fasilitas Lengkap.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-full font-medium">
              Pesan Sekarang
            </button>
            <button className="border border-white px-6 py-3 rounded-full">
              Lihat Kamar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoomTypes() {
  return (
    <section id="kamar" className="py-20 max-w-7xl mx-auto px-6 scroll-mt-20">
      <h3 className="text-3xl font-semibold mb-12">
        Pilihan Tipe Kamar
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <RoomCard
          title="Type A – Best Seller"
          badge="Best Seller"
          image="https://images.unsplash.com/photo-1586105251261-72a756497a11"
          features={[
            "Kamar 4x4",
            "Spring Bed King Size + Sprei",
            "Meja Belajar (2 Kursi + 1 Meja)",
            "Lemari Pakaian (Include Kaca)",
            "Kipas Angin",
            "Gantungan Baju",
            "KM Dalam (WC Duduk)",
          ]}
        />

        <RoomCard
          title="Type B"
          image="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf"
          features={[
            "Kamar 4x4",
            "Spring Bed King Size + Sprei",
            "Meja Belajar",
            "Lemari Pakaian",
            "Kipas Angin",
            "KM Dalam (WC Jongkok)",
          ]}
        />

        <RoomCard
          title="Type C – Exclusive"
          badge="Exclusive"
          image="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
          features={[
            "Kamar 4x4",
            "Spring Bed King Size + Sprei",
            "Meja Belajar Set",
            "Lemari Pakaian",
            "AC",
            "Kulkas Mini",
            "KM Dalam (Bak Mandi Granit)",
          ]}
        />
      </div>
    </section>
  );
}

type RoomCardProps = {
  title: string;
  image: string;
  features: string[];
  badge?: string;
};

function RoomCard({ title, image, features, badge }: RoomCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5E0DA] scroll-mt-20">
      <div className="relative">
        <img src={image} className="h-48 w-full object-cover" alt={title} />
        {badge && (
          <span className="absolute top-4 left-4 bg-[#F97316] text-white text-xs px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>

      <div className="p-6">
        <h4 className="font-semibold mb-3">{title}</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          {features.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Facilities() {
  return (
    <section id="fasilitas" className="bg-white py-20 border-t border-[#E5E0DA] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-semibold mb-12">
          Fasilitas Umum
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <Facility icon={<Wifi />} label="WiFi 80 Mbps" />
          <Facility icon={<Car />} label="Parkir Motor & Mobil" />
          <Facility icon={<ShieldCheck />} label="CCTV 24 Jam" />
          <Facility icon={<Fan />} label="Akses 24 Jam" />
          <Facility icon={<CookingPot />} label="Dapur Umum" />
          <Facility icon={<Droplets />} label="Area Cuci & Jemur" />
          <Facility icon={<Sparkles />} label="Kebersihan Harian" />
          <Facility icon={<Snowflake />} label="AC (Tipe C)" />
        </div>
      </div>
    </section>
  );
}

type FacilityProps = {
  icon: ReactNode;
  label: string;
};

function Facility({ icon, label }: FacilityProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="p-4 rounded-full bg-[#F97316]/10 text-[#F97316]">
        {icon}
      </div>
      <p className="text-sm">{label}</p>
    </div>
  );
}

function Location() {
  return (
    <section id="lokasi" className="py-20 max-w-7xl mx-auto px-6 scroll-mt-20">
      <h3 className="text-3xl font-semibold mb-2 text-[#2B2B2B]">
        Lokasi
      </h3>
      {/* <p className="mb-6 text-gray-600">
        Tuban Kota, Jawa Timur
      </p> */}

      <a
        href="https://maps.app.goo.gl/DoeF4JQ18Yxm24po6"
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
      >
        <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-[#E5E0DA] shadow-sm">
          <iframe
            title="Lokasi DKOSTTUBAN"
            src="https://www.google.com/maps?q=-6.905174833298677,112.05251113482036&z=16&output=embed"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-200 flex items-end justify-end p-4">
            <div className="bg-white px-4 py-2 rounded-full flex items-center gap-2 text-sm shadow">
              <MapPin className="w-4 h-4 text-[#F97316]" />
              <span>Buka di Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2B2B2B] text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h4 className="font-semibold text-lg">DKOSTTUBAN</h4>
          <p className="text-sm text-gray-400">
            Tuban Kota, Jawa Timur
          </p>
        </div>
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} DKOSTTUBAN
        </p>
      </div>
    </footer>
  );
}
