const password=document.getElementById("password");

const length=document.getElementById("length");

const lengthValue=document.getElementById("lengthValue");

const uppercase=document.getElementById("uppercase");

const lowercase=document.getElementById("lowercase");

const numbers=document.getElementById("numbers");

const symbols=document.getElementById("symbols");

const generate=document.getElementById("generate");

const copy=document.getElementById("copy");

const strength=document.getElementById("strength");

const upper="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lower="abcdefghijklmnopqrstuvwxyz";

const number="0123456789";

const symbol="!@#$%^&*()_+-={}[]<>?/";

length.oninput=()=>{

lengthValue.innerText=length.value;

}

generate.addEventListener("click",()=>{

let chars="";

if(uppercase.checked) chars+=upper;

if(lowercase.checked) chars+=lower;

if(numbers.checked) chars+=number;

if(symbols.checked) chars+=symbol;

if(chars===""){

alert("Select at least one option");

return;

}

let pass="";

for(let i=0;i<length.value;i++){

pass+=chars.charAt(

Math.floor(Math.random()*chars.length)

);

}

password.value=pass;

checkStrength();

});

function checkStrength(){

let score=0;

if(uppercase.checked)score++;

if(lowercase.checked)score++;

if(numbers.checked)score++;

if(symbols.checked)score++;

if(length.value>=16)score++;

if(score<=2){

strength.innerHTML="Strength : Weak";

strength.style.color="red";

}

else if(score<=4){

strength.innerHTML="Strength : Medium";

strength.style.color="orange";

}

else{

strength.innerHTML="Strength : Strong";

strength.style.color="lime";

}

}

copy.addEventListener("click",()=>{

if(password.value==="")return;

navigator.clipboard.writeText(password.value);

copy.innerText="Copied!";

setTimeout(()=>{

copy.innerText="Copy";

},1500);

});

generate.click();