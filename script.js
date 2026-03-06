function mostrarTeste(id){

let testes = document.querySelectorAll(".teste");

testes.forEach(t=>{
t.style.display="none";
});

document.getElementById(id).style.display="block";

}

const canvas = document.getElementById("canvasAstig");

if(canvas){

const ctx = canvas.getContext("2d");

let cx = canvas.width/2;
let cy = canvas.height/2;

for(let i=0;i<360;i+=10){

let ang = i*Math.PI/180;

let x = cx + Math.cos(ang)*150;
let y = cy + Math.sin(ang)*150;

ctx.beginPath();
ctx.moveTo(cx,cy);
ctx.lineTo(x,y);
ctx.stroke();

}

}

const blur = document.getElementById("blurRange");

if(blur){

blur.addEventListener("input",()=>{

let valor = blur.value;

document.getElementById("imagemTeste")
.style.filter="blur("+valor+"px)";

});

}

