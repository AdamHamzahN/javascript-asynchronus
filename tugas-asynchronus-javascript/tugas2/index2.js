var readBooks = require(`./promise.js`);


var books = [
    { name: 'LOTR', timeSpent: 3000 },
    { name: 'Fidas', timeSpent: 2000 },
    { name: 'Kalkulus', timeSpent: 4000 },
    { name: 'Komik', timeSpent: 1000 },
]

sisaWaktu = 10000;

function baca(sisaWaktu, index) {
    if (index < books.length) {
        readBooks(sisaWaktu, books[index]).then((sisaWaktu) => {
            baca(sisaWaktu, index + 1)
        }).catch((e) => {
            console.log(e);
        })
    }
}

baca(sisaWaktu, 0);