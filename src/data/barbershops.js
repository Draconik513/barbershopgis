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
//   lat: -0.877531, // dummy (Tondo area)
//   lng: 119.909837, // dummy
//   address: "Jl. RE Martadinata, Tondo, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94148",
//   rating: 5.0,
//   reviews: 27,
//   status: "Sebentar lagi tutup",
//   operationalDays: "Setiap Hari",
//   operationalHours: "00:00 - 09:00, 11:00 - 00:00 (Jumat: 00:00 - 09:00, 13:30 - 00:00)",
//   priceRange: [30000, 100000], // dummy
//   services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
//   facilities: ["AC", "Parkir", "Free WiFi"], // dummy
//   phone: "+6285399996778",
//   website: "",
//   images: ["/images/barbershop-9-1.jpg"],
//   density: "",
//   busyHours: ["18:00-21:00"] // dummy
// },

// Bagoes Barbershop Palu
{
  id: 5,
  name: "Bagoes Barbershop Palu",
  lat: -0.897869386305888, 
  lng: 119.89292256493066, 
  address: "Jl. Veteran No.70, Tanamodindi, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94111",
  rating: 4.6,
  reviews: 206,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 21:00",
  priceRange: [35000, 45000], // dummy
  services: ["Gunting", "Cuci Rambut", "Hairtonic","Hairtonic","Pomade ","Handuk Panas","Pijat Kepala","Hairtonic"], 
  facilities: ["AC", "Free WiFi", "Ruang Tunggu Nyaman", "TV", "Musik"], 
  phone: "085240003131",
  website: "https://www.instagram.com/bagoes_barbershop?utm_source=ig_web_button_share_sheet&igsh=dDc4MzAxYWdkbDVm", 
  images: ["/images/barbershop-10-1.jpg"],
  density: "",
  busyHours: [""] 
},

// Bento Barbershop Palu
{
  id: 6,
  name: "Bento Barbershop Palu",
  lat: -0.933214, // dummy (Petobo area)
  lng: 119.884125, // dummy
  address: "Sebelum SPBU-UTARA, Jl. Dewi Sartika No.120, Petobo, Palu Selatan, Kota Palu, Sulawesi Tengah 94231",
  rating: 4.3,
  reviews: 101,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "09:00 - 21:00",
  priceRange: [25000, 100000], // dummy
  services: ["Pewarnaan Rambut", "Cukur Rambut", "Pomade"], // dummy
  facilities: ["Kipas Angin", "TV", "Musik"], // dummy
  phone: "082346988591",
  website: "https://bento.setmore.com",
  images: ["/images/barbershop-11-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// Aci Barbershop
{
  id: 7,
  name: "Aci Barbershop",
  lat: -0.896452, // dummy (Lolu Utara area)
  lng: 119.872643, // dummy
  address: "Jl. Masjid Raya, Lolu Utara, Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.8,
  reviews: 15,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "09:00 - 22:00 (Minggu & Senin: 09:00 - 21:30)",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Free WiFi"], // dummy
  phone: "+6281245523663",
  website: "",
  images: ["/images/barbershop-12-1.jpg"],
  density: "",
  busyHours: ["15:00-18:00"] // dummy
},

// Fauzan Barbershop
{
  id: 8,
  name: "Fauzan Barbershop",
  lat: -0.940134, // dummy (Palupi area)
  lng: 119.868415, // dummy
  address: "Jl. Tavanjuka Permai No.14, Palupi, Kec. Tatanga, Kota Palu, Sulawesi Tengah 94111",
  rating: 4.6,
  reviews: 59,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 21:00",
  priceRange: [25000, 90000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Facial"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6282194123899",
  website: "https://instagram.com",
  images: ["/images/barbershop-13-1.jpg"],
  density: "",
  busyHours: ["17:00-19:00"] // dummy
},

// Galata Barbershop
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
},

// Pulcher Barbershop Palu
{
  id: 11,
  name: "Pulcher Barbershop Palu",
  lat: -0.903122, // dummy (Lolu Selatan area)
  lng: 119.870456, // dummy
  address: "Jl. R.A. Kartini No.61, Lolu Sel., Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.5,
  reviews: 191,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00 (Minggu: 10:00 - 20:00)",
  priceRange: [30000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling", "Hair Coloring"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir"], // dummy
  phone: "+6281341099769",
  website: "shedul.com",
  images: ["/images/barbershop-16-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// Barbershop Mastercut
{
  id: 12,
  name: "Barbershop Mastercut",
  lat: -0.874982, // dummy (Talise area)
  lng: 119.884732, // dummy
  address: "Jl. Tombolotutu Atas, Talise, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94111",
  rating: 5.0,
  reviews: 12,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00 (Rabu: 10:00 - 20:00)",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6282195369896",
  website: "",
  images: ["/images/barbershop-17-1.jpg"],
  density: "",
  busyHours: ["16:00-19:00"] // dummy
},

// Kabilasa Barbershop
{
  id: 13,
  name: "Kabilasa Barbershop",
  lat: -0.914285, // dummy (Tanamodindi area)
  lng: 119.867213, // dummy
  address: "Jl. Merpati No.1, Tanamodindi, Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94118",
  rating: 4.5,
  reviews: 105,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 21:00",
  priceRange: [30000, 110000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-18-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// Mr. Ok Barbershop
{
  id: 14,
  name: "Mr. Ok Barbershop",
  lat: -0.902818, // dummy (Lolu Selatan area)
  lng: 119.873511, // dummy
  address: "Jl. Tj. Pesik No.20, Lolu Sel., Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.4,
  reviews: 67,
  status: "Segera Buka ⋅ 09:00",
  operationalDays: "Setiap Hari",
  operationalHours: "09:00 - 22:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6281527150008",
  website: "instagram.com",
  images: ["/images/barbershop-19-1.jpg"],
  density: "",
  busyHours: ["15:00-18:00"] // dummy
},

// Spartan Cut
{
  id: 15,
  name: "Spartan Cut",
  lat: -0.870982, // dummy (Tondo area)
  lng: 119.908245, // dummy
  address: "Jl. Roviga No.17, Tondo, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.9,
  reviews: 17,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:00 - 22:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir"], // dummy
  phone: "+6282292816155",
  website: "",
  images: ["/images/barbershop-20-1.jpg"],
  density: "",
  busyHours: ["16:00-20:00"] // dummy
},

// Merdeka Hair Cut Barbershop Palu
{
  id: 16,
  name: "Merdeka Hair Cut Barbershop Palu",
  lat: -0.901782, // dummy (Tatura Selatan area)
  lng: 119.864932, // dummy
  address: "3VJM+CJP, Tatura Sel., Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94111 (Basuki Rahmat Residence)",
  rating: 4.7,
  reviews: 13,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "09:30 - 22:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6282190004336",
  website: "",
  images: ["/images/barbershop-21-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// Quality Barbershop
{
  id: 17,
  name: "Quality Barbershop",
  lat: -0.899213, // dummy (Palupi area)
  lng: 119.852334, // dummy
  address: "Jl. Tavanjuka Permai No.13, Palupi, Kec. Palu Sel., Kota Palu, Sulawesi Tengah 94222",
  rating: 4.5,
  reviews: 24,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6282188355420",
  website: "",
  images: ["/images/barbershop-22-1.jpg"],
  density: "",
  busyHours: ["16:00-20:00"] // dummy
},

// BarberDoor
{
  id: 18,
  name: "BarberDoor",
  lat: -0.903812, // dummy (Kamonji area)
  lng: 119.841923, // dummy
  address: "Jalan Datu Adam No.49 Lere, Kamonji, Kec. Palu Bar., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.4,
  reviews: 117,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "13:00 - 22:00 (Sabtu-Minggu: 11:00 - 22:00)",
  priceRange: [30000, 110000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir"], // dummy
  phone: "+6282187244858",
  website: "",
  images: ["/images/barbershop-23-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// eQUAL BARBERSHOP
{
  id: 19,
  name: "eQUAL BARBERSHOP",
  lat: -0.887521, // dummy (Besusu Tengah)
  lng: 119.886721, // dummy
  address: "Jl. Setia Budi, Besusu Tengah, Kec. Mantikulore, Kota Palu, Sulawesi Tengah",
  rating: 4.7,
  reviews: 13,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:00 - 00:00 (Minggu - Kamis: 08:00 - 22:30)",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling", "Trimming Jenggot"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir Motor/Mobil"], // dummy
  phone: "+6287814841017",
  website: "",
  images: ["/images/barbershop-23-1.jpg"],
  density: "",
  busyHours: ["18:00-21:00"] // dummy
},

// Kay Barbershop
{
  id: 20,
  name: "Kay Barbershop",
  lat: -0.903212, // dummy (Tanamodindi)
  lng: 119.879843, // dummy
  address: "Jl. Garuda No.31, Tanamodindi, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94111",
  rating: 4.6,
  reviews: 59,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:30 - 22:00",
  priceRange: [30000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Hair Coloring", "Perawatan Rambut"], // dummy
  facilities: ["AC", "Free WiFi", "Parkir", "Ruang Tunggu Nyaman"], // dummy
  phone: "+6285342787806",
  website: "",
  images: ["/images/barbershop-24-1.jpg"],
  density: "",
  busyHours: ["17:00-20:00"] // dummy
},

// SPARTAN CUT
{
  id: 21,
  name: "SPARTAN CUT",
  lat: -0.869432, // dummy (Tondo)
  lng: 119.915842, // dummy
  address: "Jl. Roviga No.17, Tondo, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.9,
  reviews: 17,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:00 - 22:00",
  priceRange: [30000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Parkir Motor/Mobil"], // dummy
  phone: "+6282292816155",
  website: "",
  images: ["/images/barbershop-25-1.jpg"],
  density: "Ramai",
  busyHours: ["17:00-21:00"] // dummy
},

// TAKA Hair Studio
{
  id: 22,
  name: "TAKA Hair Studio",
  lat: -0.872845, // dummy (Tondo)
  lng: 119.921134, // dummy
  address: "Jl. RE Martadinata I No.46, Tondo, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94148",
  rating: 5.0,
  reviews: 11,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00",
  priceRange: [40000, 150000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Hair Coloring"], // dummy
  facilities: ["AC", "Free WiFi"], // dummy
  phone: "+6282292916291",
  website: "",
  images: ["/images/barbershop-26-1.jpg"],
  density: "",
  busyHours: ["16:00-20:00"] // dummy
},

// Salon Gemini
{
  id: 23,
  name: "Salon Gemini",
  lat: -0.882314, // dummy (Talise)
  lng: 119.905731, // dummy
  address: "Jl. Yos Sudarso No.5, Talise, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94118",
  rating: 4.3,
  reviews: 3,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:00 - 22:00",
  priceRange: [25000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Perawatan Rambut"], // dummy
  facilities: ["AC"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-27-1.jpg"],
  density: "",
  busyHours: ["15:00-19:00"] // dummy
},

// Barbershop twenty five
{
  id: 24,
  name: "Barbershop twenty five",
  lat: -0.890715, // dummy (Besusu Barat)
  lng: 119.913224, // dummy
  address: "Jl. Sam Ratulangi No.24, Besusu Barat, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.6,
  reviews: 13,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00",
  priceRange: [35000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "WiFi", "Parkir"], // dummy
  phone: "+6281355595806",
  website: "https://youtube.com", 
  images: ["/images/barbershop-28-1.jpg"],
  density: "",
  busyHours: ["18:00-21:00"] // dummy
},

// NES BARBERSHOP
{
  id: 25,
  name: "NES BARBERSHOP",
  lat: -0.885314, // dummy (Talise)
  lng: 119.909445, // dummy
  address: "Jl. Domba No.34, Talise, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94118",
  rating: 5.0,
  reviews: 2,
  status: "",
  operationalDays: "Tidak Tersedia", 
  operationalHours: "Belum Ditambahkan",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC"], // dummy
  phone: "+628114531295",
  website: "",
  images: ["/images/barbershop-29-1.jpg"],
  density: "",
  busyHours: [] // dummy
},

// Pangkas Rambut Madura
{
  id: 26,
  name: "Pangkas Rambut Madura",
  lat: -0.886213, // dummy (Talise)
  lng: 119.911232, // dummy
  address: "Talise, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94118",
  rating: 4.5,
  reviews: 30,
  status: "",
  operationalDays: "Tidak Tersedia", 
  operationalHours: "Belum Ditambahkan",
  priceRange: [20000, 80000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["Parkir"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-30-1.jpg"],
  density: "",
  busyHours: [] // dummy
},

// TENDE BARBER
{
  id: 27,
  name: "TENDE BARBER",
  lat: -0.874312, // dummy (Tondo)
  lng: 119.922331, // dummy
  address: "Jl. Untad I, Tondo, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94148",
  rating: 5.0,
  reviews: 1,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "24 Jam",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-31-1.jpg"],
  density: "",
  busyHours: [] // dummy
},

// Barbershop Panklima Cukur 3
{
  id: 28,
  name: "Barbershop Panklima Cukur 3",
  lat: -0.883942, // dummy (Talise)
  lng: 119.907345, // dummy
  address: "Jl. Lagarutu No.10, Talise, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94118",
  rating: 5.0,
  reviews: 1,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "08:30 - 22:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC"], // dummy
  phone: "+6285394257244",
  website: "",
  images: ["/images/barbershop-32-1.jpg"],
  density: "",
  busyHours: [] // dummy
},

// D-Barber shop
{
  id: 29,
  name: "D-Barber shop",
  lat: -0.892134, // dummy (Besusu Barat)
  lng: 119.915732, // dummy
  address: "Jl. S. Parman No.9, Besusu Barat, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94118",
  rating: 3.9,
  reviews: 14,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "00:00 - 09:00, 11:00 - 00:00",
  priceRange: [25000, 90000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Trimming Jenggot"], // dummy
  facilities: ["AC", "WiFi"], // dummy
  phone: "+6282290628181",
  website: "",
  images: ["/images/barbershop-33-1.jpg"],
  density: "",
  busyHours: ["19:00-22:00"] // dummy
},

// SENSASI BARBERSHOP
{
  id: 30,
  name: "SENSASI BARBERSHOP",
  lat: -0.884112, // dummy (Talise)
  lng: 119.910112, // dummy
  address: "Talise, Kec. Mantikulore, Kota Palu, Sulawesi Tengah 94118",
  rating: 4.3,
  reviews: 126,
  status: "Tutup",
  operationalDays: "Setiap Hari",
  operationalHours: "10:00 - 22:00",
  priceRange: [30000, 120000], // dummy
  services: ["Potong Rambut", "Cukur Rambut", "Styling"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-34-1.jpg"],
  density: "",
  busyHours: ["16:00-21:00"] // dummy
},

// Dampelas Barbershop
{
  id: 31,
  name: "Dampelas Barbershop",
  lat: -0.892721, // dummy (Siranindi)
  lng: 119.871142, // dummy
  address: "Jl. Imam Bonjol No.47A, Siranindi, Kec. Palu Bar., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.5,
  reviews: 2,
  status: "Buka",
  operationalDays: "Setiap Hari",
  operationalHours: "09:00 - 23:00",
  priceRange: [30000, 100000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "+6282239069987",
  website: "",
  images: ["/images/barbershop-35-1.jpg"],
  density: "",
  busyHours: ["17:00-21:00"] // dummy
},

// Champions Barbershop
{
  id: 32,
  name: "Champions Barbershop",
  lat: -0.889134, // dummy (Besusu Tengah)
  lng: 119.918422, // dummy
  address: "Besusu Tengah, Kec. Palu Tim., Kota Palu, Sulawesi Tengah 94111",
  rating: 4.5,
  reviews: 40,
  status: "",
  operationalDays: "Tidak Tersedia",
  operationalHours: "Belum Ditambahkan",
  priceRange: [30000, 110000], // dummy
  services: ["Potong Rambut", "Cukur Rambut"], // dummy
  facilities: ["AC", "Parkir"], // dummy
  phone: "",
  website: "",
  images: ["/images/barbershop-36-1.jpg"],
  density: "",
  busyHours: [] // dummy
}

];
