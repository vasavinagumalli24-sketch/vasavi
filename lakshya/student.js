 function getGrade(marks){
if(marks>=90){
 return "A";
 }
else if(75>=marks<=89){
return "B";
}
else if(50>=marks<=74){
return "C";
}
else{
     return "Fail";
}
 }

let studentMarks=82;
let grade=getGrade(studentMarks);
console.log("Marks: " +studentMarks);
console.log("Grade: "+grade);
