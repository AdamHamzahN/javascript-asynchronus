// Contoh program yang berjalan asinkron
setTimeout(() => {
    console.log(`saya dijalankan belakangan`)
}, 3000); // 3 detik

setTimeout(() => {
    console.log(`saya dijalankan belakangan lee.......`)
}, 1000); // 1 detik

console.log('saya duluan le..')

// Callback yang berjalan sinkron
function sapa (nama){
    console.log(`Halo, saya ${nama}`)
}

function prosesNama(callback){
    let nama = 'Adam';
    callback(nama);
}

prosesNama(sapa);

// Contoh callback sinkronus
Operasi = callback
function hitung(angka1, angka2, operasi) {
    console.log(`Menjalankan perhitungan dengan operasi untuk ${angka1} dan ${angka2}`);
    const hasil = operasi(angka1, angka2);
    console.log(`Hasilnya adalah : ${hasil}`);
}

function tambah(a, b) {
    return a + b;
}

function kali(a, b) {
    return a * b;
}

hitung(2, 3, tambah);
hitung(2, 3, kali);

// Contoh callback asinkronus
function selesai() {
    console.log(`Proses selesai`);
}

console.log(`Mulai Proses`);
setTimeout(selesai, 2000);
console.log("Proses lain berjalan");

