// let userName: string = "Luda";
// let age: number = 23;
// let isStudent: boolean = true;

// function showUser(name: string, age: number, student: boolean): void {
//   console.log(name);
//   console.log(age);
//   console.log(student);
// }
// showUser(userName, age, isStudent);

// let product: string = "MacBook";
// let price: number = 1200;
// let isAvailable: boolean = false;

// function showProduct(title: string, cost: number, available: boolean): string {
//   return `${title} коштує ${cost}. В наявності: ${available}`;
// }

// const result = showProduct(product, price, isAvailable);

// console.log(result);
// let userName: string = "Luda";
// let age: number = 23;
// let selectedUser: string | null = null;

// function getInfo(name: string, age: number): string {
//   return `${name} — ${age} років`;
// }

// const info = getInfo(userName, age);
// let city: string = "Kyiv";
// let temperature: number = 24;
// let description: string | undefined;

// function getWeather(city: string, temperature: number): string {
//   return `${city}: ${temperature}°C`;
// }

// const weather = getWeather(city, temperature);
// let firstNumber: number = 10;
// let secondNumber: number = 5;

// function add(a: number, b: number): number {
//   return a + b;
// }

// const total = add(firstNumber, secondNumber);

// let age: number = 23;

// function canEnter(userAge: number): boolean {
//   return userAge >= 18;
// }

// const access = canEnter(age);
// let userName: string = "Luda";

// function sayHello(name: string): void {
//   console.log(`Привіт, ${name}!`);
// }

// sayHello(userName);
// let userName: string = "Anna";
// let age: number = 17;
// let hasPermission: boolean = false;
// let message: string | null = null;

// function checkAccess(name: string, age: number, permission: boolean): string {
//   if (age >= 18 || permission) {
//     return `${name}: доступ дозволено`;
//   }

//   return `${name}: доступ заборонено`;
// }

// const result = checkAccess(userName, age, hasPermission);

// let login: string = "admin";
// let attempts: number = 3;
// let isBlocked: boolean = false;
// let errorMessage: string | null = null;

// function loginUser(login: string, attempts: number, blocked: boolean): string {
//   if (blocked) {
//     return "Користувача заблоковано";
//   }

//   if (attempts > 0) {
//     return `${login}: можна увійти`;
//   }

//   return "Спроби закінчилися";
// }

// const result = loginUser(login, attempts, isBlocked);
// const user: {name: string,age: number,isStudent:boolean} = {
//   name: "Luda",
//   age: 23,
//   isStudent: true,
// };
// const profile: {
//   name: string;
//   age: number;
//   city: string | null;
// } = {
//   name: "Anna",
//   age: 25,
//   city: null,
// };
