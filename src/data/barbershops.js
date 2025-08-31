// File: src/data/barbershops.js

export const barberServices = [
  "Potong Rambut",
  "Cukur Rambut",
  "Pewarnaan Rambut",
  "Pijat",
  "Facial",
  "Keramas",
  "Styling",
  "Trimming Jenggot",
  "Smoothing",
  "Rebonding",
  "Hair Spa",
  "Creambath",
  "Masker Rambut",
  "Pedicure",
  "Manicure",
];

// Menghapus barberPromotions karena tidak diperlukan

// export const barbershops = [
//   {
//     id: 1,
//     name: "Palu Premium Barber",
//     lat: -0.8943,
//     lng: 119.8752,
//     address: "Jl. Sisingamangaraja No. 45, Palu",
//     rating: 4.8,
//     reviews: 124,
//     status: "Buka",
//     operationalHours: "08:00 - 21:00",
//     priceRange: [35000, 150000],
//     services: ["Potong Rambut", "Cukur Rambut", "Pewarnaan Rambut", "Pijat", "Trimming Jenggot", "Creambath"],
//     // Menghapus promotions
//     phone: "+628123456789",
//     website: "https://palu-premium-barber.com",
//     images: ["/images/barbershop-1-1.jpg", "/images/barbershop-1-2.jpg", "/images/barbershop-1-3.jpg"],
//     density: "ramai", // ramai, sedang, sepi
//     busyHours: ["16:00-19:00", "10:00-12:00"] // Jam sibuk
//   },
//   // Data lainnya juga diperbarui dengan menghapus promotions dan menambahkan density & busyHours
//   // ...
// ];
// File: src/data/barbershops.js

// File: src/data/barbershops.js

export const barberFacilities = [
  "AC",
  "Free WiFi",
  "Parkir Luas",
  "TV",
  "Minuman Gratis",
  "Ruang Tunggu Nyaman",
  "Toilet Bersih",
  "Musik",
  "Majalah",
  "Konsultasi Gratis",
];

export const barbershops = [
  {
    id: 1,
    name: "D'premium Barber",
    lat: -0.8756011326177121, // dummy (koordinat tidak ada di data asli)
    lng: 119.87709964567671, // dummy
    address:
      "Jl. Hang Tuah No.58, Talise, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94118",
    rating: 4.8,
    reviews: 4,
    status: "Buka", // sesuai data Google Maps "Buka sekarang"
    operationalDays: "Setiap Hari",
    operationalHours: "00:00 - 09:00, 10:00 - 00:00 (Hampir 24 jam)",
    priceRange: [15000, 25000], // dummy
    services: [
      "Potong Rambut",
      "Cukur Rambut",
      "Pijat (Request)",
      "Pomade",
      "Cuci",
    ],
    facilities: ["TV, Colokan"], // dummy
    phone: "082291616556",
    website:
      "https://www.instagram.com/dpremium_barber?utm_source=ig_web_button_share_sheet&igsh=MWp5YjhxOWYwejR5bA==",
    images: [
      "/images/barbershop-6-1.jpg",
      "/images/barbershop-6-2.jpg",
      "/images/barbershop-6-3.jpg",
    ], // dummy
    density: "", // dummy
    busyHours: [""], // dummy
  },

  {
    id: 2,
    name: "Barber Boy Premium",
    lat: -0.8969709710559881,
    lng: 119.87619279974794,
    address:
      "Jl. Moh. Hatta No.3, Lolu Utara, Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94111",
    rating: 4.5,
    reviews: 433,
    status: "Buka",
    operationalDays: "Setiap Hari",
    operationalHours: "09:00 - 22:00",
    priceRange: [35000, 200000],
    services: [
      "Hair Cut",
      "Coloring",
      "Hair Care",
      "Highlight",
      "Complete Hair Cut",
      "Smoothing",
      "Junior Hair Cut",
      "Toning",
      "Creambath",
    ],
    facilities: [
      "AC",
      "Ruang Tunggu Nyaman",
      "Toilet Bersih",
      "Parkir Luas",
      "Musik",
    ],
    phone: "+6285960040053",
    website:
      "https://www.instagram.com/barberboypalu?utm_source=ig_web_button_share_sheet&igsh=MWpjaHJweGhjdGR2NQ==", // sesuai data asli
    images: [
      "/images/barbershop-7-1.jpg",
      "/images/barbershop-7-2.jpg",
      "/images/barbershop-7-3.jpg",
    ], // dummy
    density: "",
    busyHours: ["09:00-13:00", "19:00-21:00"],
  },

  {
    id: 3,
    name: "Kingsman Barbershop PREMIERE",
    lat: -0.8936158766186059,
    lng: 119.87341273928061,
    address:
      "Jl. Pemuda No.19, Besusu Tengah, Kota Palu, Sulawesi Tengah 94111",
    rating: 4.7,
    reviews: 105,
    status: "Buka",
    operationalDays: "Setiap Hari",
    operationalHours: "11:00 - 22:00",
    priceRange: [20000, 100000],
    services: [
      "Basic Cut",
      "Premiere Cut",
      "Shaving",
      "Hair Coloring",
      "Styling",
    ],
    facilities: [
      "AC",
      "Free WiFi",
      "Parkir Luas",
      "Pomade",
      "Ruang Tunggu Nyaman",
      "Toilet Bersih",
    ],
    phone: "+6285121217208",
    website:
      "https://www.instagram.com/kingsmanbarbershop.palu?utm_source=ig_web_button_share_sheet&igsh=MmFrZDg5cTZ6ZzRl",
    images: [
      "/images/barbershop-8-1.jpg",
      "/images/barbershop-8-2.jpg",
      "/images/barbershop-8-3.jpg",
    ], // dummy
    density: "", // dummy
    busyHours: [""], // dummy
  },

  // {
  //   id: 4,
  //   name: "HR2S Barbershop",
  //   lat: -0.8377580894007624,
  //   lng: 119.88387502022792,
  //   address:
  //     "Jl. RE Martadinata, Tondo, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94148",
  //   rating: 5.0,
  //   reviews: 27,
  //   status: "Buka",
  //   operationalDays: "Setiap Hari",
  //   operationalHours: "12:00 - 21:00",
  //   priceRange: [35000, 70000],
  //   services: [
  //     "Potong Rambut",
  //     "Cukur Rambut",
  //     "Pewarnaan Rambut",
  //     "Pijat",
  //     "Trimming Jenggot",
  //   ],
  //   facilities: ["AC", "Parkir Luas", "Minuman Gratis"],
  //   phone: "+6285399996778",
  //   website: "-",
  //   images: [
  //     "/images/barbershop-9-1.jpg",
  //     "/images/barbershop-9-2.jpg",
  //     "/images/barbershop-9-3.jpg",
  //   ],
  //   density: "ramai",
  //   busyHours: ["14:00-16:00", "19:00-21:00"],
  // },
  {
    id: 5,
    name: "Bagoes Barbershop",
    lat: -0.8978372037633088,
    lng: 119.89287965137449,
    address: "Jl. Veteran No. 119 Palu",
    rating: 4.6,
    reviews: 206,
    status: "Buka",
    operationalDays: "Senin - Minggu",
    operationalHours: "10:00 - 21:00",
    priceRange: [35000, 70000],
    services: [
      "Potong Rambut",
      "Pewarnaan Rambut",
      "Pijat",
      "Trimming Jenggot",
    ],
    facilities: ["AC", "Free WiFi", "TV", "Minuman Gratis"],
    phone: "+6285240003131",
    website: "-",
    images: [
      "/images/barbershop-10-1.jpg",
      "/images/barbershop-10-2.jpg",
      "/images/barbershop-10-3.jpg",
    ],
    density: "sedang",
    busyHours: ["11:00-13:00", "17:00-19:00"],
  },
  {
    id: 6,
    name: "Bento Barbershop Palu",
    lat: -0.9389033345356071,
    lng: 119.90221814130427,
    address:
      "Jl. Dewi Sartika No.120, Palu Sulawesi Tengah Sebelum SPBU, Palu 94231",
    rating: 4.3,
    reviews: 101,
    status: "Buka",
    operationalDays: "Senin - Sabtu",
    operationalHours: "09:00 - 21:00",
    priceRange: [35000, 70000],
    services: ["Haircut", "Coloring", "Hair Product"],
    facilities: ["AC", "Parkir Luas", "Ruang Tunggu Nyaman"],
    phone: "+6282346988591",
    website: "-",
    images: [
      "/images/barbershop-11-1.jpg",
      "/images/barbershop-11-2.jpg",
      "/images/barbershop-11-3.jpg",
    ],
    density: "sepi",
    busyHours: ["10:00-12:00", "18:00-20:00"],
  },
  {
    id: 7,
    name: "Aci Barbershop",
    lat: -0.891234,
    lng: 119.873456,
    address:
      "Jl. Masjid Raya, Lolu Utara, Kec. Palu Selatan, Kota Palu, Sulawesi Tengah 94111",
    rating: 4.8,
    reviews: 15,
    status: "Buka",
    operationalDays: "Setiap Hari",
    operationalHours: "10:00 - 22:00",
    priceRange: [30000, 70000],
    services: ["Potong Rambut", "Cukur Rambut", "Trimming Jenggot"],
    facilities: ["AC", "Free WiFi", "Minuman Gratis", "Musik"],
    phone: "+6281245523663",
    website: "-",
    images: [
      "/images/barbershop-aci-1.jpg",
      "/images/barbershop-aci-2.jpg",
      "/images/barbershop-aci-3.jpg",
    ],
    density: "sedang",
    busyHours: ["12:00-15:00", "17:00-19:00"],
  },
  {
    id: 8,
    name: "Fauzan Barbershop",
    lat: -0.915432,
    lng: 119.859876,
    address:
      "Jl. Tavanjuka Permai No.14, Palupi, Kec. Tatanga, Kota Palu, Sulawesi Tengah 94111",
    rating: 4.6,
    reviews: 59,
    status: "Buka",
    operationalDays: "Senin - Minggu",
    operationalHours: "09:00 - 21:00",
    priceRange: [30000, 70000],
    services: [
      "Potong Rambut",
      "Cukur Rambut",
      "Pijat Kepala",
      "Trimming Jenggot",
    ],
    facilities: ["AC", "Parkir Luas", "TV", "Minuman Gratis", "Majalah"],
    phone: "+6282194123899",
    website: "https://instagram.com",
    images: [
      "/images/barbershop-fauzan-1.jpg",
      "/images/barbershop-fauzan-2.jpg",
      "/images/barbershop-fauzan-3.jpg",
    ],
    density: "sedang",
    busyHours: ["12:00-15:00", "18:00-20:00"],
  },
  {
  id: 9,
  name: "Galata Barbershop",
  lat: -0.933524, // dummy (Kabonena area)
  lng: 119.852143, // dummy
  address: "Jl. Munif Rahman 2, Kabonena, Kec. Ulujadi, Kota Palu, Sulawesi Tengah 94221",
  rating: 5.0,
  reviews: 3,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "11:00 - 20:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC"], // dummy
  phone: "+6285398882826",
  website: "",
  images: ["/images/barbershop-14-1.jpg"],
  density: "",
  busyHours: ["16:00-18:00"] // dummy
},

// Klasik Barbershop Palu
{
  id: 10,
  name: "Klasik Barbershop Palu",
  lat: -0.891423, // dummy (Baru area)
  lng: 119.859713, // dummy
  address: "Jl. Imam Bonjol, Baru, Kec. Palu Bar., Kota Palu, Sulawesi Tengah 94221",
  rating: 4.6,
  reviews: 140,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00 (Sabtu-Minggu: 11:00 - 22:00)",
  priceRange: [30000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling", "Trimming Jenggot"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir"], // dummy
  phone: "+6281333319955",
  website: "",
  images: ["/images/barbershop-15-1.jpg"],
  density: "",
  busyHours: ["18:00-21:00"] // dummy
}
];
