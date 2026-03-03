let bodyElement = document.querySelector("body");
bodyElement.innerHTML = `<p id="szoveg">szöveg</p><button>írj</button>`;
let buttonElem = document.querySelector("button");
let pElem = document.getElementById("szoveg");
buttonElem.addEventListener("click",function (){pElem.innerHTML = "Jó reggelt Vietnám!"})