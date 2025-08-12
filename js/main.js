let toggle = document.querySelector(".header .toggle-menu").onclick = function () {
    document.querySelector(".header nav").classList.toggle("open");
};
window.onscroll = function () {
    document.querySelector(".header nav").classList.remove("open");
};