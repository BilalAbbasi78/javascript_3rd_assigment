var age= prompt ("pleace enter your age" );
age= Number( age ) ;
    if (age  <13 ) { 
    console.log("child");
    } else if (age  >=13 && age<=19) { 
        console.log("Teenager");
        
        
    } else  {  
        console.log("adult");
        
        
    }
    
    

 var number= prompt("Enter a number");
 number= Number(number);
 if (number % 2===0 && number %3===0 ){ 
    console.log("Divisible by both");
 } else {
    console.log("Not divisible by both");
    
 }
    
    
 var pass =prompt("Write a password");
 if (pass === "sylani123"  ) {
    console.log("Access Granted");
    
    
 }else{
    console.log("Access Denied");
    
 }
  


 var number1 =prompt("Enter number 1");
 var number2 = prompt("Enter number 2 ");
 number1=Number (number1);
 number2=Number(number2);
 if (number1>number2) { 
    console.log("larger number is " + number1);

 }else if ( number2>number1){
    console.log("larger number is " + number2);
    
 }
 
 
 else{
    console.log("");
    
 }

 var arr = [ "black", "blue" ,"red" , "pink", "gray" ];
 var firstcolor= arr [0];
 lastcolor =arr[4];

alert( firstcolor  );
alert(lastcolor);






fruit =["apple", "banana,", "graps"]
fruit.push ("kiwi"); 
 console.log(fruit);
 


 var city =["lahore","karachi","islamabad","pindi"];
  city.shift (0);
  console.log(city);

 


  var num= [10, 20, 30, 40, 50];
  num.splice(2,1);
  console.log(num);


  var no =[100, 200, 300, 400, 500];
  no.splice(1,4 ,);
  console.log(no);
  
  