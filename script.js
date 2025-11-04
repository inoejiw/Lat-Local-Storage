const judul = document.querySelector("h1");

let nama = localStorage.getItem("nama");
if (!nama) {
  nama = prompt("Masukan Nama : ");
  localStorage.setItem("nama", nama);
}

judul.innerHTML = `Hallo, ${nama}!`;

// Ganti Nama

const gantiNama = (e) => {
  nama = prompt("Masukan Nama : ");
  localStorage.setItem("nama", nama);
  e.preventDefault();
};

// Hapus Nama
const hapusNama = (e) => {
  localStorage.removeItem("nama");
  e.preventDefault();
};

// Toggle Dark Mode

const toggle = document.querySelector(".toggle");
let tema = localStorage.getItem("tema");

if (!tema) {
  localStorage.setItem("tema", "light");
}

const darkMode = () => {
  document.body.classList.add("dark-mode");
  toggle.innerHTML = "Mode Ngawitan";
  localStorage.setItem("tema", "dark");
};

const lightMode = () => {
  document.body.classList.remove("dark-mode");
  toggle.innerHTML = "Mode Hideung";
  localStorage.setItem("tema", "light");
};

if (tema === "dark") {
  darkMode();
}

toggle.addEventListener("click", function (e) {
  tema = localStorage.getItem("tema");
  if (tema === "light") {
    darkMode();
  } else {
    lightMode();
  }

  e.preventDefault();
});

// Hapus Storage
const hapusStorage = (e) => {
  localStorage.clear();
  e.preventDefault();
};
