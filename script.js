const data = [
  { name: "Naya Aulia Nisa Rizqita", divisi: "Acara", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/GvgGQ9B6ABuK1c8FJoFjWP?mlu=0&s=cl&p=a" },
  { name: "Tanisha Noor Amani", divisi: "Acara", subdivisi: "EO", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Qanita Fitri Faiqatuzzihni", divisi: "Acara", subdivisi: "EO", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Kiki Ramdani", divisi: "Acara", subdivisi: "EO", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Athalla Dezane Qudsy", divisi: "Acara", subdivisi: "EO", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Firman Ramdani", divisi: "Acara", subdivisi: "EO", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Rafi Rafli", divisi: "Acara", subdivisi: "Pra-Event", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Revalina Marzuki", divisi: "Acara", subdivisi: "Pra-Event", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Aulia Rochimatus Sarifah", divisi: "Acara", subdivisi: "Pra-Event", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Aufa Naila Al-Rajwa", divisi: "Acara", subdivisi: "Pra-Event", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhammad Awaludin", divisi: "Acara", subdivisi: "Entertaiment", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Muhamad Supahri", divisi: "Acara", subdivisi: "Entertaiment", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Dzikri Muhamad Fadilah", divisi: "Acara", subdivisi: "Entertaiment", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Ghea Sylvania Rahmadani", divisi: "Acara", subdivisi: "Entertaiment", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Nabila Nuraini", divisi: "Awarding", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/ErQjs0P0JgW5qXkN8g3GYD?mlu=0&s=cl&p=a" },
  { name: "Zenia Kaulika Fauzi", divisi: "Awarding", subdivisi: "Individu", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Nadia fathma Paramita", divisi: "Awarding", subdivisi: "Individu", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Najla Muthia Diyen Chalisa", divisi: "Awarding", subdivisi: "Individu", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Shelvi Derlahasna", divisi: "Awarding", subdivisi: "Individu", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Laila Syifa Alexandra", divisi: "Awarding", subdivisi: "Individu", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Naya Nur Khalysa", divisi: "Awarding", subdivisi: "Ormawa", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Aida Nur Fatimah", divisi: "Awarding", subdivisi: "Ormawa", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Retno Mukti Handayani", divisi: "Awarding", subdivisi: "Ormawa", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Bingar Pramudati", divisi: "Awarding", subdivisi: "Ormawa", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhammad Abdul manan", divisi: "Awarding", subdivisi: "Ormawa", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Neza Haniva", divisi: "K3", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/IvB0HZWOaYpHDFw0ByLCKB?mlu=0&s=cl&p=a" },
  { name: "Danar Ramadhan", divisi: "K3", subdivisi: "Keamanan", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Salsabila Ramadhani", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Jaan Shafa Callysta", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Cyrillus Sihol Marito Sihotang", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Annisa Fawwaz Laudza", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Rahmona Adinda Nofprima", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Haikal Putra Ardana", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Revalina", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Tegar Aprian", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Tia Nurhasanah", divisi: "K3", subdivisi: "Keamanan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Naufal Muzakki Saputro", divisi: "K3", subdivisi: "Kesehatan", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Hilwa Hamidah", divisi: "K3", subdivisi: "Kesehatan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Bayu Mulia Pratama", divisi: "K3", subdivisi: "Kesehatan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Taqiyya Fakhira Nasution", divisi: "K3", subdivisi: "Kesehatan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Senja Lestari Corneles", divisi: "K3", subdivisi: "Kesehatan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Zalfa ainul qurroh", divisi: "K3", subdivisi: "Kesehatan", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Dhea Maharani", divisi: "Fundraising", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/GmjBzDPyCTL3yaLWa788ys?mlu=0&s=cl&p=a" },
  { name: "Nandana Praba Andhika", divisi: "Fundraising", subdivisi: "Entrepreneur", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Atika Faizah", divisi: "Fundraising", subdivisi: "Entrepreneur", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Kiki Rahmadhani", divisi: "Fundraising", subdivisi: "Entrepreneur", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Raykha Rahmaddani", divisi: "Fundraising", subdivisi: "Entrepreneur", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Naimatul Khoiriyah", divisi: "Fundraising", subdivisi: "Sponsorship", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Zazkia Putri Zahara", divisi: "Fundraising", subdivisi: "Sponsorship", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Hardi Maulana Saputra", divisi: "Fundraising", subdivisi: "Sponsorship", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Intan Putri Nuranbia", divisi: "Fundraising", subdivisi: "Sponsorship", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Violina Alyaa' Syafiqa", divisi: "Medbrand", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/CWvRJMgyDuF3hdLQ7og3At?mlu=0&s=cl&p=a" },
  { name: "Aulia Sarah Azizah", divisi: "Medbrand", subdivisi: "Desain Grafis", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Chamelia Ageng P", divisi: "Medbrand", subdivisi: "Desain Grafis", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Annasya Fauzia Ahmad", divisi: "Medbrand", subdivisi: "Desain Grafis", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Raisa Aqeela", divisi: "Medbrand", subdivisi: "Multimedia", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Anandytia Citra", divisi: "Medbrand", subdivisi: "Multimedia", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Zhafira Khansa", divisi: "Medbrand", subdivisi: "Multimedia", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Adhwa' Wahyuning Ryantputri", divisi: "Medbrand", subdivisi: "Ilustrasi", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Hania Rahmah", divisi: "Medbrand", subdivisi: "Ilustrasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Hana Mutiara Kemal", divisi: "Medbrand", subdivisi: "Ilustrasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Almira Reyhana Difa", divisi: "Public Relationship", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/GlEX3cVDAM7BUQ9ShmTYjX?mlu=0&s=cl&p=a" },
  { name: "Faiza Putri Azzahra", divisi: "Public Relationship", subdivisi: "Partnership", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Aleyka Ratu Swaray", divisi: "Public Relationship", subdivisi: "Partnership", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Dina Yuliana", divisi: "Public Relationship", subdivisi: "Partnership", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Gabriela Andhini Briana Kristanti", divisi: "Public Relationship", subdivisi: "Partnership", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Manna Salwa", divisi: "Public Relationship", subdivisi: "Partnership", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Aufa Maliq Nabhan", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Muhammad Afzaal Al-Ghani", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Nayla Destianti Setiyo Putri", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Syifa Azahra", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Lutfah Sipa Urahmah", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Nayla Salsabila", divisi: "Public Relationship", subdivisi: "Internal", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Princess Gyacinta Karima Y.", divisi: "Operasional", subdivisi: "-", jabatan: "Sekbend", keterangan: "LOLOS", group: "https://chat.whatsapp.com/Lji0VT5IAGJ2BjcagRG08Q?mlu=0&s=cl&p=a" },
  { name: "Mirza Zaidan Fernanda", divisi: "Operasional", subdivisi: "Logistik", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Saddam AlKhalid", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Indra Ramadani", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Furjatul Qolbiah", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Farrel Ghazi Mumtaz Al Gifari", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Mahardeka Rifki Darmawan", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhammad Hideki Prasetya", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Mustofa Syaughi Naromi", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Musthofa Syaughi Nahromi", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Syarif Hidayatullah", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhsin Muyassar Abdillah", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhammad Paiq Kamal", divisi: "Operasional", subdivisi: "Logistik", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhammad Rafli Alfarizi", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Ganes Anindya Putri", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Aria Wicaksono", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Muhamad Fachri Satria", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Ilza Anisa Laura", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Sasikirana Ayesha", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Najmi Aulia", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Iqbal Naufal", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Dendika", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Rohmi Hud Fakhri", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Rachel Afifah Hariyanto", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Nadila Adaniputri", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Yasmeen Al Qoshirotuthorfiy", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Meidy Yudisty Johan", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Trisatya Ksatriakara Aguspriana", divisi: "Operasional", subdivisi: "Dekorasi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Dhafa Facrizal Ardiansyah", divisi: "Operasional", subdivisi: "Konsumsi", jabatan: "Kepala Sub-Divisi", keterangan: "LOLOS", group: null },
  { name: "Ellyna Widarsa Malit", divisi: "Operasional", subdivisi: "Konsumsi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Astrid Kumala Sari", divisi: "Operasional", subdivisi: "Konsumsi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Naila Azizah Fitrianisa", divisi: "Operasional", subdivisi: "Konsumsi", jabatan: "STAF", keterangan: "LOLOS", group: null },
  { name: "Naisya Ramadhani", divisi: "-", subdivisi: "-", jabatan: "-", keterangan: "TIDAK LOLOS", group: null },
  { name: "Mohammad Wildan", divisi: "-", subdivisi: "-", jabatan: "-", keterangan: "TIDAK LOLOS", group: null },
  { name: "Waliudin Sajid", divisi: "-", subdivisi: "-", jabatan: "-", keterangan: "TIDAK LOLOS", group: null },
  { name: "Cristian Dion", divisi: "-", subdivisi: "-", jabatan: "-", keterangan: "TIDAK LOLOS", group: null }
];

const normalizeName = (value) =>
  value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const input = document.getElementById("nameInput");
const button = document.getElementById("checkButton");
const backButton = document.getElementById("backButton");
const searchPage = document.getElementById("searchPage");
const resultPage = document.getElementById("resultPage");
const statusBadge = document.getElementById("statusBadge");
const resultName = document.getElementById("resultName");
const resultDivisi = document.getElementById("resultDivisi");
const resultSubdivisi = document.getElementById("resultSubdivisi");
const resultJabatan = document.getElementById("resultJabatan");
const resultKeterangan = document.getElementById("resultKeterangan");
const groupSection = document.getElementById("groupSection");
const groupLink = document.getElementById("groupLink");
const notFoundSection = document.getElementById("notFoundSection");

const findEntry = (inputValue) => {
  const normalizedInput = normalizeName(inputValue);
  return data.find((entry) => normalizeName(entry.name) === normalizedInput);
};

const showResult = (entry) => {
  notFoundSection.classList.add("hidden");
  resultName.textContent = entry.name;
  resultDivisi.textContent = entry.divisi;
  resultSubdivisi.textContent = entry.subdivisi;
  resultJabatan.textContent = entry.jabatan;
  resultKeterangan.textContent = entry.keterangan;

  if (entry.keterangan === "LOLOS") {
    statusBadge.textContent = "SELAMAT! LOLOS";
    statusBadge.className = "status-badge lolos";
  } else {
    statusBadge.textContent = "MAAF, TIDAK LOLOS";
    statusBadge.className = "status-badge gagal";
  }

  if (entry.group) {
    groupSection.classList.remove("hidden");
    groupLink.href = entry.group;
    groupLink.textContent = `Masuk Grup: ${entry.divisi}`;
  } else {
    groupSection.classList.add("hidden");
  }
};

const showPage = (page) => {
  if (page === "result") {
    searchPage.classList.add("hidden");
    resultPage.classList.remove("hidden");
  } else {
    resultPage.classList.add("hidden");
    searchPage.classList.remove("hidden");
  }
};

const showNotFound = () => {
  showPage("result");
  statusBadge.textContent = "NAMA TIDAK DITEMUKAN";
  statusBadge.className = "status-badge gagal";
  resultName.textContent = "-";
  resultDivisi.textContent = "-";
  resultSubdivisi.textContent = "-";
  resultJabatan.textContent = "-";
  resultKeterangan.textContent = "-";
  groupSection.classList.add("hidden");
  notFoundSection.classList.remove("hidden");
};

button.addEventListener("click", () => {
  const nameValue = input.value;
  if (!nameValue.trim()) {
    input.focus();
    return;
  }
  const entry = findEntry(nameValue);
  if (entry) {
    showResult(entry);
  } else {
    showNotFound();
  }
  showPage("result");
});

backButton.addEventListener("click", () => {
  showPage("search");
  input.focus();
});

input.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});
