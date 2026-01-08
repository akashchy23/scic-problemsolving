// Problem 9: Find the Factorial of a Number
function factorial(number){
    let total = 1;
    for(i=1; i<= number ; i++){
        total = total * i;
    }
    return console.log(total)
}

factorial(5)