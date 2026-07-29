// =========================
// ELEMENT
// =========================

const loader = document.getElementById("loader");
const loadingProgress = document.getElementById("loadingProgress");
const loadingText = document.getElementById("loadingText");

const home = document.getElementById("home");
const giftPage = document.getElementById("giftPage");
const letterPage = document.getElementById("letterPage");
const endPage = document.getElementById("endPage");

const musicPlayer = document.getElementById("musicPlayer");
const toggleMusic = document.getElementById("toggleMusic");

const startBtn = document.getElementById("startBtn");
const gift = document.getElementById("gift");
const finish = document.getElementById("finish");

const message = document.getElementById("message");

// =========================
// LOADING
// =========================

let load = 0;

let loading = setInterval(() => {

    load++;

    loadingProgress.style.width = load + "%";
    loadingText.innerHTML = load + "%";

    if (load >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }

}, 30);

// =========================
// MUSIC PLAYER
// =========================

const playlist = [

    {
        title: "Teh Hijau",
        artist: "Tulus",
        file: "assets/music/lagu1.mp3",
        cover: "assets/images/cover.jpeg"
    },

    {
        title: "Jatuh suka",
        artist: "Tulus",
        file: "assets/music/lagu2.mp3",
        cover: "assets/images/cover2.jpeg"
    },

    {
        title: "Shape of my heart",
        artist: "Backstreet Boys",
        file: "assets/music/lagu3.mp3",
        cover: "assets/images/cover3.jpeg"
    }

];

let index = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("previous");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("albumCover");

const seek = document.getElementById("seek");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("currentTime");
const endTime = document.getElementById("end");

// =========================
// LOAD SONG
// =========================

function loadSong() {

    let song = playlist[index];

    audio.src = song.file;

    title.innerHTML = song.title;
    artist.innerHTML = song.artist;
    cover.src = song.cover;

    seek.value = 0;
    currentTime.innerHTML = "0:00";
    endTime.innerHTML = "0:00";

}

loadSong();


// =========================
// PLAY / PAUSE
// =========================

playBtn.onclick = () => {

    if (audio.paused) {

        audio.play();
        playBtn.innerHTML = "⏸";

    } else {

        audio.pause();
        playBtn.innerHTML = "▶️";

    }

};


// =========================
// NEXT SONG
// =========================

nextBtn.onclick = () => {

    index++;

    if (index >= playlist.length) {
        index = 0;
    }

    loadSong();

    audio.play();

    playBtn.innerHTML = "⏸";

};


// =========================
// PREVIOUS SONG
// =========================

prevBtn.onclick = () => {

    index--;

    if (index < 0) {
        index = playlist.length - 1;
    }

    loadSong();

    audio.play();

    playBtn.innerHTML = "⏸";

};


// =========================
// VOLUME
// =========================

volume.oninput = () => {

    audio.volume = volume.value;

};


// =========================
// PROGRESS BAR
// =========================

audio.ontimeupdate = () => {

    seek.max = audio.duration || 0;
    seek.value = audio.currentTime;

    currentTime.innerHTML = formatTime(audio.currentTime);
    endTime.innerHTML = formatTime(audio.duration);

};

seek.oninput = () => {

    audio.currentTime = seek.value;

};


// =========================
// AUTO NEXT
// =========================

audio.onended = () => {

    nextBtn.click();

};
// =========================
// START BUTTON
// =========================

startBtn.onclick = () => {

    home.classList.add("hide");
    giftPage.classList.remove("hide");

    audio.play();
    playBtn.innerHTML = "⏸";

};


// =========================
// GIFT OPEN
// =========================

gift.onclick = () => {

    gift.classList.add("open");

    setTimeout(() => {

        giftPage.classList.add("hide");
        letterPage.classList.remove("hide");

        typeWriter();

        firework(
            window.innerWidth / 2,
            window.innerHeight / 2
        );

        confetti();

    }, 1500);

};


// =========================
// TYPEWRITER
// =========================

let text = `Selamat ulang tahun ❤️

Semoga panjang umur,
sehat selalu,
dan semua impianmu tercapai.

Terima kasih sudah menjadi seseorang
yang sangat berarti.

Semoga hari ini penuh kebahagiaan.

Happy Birthday 🎂❤️`;

let char = 0;

function typeWriter() {

    message.innerHTML = "";
    char = 0;

    function write() {

        if (char < text.length) {

            message.innerHTML += text.charAt(char);
            char++;

            setTimeout(write, 45);

        }

    }

    write();

}


// =========================
// FINISH
// =========================

finish.onclick = () => {

    letterPage.classList.add("hide");
    endPage.classList.remove("hide");

    confetti();

};
toggleMusic.onclick = () => {

    musicPlayer.classList.toggle("minimize");

    if (musicPlayer.classList.contains("minimize")) {
        toggleMusic.innerHTML = "+";
    } else {
        toggleMusic.innerHTML = "−";
    }

};
setInterval(()=>{

    let heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.top="-30px";
    heart.style.fontSize=(15+Math.random()*20)+"px";
    heart.style.color="#ff7eb3";
    heart.style.opacity=".8";
    heart.style.pointerEvents="none";
    heart.style.transition="8s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.top="110vh";
        heart.style.transform="rotate(360deg)";

    },50);

    setTimeout(()=>{

        heart.remove();

    },8000);

},600);