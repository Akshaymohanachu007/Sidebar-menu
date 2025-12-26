const menuBtn = document.getElementById("menuBtn")
const Sidebar = document.getElementById("Side-bar")
const CloseBtn = document.getElementById("BtnClose")

menuBtn.addEventListener("click", (e)=>{
    Sidebar.classList.add("show");
})

CloseBtn.addEventListener("click",(e)=>{
    Sidebar.classList.remove("show");
})