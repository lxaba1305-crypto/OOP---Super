//Activity: Inheritance with super

class Vehicle {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    getDetails() {
        return `${this.year} ${this.make} ${this.model}`;
    }
}

let car1 = new Vehicle('Toyota', 'Corolla', 2020);
let car2 = new Vehicle('Honda', 'Civic', 2019);

console.log(car1.getDetails()); // Output: 2020 Toyota Corolla
console.log(car2.getDetails()); // Output: 2019 Honda Civic

class Car extends Vehicle {
    constructor(make, model, year, numDoors) {
        super(make, model, year);
        this.numDoors = numDoors;
    }
    getCarDetails() {
        return `${super.getDetails()} with ${this.numDoors} doors`;
    }
}

let myCar = new Car('Ford', 'Mustang', 2021, 2);
console.log(myCar.getCarDetails()); // Output: 2021 Ford Mustang with 2 doors

//Additional Practice
class Animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }
    describe() {
        return `${this.name} is a ${this.species}`;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name, 'Dog');
        this.breed = breed;
    }
    bark() {
        return `${this.name} says Woof!`;
    }
}

let myDog = new Dog('Buddy', 'Golden Retriever');
console.log(myDog.describe()); // Output: Buddy is a Dog
console.log(myDog.bark());     // Output: Buddy says Woof!

class Device {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    getDeviceInfo() {
        return `${this.brand} ${this.model}`;
    }
}

class Smartphone extends Device {
    constructor(brand, model, operatingSystem, screenSize) {
        super(brand, model);
        this.operatingSystem = operatingSystem;
        this.screenSize = screenSize;
        
    }
    getDeviceInfo() {
        return `${super.getDeviceInfo()} running ${this.operatingSystem} with a ${this.screenSize}-inch screen`;
    }
}

let myPhone = new Smartphone('Apple', 'iPhone 13', 'iOS', 6.1);
console.log(myPhone.getDeviceInfo()); // Output: Apple iPhone 13 running iOS with a 6.1-inch screen