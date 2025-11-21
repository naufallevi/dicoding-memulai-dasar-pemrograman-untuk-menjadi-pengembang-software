function Selamat() {
  console.log("Selamat Datang!");
}

Selamat();
console.log("==================================");

function Selamat1(waktu) {
  console.log("Selamat " + waktu + "!");
}

Selamat1("pagi");
console.log("==================================");

function Selamat2(waktu, nama) {
  console.log("Selamat " + waktu + ", " + nama + "!");
}

Selamat2("siang", "cuy");
console.log("==================================");

function Selamat2(waktu, nama = "cuy") {
  console.log("Selamat " + waktu + ", " + nama + "!");
}

Selamat2("siang", "bro");
Selamat2("siang");