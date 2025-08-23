function filterBooksPromise(colorful, amountOfPage) {
    return new Promise((resolve, reject) => {
        var books = [
            { name: 'Shinchan', totalPage: 50, isColorful: true },
            { name: 'Kalkulus', totalPage: 250, isColorful: false },
            { name: 'Doraemon', totalPage: 50, isColorful: true },
            { name: 'Algoritma', totalPage: 250, isColorful: false },
        ]
        if (amountOfPage >= 40) {
            resolve(books.filter(x => x.totalPage == amountOfPage && x.isColorful == colorful));
        } else {
            var reason = new Error ("Maaf buku di bawah 40 halaman tidak tersedia");
            reject(reason);
        }
    })
}

export default filterBooksPromise