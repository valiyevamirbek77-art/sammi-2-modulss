function Person(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;

    this.hello = function () {
        console.log(`Hello ${this.firstName} ${this.lastName}`);
    };
}

Person.prototype.convertAge = function (age) {
    console.log(`${this.firstName} age is: ${age}`);
};

const firstPerson = new Person("Samar", "Badriddinov");
const secondPerson = new Person("Yusuf", "Khamdanov");

firstPerson.convertAge(20);
secondPerson.convertAge(22);

firstPerson.hello();
secondPerson.hello();

console.log(firstPerson);
console.log(secondPerson);