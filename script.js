// 1. Fitur Ganti Tema (Pink Pastel <-> Lavender)
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("lavender-theme");
  if (document.body.classList.contains("lavender-theme")) {
    themeBtn.textContent = "🌸 Tema Pink";
  } else {
    themeBtn.textContent = "🎀 Ganti Tema";
  }
});

// 2. Fitur Catatan Hobi Interaktif
function tampilkanPesanHobi(namaHobi) {
  const output = document.getElementById("hobbyOutput");
  const pesan = {
    "Main Game 🎮": "Seru banget! Herlina suka main game bareng teman untuk melatih strategi & hiburan.",
    "Traveling ✈️": "Jalan-jalan ke tempat baru bikin pikiran segar dan dapat banyak foto estetik!",
    "Main Voli 🏐": "Smash! Main voli bikin badan sehat dan makin kompak bareng teman di SMAN 1 Siman."
  };

  output.textContent = pesan[namaHobi] || "Hobi yang seru!";
  output.classList.remove("hidden");
}

// 3. Fitur Tab Pembelajaran (HTML, CSS, JS)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Hapus class active dari semua tombol & panel
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));

    // Aktifkan tombol yang diklik & panel yang sesuai
    btn.classList.add("active");
    const targetId = "tab-" + btn.getAttribute("data-tab");
    document.getElementById(targetId).classList.add("active");
  });
});

// 4. Tombol Kirim Semangat (Penghitung klik)
let jumlahSemangat = 0;
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");

likeBtn.addEventListener("click", () => {
  jumlahSemangat++;
  likeCount.textContent = jumlahSemangat;
});

// 5. Form Sapa Herlina
const greetForm = document.getElementById("greetForm");
const visitorName = document.getElementById("visitorName");
const greetMessage = document.getElementById("greetMessage");

greetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = visitorName.value.trim();
  if (nama) {
    greetMessage.textContent = `Haii ${nama}! Makasih ya sudah mampir ke portofolio Herlina Ayu Pertiwi 💖✨`;
    visitorName.value = "";
  }
});