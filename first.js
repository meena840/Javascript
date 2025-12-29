/*const students={
    name:"hii",
    rollNo:8,
    place:"almora"
};
console.log(students["name"]); */

/* program sum of two numbers*/
/*let a=5;
let b=2;
let c=a+b;
console.log("c=",c);*/



/* program sum of two numbers taking user input

let a =prompt("enter the number");
if (a%2===0)
{
console.log("number is even", a);
}
else
{
    console.log("number is odd", a);
    }**/

    


    /*some of two numbers using user input
    let a=prompt("enter number first");
    let b=prompt("enter number second");
    let c=a+b;
    console.log("sum of both number",c);**/




    /*finding greater number
     let a=50;
     let b=100;
     if (a>=b)
        {
console.log("a is bigger");
     }
     else if(a<=b)
     {
        console.log("b is greater");
     }**/


        /*checking grade 
        we have grade system like if the student score in between 80-100 the grade will be A
        80-100=A
        50-80=B
        20-50=C
        10-20=Improvement**/
        
        /*let score=prompt("enter the marks");
        if (score<100 && score>=80)
        {
         console.log("the grade will be A",score);
        }
        else
         {
         console.log("invalid");
        }*/


         /*EVEN NUMBER FROM 0-100*/

         /*for(let i=0;i<=100;i++)
         {
            if(i % 2 === 0)
            {
            console.log("numbers from 0-100",i);
            }
         }*/



            /*print NUMBER FROM 0-100
             for(let i=1;i<=500;i++)
             {
               console.log("numbers from 1-500",i);
             }*/

               


               /*odd NUMBER FROM 0-100
               for(let i=0;i<=100;i++)
               {
                  if(i%2!=0) 
                  {
                     console.log("odd numbers will be from 0-100 are",i)
                  }
               }*/



                  /*Find the sum of numbers from 1 to 10*/
                  /*let sum=0;
                  for(let i=1;i<=10;i++)
                  {
                      //yaha pe yeh phle sum karra hai 
                     sum=sum+i;
                  }console.log("print sum from 1-10",sum); */// or yeh line print 
                  

                  //dekho ab flow kese hoga 
                  //step 1 code upas se start hoga run hona 
                  //step 2 sum ki vale 0 hui 
                  //step 3 for loop meh aaya 
                  //condition chek hui ki i ki valke 1 se lekear 10 se choti hai true hai phle i 1 hai 
                  //loop ke andar aaya
                  //ab sum hua toh value hui 1phle case ke like jab i 1 hai tab 
                  //fir hus cansole 

                  //toh phle kya hora tha 0 print hora tha ab kya hoga 1 se hoga console meh print chalo dekhte hai //yeh isliye hua na meenu kyuki phle hum console
                  //karre the fir add abhi hum add phle jkarre for console 

                  // dekho abhi bhi sum toh hora hai vo utna lekin print nahi hora kyuki loop ki condition false ho jari hai toh andar nahi aara 
         










                 /* Print the multiplication table of 5

                 for(i=1;i<=10;i++)
                 {
                  console.log(5*i);
                 }*/


                
                
                
               /* i=1;
                  while(i<=10){
                     i++;
                  }
                  console.log(5*i);*/


                  /*factorial of 5*/


                 /* let fact=1;
                  let i=1;
                  while(i<=5)
                  {
                     fact=fact*i;
                     i++;
                  }console.log("factorial will be",fact)*/



                  
                   /*let fact=1;

                  for(i=1;i<=5;i++)
                  {
                     fact=fact*i;
                     console.log("factorial will be",fact)
                  }*/





                    /* print numbers divisible by 3 from 1–50*/

                    /*for(i=1;i<=50;i++)
                    {
                     if(i%3===0)
                        console.log("list of numbers divisible by 3 are",i)
                    }*/






                     /*Find the sum of even numbers between 1–100
                     let sum=0;
                     for(i=1;i<=100;i++)
                  {
                     if(i%2===0)
                        sum=sum+i
                  }console.log("sum of even numbers",sum)*/




                  /*make a game in which the user have to enter the number by guessing the correct number and then print it on the console

                  let correctNumber=25;
                  let guessNumber=prompt("enter the number");
                  
                     while(guessNumber!=correctNumber)
                        {
                           guessNumber=prompt("enter the number again");
                        }
                     
                  console.log("you won");*/


/*-----------------------------------------------------------------------------------------------------------------------------------------*/

                  /*string questions

                  let name = "meena"
                  name=name.replace("m","a");
                  console.log(name+name.length);*/




                  /*count the numbers in the string
                   let course="computerScience";
                   console.log(course.length)*/



                   /*find 6th value in the in the string
                   
                   let course="computerScience";
                   console.log(course[6])*/


                   /*find the sentance in the string
                   let pharse="God is love";
                   console.log(pharse.includes("love"));*/




                   /*--------------------------------------------------------------------------------------------------------------------------------------*/

                   /*arrays -print the number of items in the array

                   let students=["meena","mayank","mugri","Aarav", "Teena", "Ravi", "Anu", "Sita",
  "Rahul", "Pooja", "Karan", "Neha", "Amit",
  "Priya", "Vikram", "Sneha", "Arjun", "Kavya",
  "Rohit", "Nisha", "Manoj", "Divya", "Suresh",
  "Isha", "Deepak", "Rina", "Sunil", "Alka",
  "Nitin", "Payal", "Ajay", "Komal", "Sanjay",
  "Reena", "Mohit", "Tina", "Yash", "Kriti",
  "Harsh", "Pallavi", "Gaurav", "Monika", "Rakesh",
  "Shreya", "Vikas", "Asha", "Lokesh", "Bhavya",
  "Prakash", "Nandini", "Sahil", "Ritu", "Kunal"];
                  
                  students[5] = "Meenu";
                   for(i=0;i<=students.length-1;i++){
                     // console.log(students[5]);
                  console.log(students[i]);
                   }*/

                   

                  
/*for of syntax-for(let el of var)
                  let colleges=["btkit","gbpant","iit","nit"];
                  for(let institutes of colleges)
                     console.log("best Institutes of India are" ,institutes)*/

                  

/*find the average of the marks of the students in the aaray

let marks=[50,55,30,70,65]
let sum=0;
for(i=0;i<=marks.length-1;i++)
   sum=sum+marks[i]
   {
   console.log(sum)
}
let average=sum/marks.length
console.log("average marks of students of the class will be=",average)*/




/*let prices = [400, 500, 200, 700];

for (let i = 0; i < prices.length; i++) {
  // calculate 10% off
  let discount = prices[i]  / 10;

  // subtract discount from original price
  prices[i] = prices[i] - discount;
}

console.log(prices);*/




/*PUSH methods in js

let students=["meena","Nitin", "Payal", "Ajay", "Komal", "Sanjay"]
students.push("Reena", "Mohit", "Tina", "Yash", "Kriti",
  "Harsh", "Pallavi", "Gaurav", "Monika");
  console.log("added student",students)*/




/*push and pop 

  let numbers = [1, 2];

numbers.push(3);
numbers.push(4);


console.log(numbers);*/





/*create an array to store the companies*/
//remove first company

//remove accenture and add mahindra in its place
//add amazon at the end//
//unshift use to add the element in first
//shift is use to remove elemt in first
//push is use to add element in last
//pop is use to remove element in last

//let companies=["google","ibm","wipro","hcl","accenture","uber"]
//companies.shift("google")

//companies.splice(2,1,"mahindra")

/*let companies=["google","ibm","wipro","hcl","accenture","uber"]
companies.pop("uber")
companies.push("amazon")
console.log(companies)*/




/*----------------------------------------------------------------------------------------------------------------------*/

/*FUNCTIONSS*/

/*function myFunction(){
console.log("my name is meena");
console.log("my age is 24");
}
myFunction();
myFunction();
myFunction();
myFunction();*/


/*adding two numbers


function sum(a,b){
console.log(a+b)

}
console.log(2+5)*/


/*arrow function-compact way to write functions

let Sum=(a,b)=>{
   console.log(a+b);
};
Sum(5,5)*/





/*multiplication arrow fn
let mul=(a,b)=>{
   console.log(a*b);
}
mul(5,5)*/







/*peint the number of vowels in the string
function vowelsCounting(str){
   let vowels="aeious";
   for(i=0;i < str.length;i++){
      if
      (
         str[i]==="a" ||
         str[i]==="e" ||
         str[i]==="i" ||
         str[i]==="o" ||
         str[i]==="u"
      )
      {
         console.log(str[i])
      }

   }
}
vowelsCounting("hello");*/





/*foreach loop  suntax =array.forEach(function(item) {
  // code to run for each item
});



arrow function se = fruits.forEach((fruit) => {
  console.log(fruit);
});


let number=[1,2,3,4,5]
number.forEach((nums) =>{console.log(nums*nums);
});



let cube=[2,3,4,5]

cube.forEach((cubing)=>{

   console.log(cubing*cubing*cubing);
});*/



/*
console.log(window.document);
console.log(document.body);*/



console.log(window.document.body);




   



     
                  







               

                    








        







