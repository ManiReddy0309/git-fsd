function generateTable(){
var num=prompt("Enter a number:");
var outputDiv=document.getElementById("output");
num=Number(num);
var result="<h3> Table of" +num+ " </h3>";
for(var i=1;i<=10;i++){
result +=num+ "x" + i + "=" +(num*i)+"<br>";
}
outputDiv.innerHTML=result;
}