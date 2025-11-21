let nilai = 90;
let kkm = 75;

if (nilai >= kkm) {
  console.log('Lulus = ' + nilai);
} else {
  console.log('Mengulang = ' + nilai);
}
console.log("==================================\n");

const score = 90;

if (score > 89) {
  console.log('Pred. A');
} else if (score > 79) {
  console.log('Pred. B');
} else {
  console.log('Pred. C')
}
console.log("==================================\n");

let aNumber = 10;
let aString = '10';

console.log(aNumber == aString);
console.log(aNumber === aString);