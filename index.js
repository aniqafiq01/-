

const introVideoWrapper = document.getElementById("intro-video");
const actualVideo = introVideoWrapper ? introVideoWrapper.querySelector("video") : null;
const introVideo = document.getElementById("intro-video");
const skipBtn = document.getElementById("skip-btn");
const videopage = document.getElementById("video-page");
const mainpage = document.getElementById("main-page");

if (actualVideo) {
    actualVideo.addEventListener("ended", goToNextPage);
}

if (skipBtn) {
    skipBtn.addEventListener("click", goToNextPage);
}

function goToNextPage() {
    if (actualVideo) {
        actualVideo.pause();
    }

    if (videopage) {
        videopage.style.display = "none";
    }

    if (mainpage) { 
        mainpage.style.display = "block";
    }
}

// page video tamat, pergi ke main page

const startButton = document.getElementById("main-btn");
const mainPage = document.getElementById("main-page");
const qwdLvl1 = document.getElementById("qawaid-lvl-1");
const qwdLvl2 = document.getElementById("qawaid-lvl-2");
const qwdLvl3 = document.getElementById("qawaid-lvl-3");
const qwdLvl4 = document.getElementById("qawaid-lvl-4");
const qwdLvl5 = document.getElementById("qawaid-lvl-5");
const qwdLvl6 = document.getElementById("qawaid-lvl-6");
const btnBack = document.getElementById("back-to-main");

qwdLvl1.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl1.html"; 
});

qwdLvl2.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl2.html"; 
});

qwdLvl3.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl3.html"; 
});

qwdLvl4.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl4.html"; 
});

qwdLvl5.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl5.html"; 
});

qwdLvl6.addEventListener("click", function() {
    window.location.href = "./qawaidlevel/qawaidlvl6.html"; 
});