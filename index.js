// // bài 1;
// const code = "HTML CSS Javascript Angular";
// console.log(code.split(" "));

// const { version } = require("react");

// // bài 2:

// const str = "Apple,Banana,Orange,Mango";

// console.log(str.split(","));

// // bai 3:
// const date = "29/07/2026";

// console.log(date.split("/"));

// // bai 4:
// const word = "Angular";
// console.log(word.split(""));

// // bai5:

// const arr = ["Angular", "React", "Vue"];

// console.log(arr.join(" - "));

// // bai 6:
// const arrdate = ["2026", "07", "29"];
// console.log(arrdate.join("/"));

// // bai 7:
// const arrNumber = [10, 20, 30, 40, 50];
// console.log(arrNumber.slice(1, 3));
// // bai 8:
// console.log(arrNumber.slice(3, 5));

// // bai9:
// const strJS = "JavaScript";
// console.log(strJS.slice(4, 10));

// // bai 10:
// const num = [1, 2, 3, 4, 5];
// console.log(num.splice(2, 2));

// // bai 11:
// const arrCode = ["HTML", "CSS", "JS"];
// arrCode.splice(3, 0, "Angular");
// console.log(arrCode);

// // bai 12
// arrCode.splice(1, 1, "Tailwind");
// console.log(arrCode);

// // bai 13

// console.log(arrCode.includes("React"));

// // bai 14

// const index = "Hello Angular";
// console.log(index.includes("Angular"));

// // bai 15

// const arrA = ["A", "B", "C", "D"];

// console.log(arrA.indexOf("C"));
// // bai 16: Không tìm thấy thì sẽ trả về -1

// // bai 17
// const strindex = "Hello Java";
// console.log(strindex.replace("Java", "JavaScript"));

// // bai 18
// const textTea = "I like coffee";
// console.log(textTea.replace("coffee", "tea"));

// // Bai 19

// const textAngu = "JS JS JS JS";
// console.log(textAngu.replaceAll("JS", "Angular"));

// const products = [
//   { id: 1, name: "Coffee", price: 25, stock: 10 },
//   { id: 2, name: "Tea", price: 15, stock: 0 },
//   { id: 3, name: "Milk", price: 30, stock: 8 },
//   { id: 4, name: "Juice", price: 20, stock: 5 },
// ];

// // 1
// products.forEach((product) => console.log(product.name));

// // 2, 3
// const priceProducts = products.map((product) => product.price);
// console.log(priceProducts);
// const name = products.map((item) => {
//   return item.name.toUpperCase();
// });
// console.log(name);

// // 4, 5
// const price = products.filter((item) => item.price >= 20);
// console.log(price);
// const stock = products.filter((item) => item.stock > 0);
// console.log(stock);

// // 6
// const id = products.find((item) => item.id === 3);
// console.log(id);

// // 7
// const map = products.findIndex((item) => item.name === "Tea");
// console.log(map);

// // 8
// const some = products.some((item) => item.stock === 0);
// console.log(some);

// // 9
// const every = products.every((item) => item.stock > 0);
// console.log(every);

// // 10, 11
// const result = products.reduce((sum, price) => {
//   return sum + price.price;
// }, 0);
// console.log(result);

// const resultStock = stock.reduce((sum, stock) => sum + stock.stock, 0);
// console.log(resultStock);

// // 12

// const product = products
//   .filter((item) => item.price >= 20)
//   .map((item) => item.name);
// console.log(product);

// // tổng hợp

// const tongPro = products
//   .filter((item) => item.stock > 0)
//   .reduce((sum, pr) => sum + pr.price, 0);
// console.log(tongPro);

// const namePro = products
//   .filter((item) => item.stock > 0)
//   .map((item) => item.name.toUpperCase());
// console.log(namePro);

// const ktPro = products
//   .filter((item) => item.price > 20)
//   .some((item) => item.stock > 0);
// console.log(ktPro);

// const newPro = products.map((pro) => {
//   const id = pro.id;
//   const display = pro.name + "-" + pro.price;

//   return { id, display };
// });

// console.log(newPro);

// const user = {
//   name: "Toàn",
//   age: 22,
//   city: "Hà Nội",
// };

// const { name, city } = user;
// console.log(name);
// console.log(city);
// const { name: userName } = user;
// console.log(userName);

// const product = {
//   id: 1,
//   name: "Coffee",
// };
// const { price = 0 } = product;

// const arr = [10, 20, 30, 40];
// const [, a, , b] = arr;
// console.log(a);
// console.log(b);

// let x = 100;
// let y = 200;

// console.log(([x, y] = [y, x]));

// const products = [
//   { id: 1, name: "Coffee", price: 25 },
//   { id: 2, name: "Tea", price: 15 },
//   { id: 3, name: "Milk", price: 30 },
// ];
// const newPr = products.map(({ name, price }) => {
//   return `${name} - ${price}$`;
// });
// console.log(newPr);

// const arr = [2, 3, 4];
// const num = [1, ...arr];

// const a = [1, 2];
// const b = [3, 4];
// const ab = [...a, ...b];

// const user = {
//   name: "Toàn",
// };
// const u = { ...user, age: 22 };

// const users = {
//   name: "Toàn",
//   age: 22,
// };
// const ue = { ...users, age: 23 };

// function sum(...number) {
//   return number.reduce((a, b) => a + b, 0);
// }
// console.log(sum(10, 20, 30, 40));

// const arra = [10, 20, 30, 40, 50];
// const [first, ...rest] = arra;
// console.log(first);
// console.log(rest);

// const products = [
//   { id: 1, name: "Coffee", price: 25 },
//   { id: 2, name: "Tea", price: 15 },
// ];
// const pro = [...products, { id: 3, name: "Milk", price: 30 }];
// console.log(pro);

const area = (a, b) => a * b;
console.log(area(5, 10));

const isEven = (num) => num % 2 === 0;
console.log(isEven(8));

const index = () => ({ name: "angular", version: 17 });
console.log(index);

function test() {
  setTimeout(() => {
    console.log(1);
  });
  console.log(1, 2, 3);
}
test();

// let b = 1;
// b = 2;
// console.log(b);

// const a = [1, 2, 3, 4, 5];

// a[1] = 6;
// console.log(a);

// // const b = [6, 7, 8];

// // console.log([...a, ...b]);

// const c = [, ...a];
// console.log(c);

// if (false == 0) return;
// if (false === 0) return;
