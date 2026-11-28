// ============================================================
// KONFIGURASI UNDANGAN KHITANAN
// Edit data di bawah ini sesuai acara Anda
// ============================================================

export const invitationConfig = {
  // --- Data Anak ---
  child: {
    fullName: "Rayan Zhafran Asadel",
    nickname: "Rayan",
    birthOrder: "Putra dari",
    // Taruh foto anak di public/images/child.jpg
    photo: "/images/child.jpg",
  },

  // --- Data Orang Tua ---
  parents: {
    father: "Bpk. Muhamad Sutrisno",
    mother: "Ibu Reni Septiani",
  },

  // --- Detail Acara ---
  event: {
    title: "Walimatul Khitan",
    hijriDate: "15 Jumadil Akhir 1448 H",
    // Format: YYYY-MM-DDTHH:mm:ss+07:00
    date: "2026-12-05T09:00:00+07:00",
    startTime: "09:00",
    endTime: "Selesai",
    timezone: "WIB",
    venue: "Kediaman Keluarga",
    address:
      "Alamat lengkap acara di sini",
    mapsUrl: "https://maps.google.com/?q=-6.3728,106.8528",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.5!2d106.8528!3d-6.3728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjInMjIuMSJTIDEwNsKwNTEnMTAuMSJF!5e0!3m2!1sen!2sid!4v1",
  },

  // --- Galeri Foto ---
  // Taruh foto di public/images/gallery/
  gallery: [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
  ],

  // --- Amplop Digital ---
  gift: {
    accounts: [
      { bank: "Bank BCA", number: "1234567890", holder: "Muhamad Sutrisno" },
      { bank: "Bank Mandiri", number: "0987654321", holder: "Reni Septiani" },
    ],
  },

  // --- Musik Latar ---
  // Taruh file MP3 di public/music/background.mp3
  music: "/music/background.mp3",
};
