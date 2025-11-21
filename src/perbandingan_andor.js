let jumlah1 = 100000;
let member1 = "bronze";
let nama1 = "Dembele";

if (jumlah1 > 75000 && member1 == "silver") {
  console.log("Selamat, Pengguna '" + nama1 + "' mendapatkan potongan 10%")
  diskon1 =  jumlah1 * 10 / 100;
  console.log("Potongan Sebesar Rp." + diskon1)
  console.log("Total Rp." + (jumlah1 - diskon1))
} else {
  console.log("Tidak ada potongan, anda bukan member silver")
}
console.log("==================================\n");

let jumlah2 = 100000;
let member2 = "bronze";
let nama2 = "Dembele";

if (jumlah2 > 75000 || member2 == "silver") {
  console.log("Selamat, Pengguna '" + nama2 + "' mendapatkan potongan 10%")
  diskon2 =  jumlah2 * 10 / 100;
  console.log("Potongan Sebesar Rp." + diskon2)
  console.log("Total Rp." + (jumlah2 - diskon2))
} else {
  console.log("Tidak ada potongan, anda bukan member silver")
}