const music=document.getElementById("music")

/* PLAYLIST SHUFFLE */

let playlist=[
"music/yoko.mp3",
"music/nsqk.mp3",
"music/cafe.mp3",
"music/frank.mp3",
"music/humbe.mp3",
"music/viento.mp3",
"music/girl.mp3"
]

let shuffled=[]
let currentIndex=0

function mezclarLista(){

shuffled=[...playlist]

for(let i=shuffled.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1))
;[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]

}

currentIndex=0

}

mezclarLista()

function siguienteCancion(){

if(currentIndex>=shuffled.length){

mezclarLista()

}

music.src=shuffled[currentIndex]

currentIndex++

}

/* FADE IN MUSICA */

function fadeInMusic(){

siguienteCancion()

music.volume=0
music.play()

let v=0

let fade=setInterval(()=>{

if(v<1){

v+=0.02
music.volume=v

}else{

clearInterval(fade)

}

},200)

}

music.addEventListener("ended",()=>{

siguienteCancion()
music.play()

})

/* ESPACIO */

const canvas=document.getElementById("space")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let stars=[]

for(let i=0;i<200;i++){

stars.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2,
s:Math.random()*0.5

})

}

function space(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="white"

stars.forEach(star=>{

ctx.beginPath()
ctx.arc(star.x,star.y,star.r,0,Math.PI*2)
ctx.fill()

star.y+=star.s

if(star.y>canvas.height){

star.y=0
star.x=Math.random()*canvas.width

}

})

requestAnimationFrame(space)

}

space()

/* CORAZON */

let palabras=[]
let beat=0

for(let i=0;i<180;i++){

let t=Math.random()*Math.PI*2

let x=16*Math.pow(Math.sin(t),3)

let y=
13*Math.cos(t)
-5*Math.cos(2*t)
-2*Math.cos(3*t)
-Math.cos(4*t)

let span=document.createElement("span")

span.className="word"
span.innerText="te amowowo"

document.body.appendChild(span)

palabras.push({
el:span,
x:x*18,
y:-y*18
})

}

function animarCorazon(){

let cx=window.innerWidth/2
let cy=window.innerHeight/2

beat+=0.05
let pulse=1+Math.sin(beat)*0.05

palabras.forEach(p=>{

let x=cx+p.x*pulse
let y=cy+p.y*pulse

p.el.style.left=x+"px"
p.el.style.top=y+"px"

})

requestAnimationFrame(animarCorazon)

}

animarCorazon()

/* CLICK */

document.addEventListener("click",()=>{

palabras.forEach(p=>{

let ang=Math.random()*Math.PI*2
let dist=900

p.el.style.transform=
`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px)`

p.el.style.opacity=0

})

setTimeout(()=>{

music.currentTime=0
fadeInMusic()

document.getElementById("marco").style.opacity=1

crearMarco()

},4000)

})

/* FOTOS */

let marco=document.getElementById("marco")

let fotos=[]

for(let i=1;i<=43;i++){

fotos.push("fotos/foto"+i+".jpeg")

}

let usadas=[]

function shuffle(a){

for(let i=a.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1))
;[a[i],a[j]]=[a[j],a[i]]

}

}

function crearMarco(){

shuffle(fotos)

let w=marco.offsetWidth
let h=marco.offsetHeight

let size=110

let top=10
let side=11

let index=0

for(let i=0;i<top;i++){

crearFoto((w/top)*i+(w/top)/2-size/2,0,index++)

}

for(let i=0;i<side;i++){

crearFoto(w-size,(h/side)*i+(h/side)/2-size/2,index++)

}

for(let i=0;i<top;i++){

crearFoto((w/top)*i+(w/top)/2-size/2,h-size,index++)

}

for(let i=0;i<side;i++){

crearFoto(0,(h/side)*i+(h/side)/2-size/2,index++)

}

setInterval(cambiarFotos,7000)

}

function crearFoto(x,y,i){

let img=document.createElement("img")

img.className="foto"

img.src=fotos[i]

usadas[i]=fotos[i]

img.style.left=x+"px"
img.style.top=y+"px"

let rot=(Math.random()*14)-7

img.style.transform=`rotate(${rot}deg)`

marco.appendChild(img)

}

function cambiarFotos(){

let imgs=[...document.querySelectorAll(".foto")]

shuffle(fotos)

imgs.forEach((img,i)=>{

img.style.opacity=0

setTimeout(()=>{

let nueva
let izquierda=usadas[i-1]
let derecha=usadas[i+1]

do{

nueva=fotos[Math.floor(Math.random()*fotos.length)]

}while(
nueva===usadas[i] ||
nueva===izquierda ||
nueva===derecha
)

usadas[i]=nueva

img.src=nueva

img.style.opacity=1

},1200)

})

}