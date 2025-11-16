function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
}

function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  } else {
    return 0;
  }
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

type item = { title: string; rating: number };

function filterByRating(items: item[]): item[] {
  return items.filter((i) => i.rating >= 4);
}

type user = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
function filterActiveUsers(users: user[]): user[] {
  return users.filter((u) => u.isActive);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const available = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${available}`
  );
}

function getUniqueValues(
  arr1: (number | string)[],
  arr2: (number | string)[]
): (number | string)[] {
  const combined = [...arr1, ...arr2];
  const result: (number | string)[] = [];

  for (let i = 0; i < combined.length; i++) {
    let duplicate = false;

    for (let j = 0; j < result.length; j++) {
      if (combined[i] === result[j]) {
        duplicate = true;
        break;
      }
    }

    if (!duplicate) {
      result.push(combined[i]);
    }
  }

  return result;
}

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  let total = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    let productTotal = product.price * product.quantity;

    if (product.discount) {
      productTotal = productTotal * (1 - product.discount / 100);
    }

    total = total + productTotal;
  }

  return total;
}
