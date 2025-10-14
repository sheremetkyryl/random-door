const e=document.querySelector("[data-list]"),t=document.querySelector(".reset"),d=document.querySelector(".door__result"),o=document.querySelectorAll("[data-door]");e.addEventListener("click",handleDoor),t.addEventListener("click",e=>{isClicked=!1,t.disabled=!0,o.forEach(e=>e.disabled=!1),d.textContent=""});
//# sourceMappingURL=random-door.5789f306.js.map
