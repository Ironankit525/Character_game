let word=document.querySelector("h1");
window.addEventListener("keydown",function(a){
    if(a.key===" "){
        word.textContent="Space"
    }else{
        word.textContent=a.key;
    }
})