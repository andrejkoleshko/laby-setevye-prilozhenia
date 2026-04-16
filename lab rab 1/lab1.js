var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
//1 задание
var userName = "Елизавета";
var userAge = 19;
var isStudent = true;
console.log("1) Имя пользователя:", userName);
console.log("   Возраст пользователя:", userAge);
console.log("   Студент:", isStudent);
//2 задание
var numbers = [10, 20, 30];
numbers.push(40);
var fruits = ["pear", "plum"];
fruits.push("kiwi");
var coordinates = [5, 15];
console.log("2) Массив чисел:", numbers);
console.log("   Массив фруктов:", fruits);
console.log("   Кортеж координат:", coordinates);
//3 задание
var unknownValue;
unknownValue = 123;
console.log("3) Значение any (число):", unknownValue);
unknownValue = "text";
console.log("   Значение any (строка):", unknownValue);
unknownValue = { a: 1 };
console.log("   Значение any (объект):", unknownValue);
//4 задание
function multiplyNumbers(a, b) {
    return a * b;
}
function displayDate() {
    console.log("4) Текущая дата и время:", new Date().toLocaleString());
}
console.log("   Результат multiplyNumbers:", multiplyNumbers(6, 7));
displayDate();
var productA = { id: 1, name: "Ноутбук", description: "Тонкий и лёгкий" };
var productB = { id: 2, name: "Мышь" };
console.log("5) Продукт A:", productA);
console.log("   Продукт B:", productB);
//6 задание
var Point = /** @class */ (function () {
    function Point(x, y) {
        this.x = x;
        this.y = y;
    }
    return Point;
}());
var p = new Point(3, 9);
console.log("6) Точка:", p);
// p.x = 10; - Ошибка
//7 задание
var HttpStatus;
(function (HttpStatus) {
    HttpStatus["OK"] = "200 OK";
    HttpStatus["NotFound"] = "404 Not Found";
    HttpStatus["InternalServerError"] = "500 Internal Server Error";
})(HttpStatus || (HttpStatus = {}));
var currentStatus = HttpStatus.OK;
console.log("7) Текущий HTTP статус:", currentStatus);
//8 задание
function processInput(input) {
    if (typeof input === "string")
        console.log("8) Обработка строки:", input.toUpperCase());
    else if (typeof input === "number")
        console.log("   Обработка числа:", input * 2);
    else
        console.log("   Обработка булевого значения:", !input);
}
processInput("hello");
processInput(10);
processInput(false);
function moveCharacter(direction) {
    console.log("9) Перемещение персонажа:", direction);
}
moveCharacter("up");
moveCharacter("down");
moveCharacter("left");
moveCharacter("right");
//10 задание
function executeTask(task) {
    console.log("10) Выполняется задача:", task);
}
var taskResult = executeTask("Очистка кэша");
console.log("   Результат выполнения (тип):", taskResult);
//11 задание
function loopForever() {
    while (true) {
        console.log("11) Бесконечный цикл...");
    }
}
var loggerObj = {
    name: "SystemLogger",
    log: function (msg) {
        console.log("12) Логирование:", msg);
    }
};
loggerObj.log("Система работает");
//13 задание
var Employee = /** @class */ (function () {
    function Employee(name, id) {
        this.name = name;
        this.id = id;
    }
    return Employee;
}());
var FullTimeEmployee = /** @class */ (function (_super) {
    __extends(FullTimeEmployee, _super);
    function FullTimeEmployee() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FullTimeEmployee.prototype.calculateSalary = function () {
        return 2000;
    };
    return FullTimeEmployee;
}(Employee));
var PartTimeEmployee = /** @class */ (function (_super) {
    __extends(PartTimeEmployee, _super);
    function PartTimeEmployee(name, id, hours, rate) {
        var _this = _super.call(this, name, id) || this;
        _this.hours = hours;
        _this.rate = rate;
        return _this;
    }
    PartTimeEmployee.prototype.calculateSalary = function () {
        return this.hours * this.rate;
    };
    return PartTimeEmployee;
}(Employee));
var staff = [
    new FullTimeEmployee("Alice", 1),
    new PartTimeEmployee("Bob", 2, 80, 10)
];
console.log("13) Зарплаты сотрудников:");
staff.forEach(function (e) { return console.log("   ", e.name, "—", e.calculateSalary()); });
//14 задание
var BaseClass = /** @class */ (function () {
    function BaseClass() {
    }
    BaseClass.prototype.publicMethod = function () { console.log("14) Публичный метод"); };
    BaseClass.prototype.privateMethod = function () { console.log("Приватный метод"); };
    BaseClass.prototype.protectedMethod = function () { console.log("Защищённый метод"); };
    return BaseClass;
}());
var DerivedClass = /** @class */ (function (_super) {
    __extends(DerivedClass, _super);
    function DerivedClass() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DerivedClass.prototype.test = function () {
        this.publicMethod();
        this.protectedMethod();
        // this.privateMethod(); // Ошибка
    };
    return DerivedClass;
}(BaseClass));
var d = new DerivedClass();
d.publicMethod();
// d.protectedMethod(); // Ошибка
//15 задание
var Temperature = /** @class */ (function () {
    function Temperature() {
        this._celsius = 0;
    }
    Object.defineProperty(Temperature.prototype, "celsius", {
        get: function () {
            return this._celsius;
        },
        set: function (value) {
            if (value < -273.15)
                throw new Error("Температура ниже абсолютного нуля!");
            this._celsius = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Temperature.prototype, "fahrenheit", {
        get: function () {
            return this._celsius * 9 / 5 + 32;
        },
        enumerable: false,
        configurable: true
    });
    return Temperature;
}());
var t = new Temperature();
t.celsius = 25;
console.log("15) Температура:", t.celsius, "°C =", t.fahrenheit, "°F");
function logLength(arg) {
    console.log("16) Длина объекта:", arg.length);
    return arg;
}
logLength([1, 2, 3]);
logLength("hello");
logLength({ length: 5, value: 10 });
//17 задание
function delay(ms) {
    return function (target, key, descriptor) {
        var original = descriptor.value;
        descriptor.value = function () {
            var _this = this;
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            setTimeout(function () { return original.apply(_this, args); }, ms);
        };
    };
}
var Messenger = function () {
    var _a;
    var _instanceExtraInitializers = [];
    var _sendMessage_decorators;
    return _a = /** @class */ (function () {
            function Messenger() {
                __runInitializers(this, _instanceExtraInitializers);
            }
            Messenger.prototype.sendMessage = function (msg) {
                console.log("17) Сообщение отправлено:", msg);
            };
            return Messenger;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _sendMessage_decorators = [delay(500)];
            __esDecorate(_a, null, _sendMessage_decorators, { kind: "method", name: "sendMessage", static: false, private: false, access: { has: function (obj) { return "sendMessage" in obj; }, get: function (obj) { return obj.sendMessage; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
new Messenger().sendMessage("Привет с задержкой");
//18 задание
function LogClass(constructor) {
    return /** @class */ (function (_super) {
        __extends(class_1, _super);
        function class_1() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var _this = _super.apply(this, args) || this;
            console.log("18) Создан экземпляр класса:", constructor.name, _this);
            return _this;
        }
        return class_1;
    }(constructor));
}
var UserSession = function () {
    var _classDecorators = [LogClass];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var UserSession = _classThis = /** @class */ (function () {
        function UserSession_1(user, role) {
            this.user = user;
            this.role = role;
        }
        return UserSession_1;
    }());
    __setFunctionName(_classThis, "UserSession");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UserSession = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UserSession = _classThis;
}();
new UserSession("Eliza", "admin");
var fnProps = "run";
var nonFnProps = "name";
console.log("19) Свойства-функции:", fnProps);
console.log("    Свойства-не-функции:", nonFnProps);
var settings = {
    theme: "dark",
    fontSize: 14,
    notificationsEnabled: true
};
settings.fontSize = 16;
console.log("20) Настройки пользователя:", settings);
