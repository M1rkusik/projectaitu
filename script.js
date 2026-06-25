function changeTheme() {
    document.body.classList.toggle("dark");
}

function togglePosts() {
    const posts = document.querySelector(".posts-grid");

    if (posts.style.display === "none") {
        posts.style.display = "grid";
    } else {
        posts.style.display = "none";
    }
}

let clicks = 0;

function countClicks() {
    clicks++;
    document.getElementById("counter").textContent =
        "Нажатий: " + clicks;
}

function changeImage() {
    const img = document.querySelector(".avatar img");

    if (img.src.includes("kot.jpg")) {
        img.src = "kot2.jpg";
    } else {
        img.src = "kot.jpg";
    }
}