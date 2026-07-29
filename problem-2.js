// Problem 2: Sum of a Range of Numbers (1 to N)    
let number = 10;
function sumRaneg (number) {
    let sum = 0;
    for(let i = 1; i <= number; i++ ){
        sum = sum + i;
         console.log("i=-->", i);
    }
        return sum;
}
console.log(sumRaneg(2))
console.log(sumRaneg(603))