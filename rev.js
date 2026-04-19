let num = Number(prompt("Enter a number:"));
let reverse = 0;

while(num>0){
    let rem = num % 10; //3
    reverse = (reverse*10) + rem;
    num = Math.floor(num/10); //37
}
console.log("Reversed number is: " + reverse);