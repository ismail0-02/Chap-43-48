console.log("Hello World!");


function click() {
   alert("Thank you for purchasing a phone from us!");    
}


function del(data){
 data.parentElement.parentElement.remove();
   
}
var count = 0;
var para = document.getElementById("para");
function add(){
   para.innerText= ++count;
}

function sub(){
   para.innerText= --count;
}