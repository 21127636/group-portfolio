
// =========================
// DARK / LIGHT MODE
// =========================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }

});


// =========================
// NAVIGATION ACTIVE EFFECT
// =========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// =========================
// PROFILE DATA
// =========================

const profiles = {

    lan: {
        name: "Tăng Kim Lân",
        id: "MSSV: 21127636",
        avatar: "TL",

        about:
            "Xin chào! Mình là Tăng Kim Lân, một sinh viên đam mê công nghệ, lập trình và phát triển website. Mình thích tìm hiểu những công nghệ mới và xây dựng các sản phẩm phục vụ học tập.",

        role: "Student",

        interests:
            "Programming & Web Development"
    },

    nam: {
        name: "Nhật Nam",
        id: "MSSV: 24127455",
        avatar: "NN",

        about:
            "Xin chào! Mình là Nhật Nam, một sinh viên yêu thích công nghệ và lập trình. Mình luôn muốn học hỏi thêm những kiến thức mới và cùng nhóm phát triển các dự án thú vị.",

        role: "Student",

        interests:
            "Programming & Technology"
    }

};


// =========================
// OPEN PROFILE
// =========================

function openProfile(member) {

    const profile = profiles[member];

    document.getElementById("modalName").textContent =
        profile.name;

    document.getElementById("modalId").textContent =
        profile.id;

    document.getElementById("modalAvatar").textContent =
        profile.avatar;

    document.getElementById("modalAbout").textContent =
        profile.about;

    document.getElementById("modalRole").textContent =
        profile.role;

    document.getElementById("modalInterests").textContent =
        profile.interests;


    // Show modal

    const modal =
        document.getElementById("profileModal");

    modal.style.display = "flex";

}


// =========================
// CLOSE PROFILE
// =========================

function closeProfile() {

    document.getElementById("profileModal")
        .style.display = "none";

}


// =========================
// CLOSE WHEN CLICKING
// OUTSIDE THE MODAL
// =========================

window.addEventListener("click", function(event) {

    const modal =
        document.getElementById("profileModal");

    if (event.target === modal) {
        closeProfile();
    }

});


// =========================
// CLOSE WITH ESC KEY
// =========================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeProfile();
    }

});

