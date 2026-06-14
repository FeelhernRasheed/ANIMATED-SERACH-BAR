const menuBtn = document.getElementById("menuBtn");
const searchBox = document.getElementById("searchBox");

menuBtn.addEventListener("click", function () {

    // Toggle search bar
    searchBox.classList.toggle("active");

    // Toggle menu icon animation
    menuBtn.classList.toggle("active");

    // Change icon ☰ → ✖
    if (menuBtn.classList.contains("active")) {
        menuBtn.innerHTML = "✖";
    } else {
        menuBtn.innerHTML = "☰";
    }

});