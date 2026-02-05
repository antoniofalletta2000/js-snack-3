let somma = 0;

for (let i=1; i<=10; i++){
    const type_number = Number(prompt("Type a number"))
    console.log(type_number);
    somma= somma + type_number
    //scorciatoia ristretta
    //somma+=type_number
} 

console.log(somma);

