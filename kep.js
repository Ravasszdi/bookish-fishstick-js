let bodyElem = document.querySelector("body");

bodyElem.innerHTML = `<div id="kepes"><img id="kep" src="kepek/helyesMihalyUr.png" alt="asd"><p id="szoveg"></p></div>`;
let pElem = document.getElementById("szoveg");
let kepElem = document.getElementById("kep");
pElem.innerHTML = "Ez egy kép ahogy egy AI-val beszélgetek aki a volt osztály társamat utánozza.";
kepElem.addEventListener("mouseover", function(){
    console.log("asdasdasdawdasda")
    pElem.classList.remove("null");
})
kepElem.addEventListener("mouseleave", function(){
    console.log("12312412412431")
    pElem.classList.add("null");
})