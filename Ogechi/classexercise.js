const calculateBonus = (name, salary, performance) => {
    let bonus = 0
    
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