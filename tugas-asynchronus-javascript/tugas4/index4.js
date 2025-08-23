import filterCarsPromise from "./promise3.js";

function filterPromise(color, year) {
    filterCarsPromise(color, year).then(
        (car) => console.log(car)
    ).catch((e) => console.log(e.message))
}
async function filterAsyncAwait(color, year) {
    try {
        let car = await filterCarsPromise(color, year);
        console.log(car);
    } catch (e) {
        console.log(e.message);
    }
}
filterPromise('black', 2019);
filterPromise('silver', 2017);
filterAsyncAwait('grey', 2019);
filterAsyncAwait('grey', 2018);
filterAsyncAwait('black', 2020);

