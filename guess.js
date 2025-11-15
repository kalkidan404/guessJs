let input=document.querySelector(".input");
let submit=document.querySelector(".submit");
let holder=document.querySelector(".holder");
function comp(){
let random=1+Math.floor(Math.random()*1000);
return random;
}

random=comp();
let attempts=0;
submit.addEventListener("click",(event)=>{
    ++attempts;
    event.preventDefault();
    let result=Number(input.value);
if (!input.value.trim()) {
    holder.textContent = "Please enter a number!";
    return;
  }

    if(result===random){
holder.textContent="excellent that is It at try"+ attempts;
    }else if(result>random){
        holder.textContent="nope too high";
    }else{
        holder.textContent="nope too low";
    }

})