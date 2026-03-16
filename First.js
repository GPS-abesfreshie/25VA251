// console.log("This is a text");
// let age=65;
// if(age>=18){
//   console.log(`You're ${age} and are eligible to vote`);
// }
// else{
//   console.log(`You're ${age} and are not eligible to votee`);
// }
// if(age<18){
//   let diff=18-age;
//   console.log(`You have ${diff} more year before turning 18`);
// }
// let a="This is a string statement";
// console.log(a.length);
// console.log(typeof(a));
// console.log(a.slice(0,12));
// let arr=[98,99,59,95,65];
// console.log(typeof(arr),arr.length);
let number=prompt("Enter the number to check");
for(let i=2;i<(number/2);i++){
  if(number%2==0){
    console.log(`${number} is not a prime number`);
  }
  else{
    console.log(`${number} is a Prime number`);
  }
}