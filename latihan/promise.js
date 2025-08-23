// Contoh Promise
function panggilPasien(nomor) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (nomor < 10) {
                resolve(`Pasien nomor ${nomor} silahkan masuk`);
            } else {
                reject(`Nomor antrian ${nomor} tidak ada di dalam daftar antrian`);
            }
        }, 1000);
    })
}

panggilPasien(17)
.then((pesan) => {
    console.log("Berhasil :",pesan)
})
.catch((pesan) => {
    console.log("Gagal :",pesan)
})