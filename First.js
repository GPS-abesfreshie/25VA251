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
let count=0;
let number=prompt("Enter the number to check");
for(let i=2;i<(number/2);i++){
  if(number%i===0){
    console.log(`${number} is not a prime number`);
    break;
  }
  else{
    console.log(`${number} is a Prime number`);
  }
}
        let add=(a,b)=>{
            console.log("first num is "+a);
            console.log("second num is "+b);
            console.log("sum is "+(a+b));
        }
        add(4,5);
        let mul = (a, b) => {
            console.log("first num is " + a);
            console.log("second num is " + b);
            console.log("product is " + (a * b));
        };
        let mull = (callback) => {
            var num1 = 10;
            var num2 = 20;
            callback(num1, num2);
        };
        function result(a, b) {
            console.log("Multiplication is " + (a * b));
        }
        mull(result);
        let num=[1,2,3,4,5];
        let finalresult=num.map((n)=>n*2);
        console.log(finalresult);
        let finalresult1=num.reduce((total,n)=>total+n);
        console.log(finalresult1);
        async function userdata(){
            try{
                let data=await fetch('https://jsonplaceholder.typicode.com/users');
                let Updateddata=await data.json();
                console.log(Updateddata);
            }
            catch(error){
                console.error("Error fetching user data:", error);
            }
        }
        userdata();