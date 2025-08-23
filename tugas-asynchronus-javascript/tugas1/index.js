var readBooks = require(`./callback.js`);

var books = [
    { name: 'LOTR', timeSpent: 3000 },
    { name: 'Fidas', timeSpent: 2000 },
    { name: 'Kalkulus', timeSpent: 4000 },
    { name: 'Komik', timeSpent: 1000 },
]

sisaWaktu = 10000;

function baca(sisaWaktu, index) {
    if (index < books.length) {
        readBooks(sisaWaktu, books[index], (sisaWaktu) => {
            if (sisaWaktu >= books[index].timeSpent) {
                baca(sisaWaktu, index + 1);
            }
        });
    }
}


baca(sisaWaktu, 0);