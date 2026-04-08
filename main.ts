
//1

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
// }

// type UpdateProduct = Partial<Product>;
// type ReadonlyProduct = Readonly<Product>;

// const myProduct: ReadonlyProduct = {
//   id: 1,
//   name: "Laptop",
//   price: 1000,
//   description: "hp laptop"
// }



//2


// namespace MathOperations {
//   export const add = (a: number, b: number): number => a + b
//   export const subtract = (a: number, b: number): number => a - b
//   export const multiply = (a: number, b: number): number => a * b
// }

// console.log(MathOperations.add(10, 5))



//3

// function filterByProperty<T>(items: T[], key: keyof T, value: any): T[] {
//   return items.filter(item => item[key] === value)
// }

// const users = [
//   { id: 1, name: "rose", role: "admin" },
//   { id: 2, name: "anna", role: "user" },
//   { id: 3, name: "lily", role: "admin" }
// ]

// const admins = filterByProperty(users, "role", "admin")
// console.log(admins)



//4


// function doubleIfNumber(value: unknown): number | unknown {
//     if (typeof value === "number") {
//         return value * 2
//     }
//     return value
// }

// function handleNeverCondition(msg: string): never {
//     throw new Error(msg)
// }

// function checkType(x: string | number) {
//     if (typeof x === "string") {
//         console.log("nimadr");
        
//     } else if (typeof x === "number") {
//          console.log(" yana nimadr"); 
//     } else {
//         handleNeverCondition("never")
//     }
// }


//5


// type ExcludeKeys<T, K extends keyof T> = {
//     [P in keyof T as P extends K ? never : P]: T[P]
// }

// interface UserInterface {
//     id: number;
//     name: string;
//     email: string;
// }

// type UserWithoutEmail = ExcludeKeys<UserInterface, "email">

// const simpleUser: UserWithoutEmail = {
//     id: 1,
//     name: "rose"
// }
//6
// function doubleIfNumber(value: unknown): number | unknown {
//   if (typeof value === "number") {
//     return value * 2;
//   }
//   return value;
// }

// function throwError(message: string): never {
//   throw new Error(message);
// }

// function checkNever(value: string | number) {
//   if (typeof value === "string") {
//     // string 
//   } else if (typeof value === "number") {
//     // number 
//   } else {
 
//     const _exhaustiveCheck: never = value;
//     return _exhaustiveCheck;
//   }
// }

//7

// type ExcludeKeys<T, K extends keyof T> = {
//   [P in keyof T as P extends K ? never : P]: T[P];
// };
// interface User {
//   id: number;
//   name: string;
//   email: string;
//   age: number;
// }

// type UserPublicInfo = ExcludeKeys<User, "id" | "age">;

// const userInfo: UserPublicInfo = {
//   name: "Aziza",
//   email: "aziza@tuit.uz"
// };

//8

// function LogAsync(
//   target: any,
//   propertyKey: string,
//   descriptor: PropertyDescriptor
// ) {
//   const originalMethod = descriptor.value;

//   descriptor.value = async function (...args: any[]) {
//     console.log(`Chaqirilmoqda: ${propertyKey}...`);
    
//     try {
//       const result = await originalMethod.apply(this, args);
//       console.log(`Natija (${propertyKey}):`, result);
//       return result;
//     } catch (error) {
//       console.error(`Xato yuz berdi (${propertyKey}):`, error);
//       throw error;
//     }
//   };

//   return descriptor;
// }

// class DataService {
//   @LogAsync
//   async fetchData(id: number): Promise<string> {
  
//     return new Promise((resolve) => {
//       setTimeout(() => resolve(`Ma'lumot ID: ${id}`), 1000);
//     });
//   }
// }

// const service = new DataService();
// service.fetchData(101);



//9

