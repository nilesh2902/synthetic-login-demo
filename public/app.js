const form=document.getElementById("loginForm");

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const username=document.getElementById("username").value;

const password=document.getElementById("password").value;

const response=await fetch("/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username,
password

})

});

const result=document.getElementById("result");

if(response.status===200){

result.innerHTML="<h3 style='color:green'>Login Successful</h3>";

}
else if(response.status===401){

result.innerHTML="<h3 style='color:red'>Unauthorized</h3>";

}
else{

result.innerHTML="<h3 style='color:red'>Bad Request</h3>";

}

});