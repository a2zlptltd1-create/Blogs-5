const search = document.getElementById("searchInput");

search.addEventListener("keyup",function(){

const filter=this.value.toLowerCase();

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

const title=card.querySelector("h3").textContent.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

if(btn.innerText==="Read More"){

alert("Article page coming soon.");

}

});

});
