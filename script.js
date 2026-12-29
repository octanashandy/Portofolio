
// Menu navigasi
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("active");
}

// Tombol kembali ke atas
const topBtn = document.getElementById("topBtn");

window.onscroll = function() {
    if (document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Animasi sederhana saat halaman dibuka
window.addEventListener("load", function() {
    console.log("Website Portofolio berhasil dibuka!");
});
