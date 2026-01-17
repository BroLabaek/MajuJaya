function toggleDark(){
document.body.classList.toggle("dark");
localStorage.setItem("theme",
document.body.classList.contains("dark")?"dark":"light");
}

window.addEventListener("load",()=>{
if(localStorage.getItem("theme")==="dark")
document.body.classList.add("dark");
loading.style.display="none";
});

function scrollToId(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

function filterProject(type){
document.querySelectorAll(".project").forEach(p=>{
p.style.display=(type==="all"||p.classList.contains(type))?"block":"none";
});
}

function sendForm(){
if(!name.value||!email.value){
alert("Nama dan Email wajib diisi");
return false;
}
alert("Pesan terkirim");
return false;
}

document.querySelectorAll("[data-count]").forEach(c=>{
let i=0,end=c.dataset.count;
let x=setInterval(()=>{
i++;c.innerText=i;
if(i==end)clearInterval(x);
},20);
});

window.addEventListener("scroll",()=>{
document.querySelectorAll(".fade").forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-100)
el.classList.add("show");
});
});
