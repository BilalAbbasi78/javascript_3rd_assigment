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
  
  
  var marks =[];
marks.push(+prompt("Enter marks for subject 1 ") );
marks.push(+prompt("Enter marks for subject 2 ") );
marks.push(+prompt("Enter marks for subject 3 ") );

var total= marks[0]+ marks[1] +marks [2];
var avg =total / 3;
console.log("total" +total);
console.log( "average" + avg);


var month = prompt("enter month number ");
if (month === 12 || month <=2) {
    console.log("winter");
    
    
}else if (month >3 && month <= 5){
    console.log("spring");
    
}
else if(  month >=6 && month <=8 ){
    console.log("summer");
    
}
else {
    console.log( "autumn");
    
};




for (var i= 2 ; i <= 20 ; i+=2 ){
   console.log(i);
   

};
 

var names=["ali", "Sara", "Ahmed", "Ayesha"];
for (var i=0 ; i < 4 ; i++){
   console.log(names[i,2]);
   
};


var num=prompt("enter a number");
for(var i=1; i <=10 ; i++){
   console.log(num  ,i ,"=", num* i);
   
};




var number= [2, 4, 6, 8, 10];
for(var i=0 ;i <=0 ;i++ ){
   console.log( number+[i,]);
   
}


var names =prompt("enter ur name");
if(names === "alice" || names ==="bob"){
   console.log("Wellcome!!")
}else{
   console.log("You are not authorized");
   
}

var number = 7;

if (number > 0) {
    
    if (number % 2 === 0) {
        console.log("Positive Even");
    } else {
        console.log("Positive Odd");
    }
} else {
    console.log("Negative number");
}
 


var fruit=['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
fruit.splice(2,0,"mango");{
   console.log(fruit);
   
}
