var userName=prompt("Enter Your Name")
if(isNaN(userName)){
  
var rollNumb=prompt("Enter Your Roll Number")
if(!isNaN(rollNumb)){
       
var clss=prompt("Enter Your Class")
if(!isNaN(clss)){
        

if(clss =="9" || clss =="10"){
 var eng=+prompt("enter your english marks ")
 if (!isNaN(eng)){
   var urdu=+prompt("enter your urdu marks ")
   if(!isNaN(urdu)){
     var maths=+prompt("enter your maths marks ")  
     if(!isNaN(maths)){
 var obtainedMarksofMatricAndNinth= eng + urdu + maths ;
 var  totalpercentageOFNine=obtainedMarksofMatricAndNinth/300 * 100;
 if (totalpercentageOFNine >= 90 && totalpercentageOFNine <= 100 ){
  var grading=" 🌟 Outstanding performance! You’ve scored above 90%. Keep up the amazing work — the sky is the limit!"
 }
 else if(totalpercentageOFNine >= 80 && totalpercentageOFNine <= 89 ){
var grading="🎉 Your Grade is 'A1'"
 }
 else if(totalpercentageOFNine >= 70 && totalpercentageOFNine <= 79  ){
var grading="👏 Your Grade is 'A'"
 }
 else if(totalpercentageOFNine >= 60 && totalpercentageOFNine <= 69  ){
var grading="👍 Your Grade is 'B'"
 }
 else if(totalpercentageOFNine >= 50 &&totalpercentageOFNine <= 59  ){
var grading="🙂 Your Grade is 'C'"
 }
 else {
var grading="❌ Your Are Fail..Keep It Up"
 }

document.writeln(`
    <table class="table">
  <thead>
    <tr>
      <th scope="col">S.no</th>
      <th scope="col">Subject</th>
      <th scope="col">Marks</th>
    
    </tr>
  </thead>
  <tbody>
    <tr>
      <td scope="row">1</td>
      <td>english</td>
      <td>${eng}</td>
      
    </tr>
    <tr>
      <td scope="row">2</td>
      <td>urdu</td>
      <td>${urdu}</td>
    
    </tr>
    <tr>
      <td scope="row">3</td>
      <td>maths</td>
      <td>${maths}</td>
    
    </tr>
     <tr>
      <td scope="row"></td>
      <td scope="row">Total Marks</td>
      <td scope="row ">${obtainedMarksofMatricAndNinth}</td>
    </tr>
     <tr>
      <td scope="row"></td>
      <td scope="row">percentage</td>
      <td scope="row ">${parseInt(totalpercentageOFNine)+"%"}</td>
    </tr>
     <tr>
      <td scope="row"></td>
      <td scope="row ">${grading}</td>
    </tr>
  
  </tbody>
</table>
`)
}else if (maths==""){
alert("must enter marks")
 }else{
  alert("enter only number")
 }

}
else if (urdu==""){
alert("must enter marks")
 }else{
  alert("enter only number")
 }


 }

    else if (eng==""){
alert("must enter marks")
 }else{
  alert("enter only number")
 }

     
 }




//  var obtainedMarksofMatricAndNinth= eng + urdu + maths ;
//  var  totalpercentageOFNine=obtainedMarksofMatricAndNinth/300 * 100;
//  if (totalpercentageOFNine >= 90&& totalpercentageOFNine <= 100 ){
//   var grading=" 🌟 Outstanding performance! You’ve scored above 90%. Keep up the amazing work — the sky is the limit!"
//  }
//  else if(totalpercentageOFNine >= 80 && totalpercentageOFNine <= 89 ){
// var grading="🎉 Your Grade is 'A1'"
//  }
//  else if(totalpercentageOFNine >= 70 && totalpercentageOFNine <= 79  ){
// var grading="👏 Your Grade is 'A'"



 else if (clss=="11" || clss=="12"){
  var physics=+prompt("enter your pysics marks ")
  
 var chemistry=+prompt("enter chemistry  marks ")
 var biology=+prompt("enter your biology marks ") 
   var obtainedMarksofFirstAndSecondYear=physics + chemistry + biology
 var percentageOfFirstAndSecondYear= obtainedMarksofFirstAndSecondYear/300 * 100
 if (percentageOfFirstAndSecondYear >= 90 && percentageOfFirstAndSecondYear <= 100 ){
  var grade=" 🌟 Outstanding performance! You’ve scored above 90%. Keep up the amazing work — the sky is the limit!"
 }
 else if(percentageOfFirstAndSecondYear >= 80 && percentageOfFirstAndSecondYear <= 89 ){
var grade="🎉 Your Grade is 'A1'"
 }
 else if(percentageOfFirstAndSecondYear >= 70 && percentageOfFirstAndSecondYear <= 79  ){
var grade="👏 Your Grade is 'A'"
 }
 else if(percentageOfFirstAndSecondYear >= 60 && percentageOfFirstAndSecondYea <= 69  ){
var grade="👍 Your Grade is 'B'"
 }
 else if(percentageOfFirstAndSecondYear >= 50 &&percentageOfFirstAndSecondYear <= 59  ){
var grading="🙂 Your Grade is 'C'"
 }
 else {
var grade="❌ Your Are Fail..Keep It Up"
 }

   document.writeln(`
    <table class="table">
  <thead>
    <tr>
      <th scope="col">S.no</th>
      <th scope="col">Subject</th>
      <th scope="col">Marks</th>
    
    </tr>
  </thead>
  <tbody>
    <tr>
      <td scope="row">1</td>
      <td>physics</td>
      <td>${physics}</td>
      
    </tr>
    <tr>
      <td scope="row">2</td>
      <td>chemistry</td>
      <td>${chemistry}</td>
    
    </tr>
    <tr>
      <td scope="row">3</td>
      <td>biology</td>
      <td>${biology}</td>
    
    </tr>
      <tr>
      <td scope="row"></td>
      <td scope="row" class=" pt-3">Total Marks</td>
      <td scope="row ">${obtainedMarksofFirstAndSecondYear}</td>
    </tr>
    </tr>
      <tr>
      <td scope="row"></td>
      <td scope="row" style="color="yellow""> Percentage</td>
      <td scope="row ">${parseInt(percentageOfFirstAndSecondYear) +"%"}</td>
    </tr>
    </tr>
      <tr>
      <td scope="row"></td>
      <td scope="row ">${grade}</td>
    </tr>
  </tbody>
</table>
`)
}
}
 
else if(clss>=13) {
    var msg=alert("apna programm khud develop kro")
}
else if (clss==""){
var mustclss=alert("Must Enter your class ")
}
else{
    var clssNum=alert("Enter Only Number")
}

}
else if(userName=="") {
    var nameMust=alert("Must Enter Your Name")
}
else {
    var onlyNum=alert("enter only Number")
}

} 
else if(userName =="") {
    var noEmpty=alert("Must Enter Your Name")
}else{
    var onlyName=alert("Please Enter Only Name")
}


