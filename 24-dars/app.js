let startDate = new Date();

for (let i = 0; i < 1000000000; i++) {
    let number = i ** 3;
}

let endDate = new Date();

console.log(`Loop was worked ${endDate - startDate} milliseconds`);