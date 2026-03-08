const starCanvas = document.getElementById("stars")
const starCtx = starCanvas.getContext("2d")

starCanvas.width = window.innerWidth
starCanvas.height = window.innerHeight

let stars = []

for(let i=0;i<120;i++){
stars.push({
x:Math.random()*starCanvas.width,
y:Math.random()*starCanvas.height,
size:Math.random()*3,
speed:Math.random()*2+1
})
}

function drawStars(){

starCtx.clearRect(0,0,starCanvas.width,starCanvas.height)

starCtx.fillStyle="white"

stars.forEach(star=>{

star.beginPath
starCtx.beginPath()

starCtx.arc(star.x,star.y,star.size,0,Math.PI*2)
starCtx.fill()

star.y += star.speed

if(star.y > starCanvas.height){
star.y = 0
star.x = Math.random()*starCanvas.width
}

})

requestAnimationFrame(drawStars)

}

drawStars()
const popup = document.getElementById("popup")

function openEnvelope(){

const env = document.querySelector(".envelope")


env.classList.add("open")

setTimeout(()=>{

document.getElementById("envelopePage").style.display="none"
document.getElementById("popup").style.display="block"

},1200)

}

function nextPage(){
document.getElementById("page1").style.display="none"
document.getElementById("page2").style.display="block"
}

function showQuestion(){
document.getElementById("page2").style.display="none"
document.getElementById("page3").style.display="block"
}

function yes(){
    document.getElementById("music").play()
    document.getElementById("page3").style.display="none"
    document.getElementById("page4").style.display="block"
    startFirework()

}

function moveButton(btn){
btn.style.position="absolute"
btn.style.top=Math.random()*80+"%"
btn.style.left=Math.random()*80+"%"
}

const canvas = document.getElementById("firework")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles=[]

function startFirework(){

setInterval(()=>{

for(let i=0;i<100;i++){

particles.push({
x:canvas.width/2,
y:canvas.height/2,
vx:(Math.random()-0.5)*6,
vy:(Math.random()-0.5)*6,
life:100
})

}

},500)

animate()

}

function animate(){

requestAnimationFrame(animate)

ctx.fillStyle="rgba(0,0,0,0.1)"
ctx.fillRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.x+=p.vx
p.y+=p.vy
p.life--

ctx.fillStyle="yellow"
ctx.fillRect(p.x,p.y,3,3)

})

particles=particles.filter(p=>p.life>0)

}



