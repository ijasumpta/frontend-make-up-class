//Traditional function declaration
function calculateTotal(price, qty){
    return price * qty;
}
//Explicit arrow function
const calaculatePerimeter = (length, width) => {
    return 2 * (length  + width)
}

//Arrow function with implicit return
const greet = (name) => `Hello ${name}`

const myName = "Paparazi";
const greet2 = () => `Hello ${myName}`

console.log(greet2("Nnamdi"))


//Arrow function and Callbacks
 const orders = [
    {id: 1, price: 900},
    {id: 2, price: 1000},
    {id: 3, price: 1200}
 ];
const prices =orders.map(order => order.price);

console.log(prices)


const add = (a, b) => a + b;
const subract = (a, b) => {return a - b};
//const subtract2 = (a, b) => a - b;
//const multiply = (a, b) => a * b;

const addition = add(10, 5);

console.log(addition)
console.log(subract(10, 5))
//console.log(subtract2(10, 5))


// Class Exercise

const calculateBonus = (name, salary, performance) => {
    let bonus = 0
    let performance = ""

    if(performance ==="excellent"){
        bonus = salary * 0.2;
    }else if (performance === "good") {
        bonus = salary * 0.1;
    }else if (performance === "average") {
        bonus = salary * 0.05;
    }else if (performance === "poor") {
        bonus = 0
    } else {
        "Invalid performance rating"
    }
    const totalSalary = salary + bonus;
    return ({
         name,
         salary,
         bonus,
         totalSalary,
    })
}

console.log(calculateBonus("Emeka", 200000, "excellent"));
console.log(calculateBonus("Amaka", 150000));
console.log(calculateBonus("Chidi", 300000, "poor"));
console.log(calculateBonus("Obinna", 100000, "unknown"));