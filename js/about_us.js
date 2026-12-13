let burgerBtn = document.querySelector(".buger-icon-box"),
    burgerMenu = document.querySelector(".burger-menu")

burgerBtn.onclick = function () {
    console.log(1)
    burgerMenu.classList.toggle("dn")
}