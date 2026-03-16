console.log("This is a text");
let age=prompt("Enter your age");
if(age>=18){
  console.log(`You're ${age} and are eligible to vote`);
}
else{
  console.log(`You're ${age} and are not eligible to votee`);
}
if(age<18){
  let diff=18-age;
  console.log(`You have ${diff} more year before turning 18`);
}
let a="This is a string statement";
console.log(a.length);
console.log(typeof(a));
console.log(a.slice(0,12));