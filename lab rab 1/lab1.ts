//1 задание
let userName: string = "Андрей";
let userAge: number = 20;
let isStudent: boolean = true;

console.log("1) Имя пользователя:", userName);
console.log("   Возраст пользователя:", userAge);
console.log("   Студент:", isStudent);

//2 задание
let numbers: number[] = [100, 200, 300];
numbers.push(400);

let fruits: string[] = ["banan", "apple"];
fruits.push("orange");

let coordinates: [number, number] = [10, 20];

console.log("2) Массив чисел:", numbers);
console.log("   Массив фруктов:", fruits);
console.log("   Кортеж координат:", coordinates);

//3 задание
let unknownValue: any;

unknownValue = 247;
console.log("3) Значение any (число):", unknownValue);

unknownValue = "laba";
console.log("   Значение any (строка):", unknownValue);

unknownValue = { a: 14 };
console.log("   Значение any (объект):", unknownValue);

//4 задание
function multiplyNumbers(a: number, b: number): number {
  return a * b;
}

function displayDate(): void {
  console.log(" Текущая дата и время:", new Date().toLocaleString());
}

console.log(" 4)  Результат multiplyNumbers:", multiplyNumbers(11, 9));
displayDate();

//5 задание
interface Product {
  id: number;
  name: string;
  description?: string;
}

const productA: Product = { id: 1, name: "Смартфон", description: "Новый и понятный в использовании" };
const productB: Product = { id: 2, name: "Наушники" };

console.log("5) Продукт A:", productA);
console.log("   Продукт B:", productB);

//6 задание
class Point {
  readonly x: number;
  readonly y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

const p = new Point(5, 8);
console.log("6) Точка:", p);

//7 задание
enum HttpStatus {
  OK = "200 OK",
  NotFound = "404 Not Found",
  InternalServerError = "500 Internal Server Error"
}

let currentStatus: HttpStatus = HttpStatus.OK;
console.log("7) Текущий HTTP статус:", currentStatus);

//8 задание
function processInput(input: string | number | boolean) {
  if (typeof input === "string") console.log("8) Обработка строки:", input.toUpperCase());
  else if (typeof input === "number") console.log("   Обработка числа:", input * 2);
  else console.log("   Обработка булевого значения:", !input);
}

processInput("Node JS");
processInput(25);
processInput(true);

//9 задание
type Direction = "up" | "down" | "left" | "right";

function moveCharacter(direction: Direction) {
  console.log("9) Перемещение курсора:", direction);
}

moveCharacter("up");
moveCharacter("down");
moveCharacter("left");
moveCharacter("right");

//10 задание
function executeTask(task: string): void {
  console.log("10) Выполняется задача:", task);
}

const taskResult = executeTask("Запуск windows 11");
console.log("   Результат выполнения (тип):", taskResult);

//11 задание
function loopForever(): never {
  while (true) {
    console.log("11) Бесконечный цикл...");
  }
}

//12 задание
interface Named {
  name: string;
}

interface Logger {
  log(msg: string): void;
}

interface NamedLogger extends Named, Logger {}

const loggerObj: NamedLogger = {
  name: "SystemLogger",
  log(msg: string) {
    console.log("12) Логирование:", msg);
  }
};

loggerObj.log("Система работает");

//13 задание
abstract class Employee {
  constructor(public name: string, public id: number) {}
  abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
  calculateSalary(): number {
    return 2000;
  }
}

class PartTimeEmployee extends Employee {
  constructor(name: string, id: number, private hours: number, private rate: number) {
    super(name, id);
  }
  calculateSalary(): number {
    return this.hours * this.rate;
  }
}

const staff: Employee[] = [
  new FullTimeEmployee("Alice", 1),
  new PartTimeEmployee("Bob", 2, 80, 10)
];

console.log("13) Зарплаты сотрудников:");
staff.forEach(e => console.log("   ", e.name, "—", e.calculateSalary()));

//14 задание
class BaseClass {
  public publicMethod() { console.log("14) Публичный метод"); }
  private privateMethod() { console.log("Приватный метод"); }
  protected protectedMethod() { console.log("Защищённый метод"); }
}

class DerivedClass extends BaseClass {
  test() {
    this.publicMethod();
    this.protectedMethod();
  }
}

const d = new DerivedClass();
d.publicMethod();


//15 задание
class Temperature {
  private _celsius: number = 0;

  get celsius() {
    return this._celsius;
  }

  set celsius(value: number) {
    if (value < -273.15) throw new Error("Температура ниже абсолютного нуля!");
    this._celsius = value;
  }

  get fahrenheit() {
    return this._celsius * 9/5 + 32;
  }
}

const t = new Temperature();
t.celsius = 25;
console.log("15) Температура:", t.celsius, "°C =", t.fahrenheit, "°F");

//16 задание
interface Lengthwise { length: number; }

function logLength<T extends Lengthwise>(arg: T): T {
  console.log("16) Длина объекта:", arg.length);
  return arg;
}

logLength([1, 2, 3]);
logLength("hello");
logLength({ length: 5, value: 10 });

//17 задание
function delay(ms: number) {
  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args: any[]) {
      setTimeout(() => original.apply(this, args), ms);
    };
  };
}

class Messenger {
  @delay(500)
  sendMessage(msg: string) {
    console.log("17) Сообщение отправлено:", msg);
  }
}

new Messenger().sendMessage("Привет с задержкой");

//18 задание
function LogClass<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    constructor(...args: any[]) {
      super(...args);
      console.log("18) Создан экземпляр класса:", constructor.name, this);
    }
  };
}

@LogClass
class UserSession {
  constructor(public user: string, public role: string) {}
}

new UserSession("Andrej", "admin1");

//19 задание
type MyNonNullable<T> = T extends null | undefined ? never : T;

interface MixedProps {
  id: number;
  name: string;
  run(): void;
}

type FunctionProps = {
  [K in keyof MixedProps]: MixedProps[K] extends Function ? K : never
}[keyof MixedProps];

type NonFunctionProps = {
  [K in keyof MixedProps]: MixedProps[K] extends Function ? never : K
}[keyof MixedProps];

let fnProps: FunctionProps = "run";
let nonFnProps: NonFunctionProps = "name";

console.log("19) Свойства-функции:", fnProps);
console.log("    Свойства-не-функции:", nonFnProps);

//20 задание
interface UserSettings {
  theme: string;
  fontSize: number;
  notificationsEnabled: boolean;
}

type MutableUserSettings = {
  -readonly [K in keyof UserSettings]: UserSettings[K]
};

type RequiredUserSettings = {
  [K in keyof UserSettings]-?: UserSettings[K]
};

const settings: MutableUserSettings = {
  theme: "dark",
  fontSize: 14,
  notificationsEnabled: true
};

settings.fontSize = 16;

console.log("20) Настройки пользователя:", settings);

