import filterBooksPromise from "./promise2.js";

function filterPromise(berwarna, jumlahHalaman) {
    filterBooksPromise(berwarna, jumlahHalaman).then(
        (buku) => console.log(buku)
    ).catch((e) => console.log(e.message))
}

async function filterAsyncAwait(berwarna, jumlahHalaman) {
    try {
        let buku = await filterBooksPromise(berwarna, jumlahHalaman);
        console.log(buku);
    } catch (e) {
        console.log(e.message);
    }
}

//problem 1
filterPromise(true, 50);

//problem 2
filterAsyncAwait(false, 250);

// problem 3
filterAsyncAwait(true, 30);