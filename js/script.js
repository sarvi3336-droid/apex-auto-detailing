window.addEventListener("scroll", () => {

if(window.scrollY > 100){

document.body.classList.add("blur-active");

}
else{

document.body.classList.remove("blur-active");

}

});