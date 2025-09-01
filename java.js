console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('./songs/1.mp3');
let masterplay = document.getElementById("masterPlay");
let MyProgressBar = document.getElementById("MyProgressBar");
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
  { songName: "AUR | Kabhi Mein Kabhi Tum", filepath: "./songs/1.mp3", coverpath: "./covers/1.jpeg" },
  { songName: "aleemrk - Cold Hours", filepath: "./songs/2.mp3", coverpath: "./covers/2.jpg" },
  { songName: "HASEEN - TALWIINDER", filepath: "./songs/3.mp3", coverpath: "./covers/3.jpeg" },
  { songName: "Bayaan - Maand", filepath: "./songs/4.mp3", coverpath: "./covers/4.jpeg" },
  { songName: "Afusic - Pal Pal", filepath: "./songs/5.mp3", coverpath: "./covers/5.jpeg" },
  { songName: "Afsanay - Young Stunners", filepath: "./songs/6.mp3", coverpath: "./covers/6.jpeg" },
  { songName: "Softly - Karan Aujla", filepath: "./songs/7.mp3", coverpath: "./covers/7.jpeg" },
  { songName: "Wavy - Karan Aujla", filepath: "./songs/8.mp3", coverpath: "./covers/8.jpeg" },
  { songName: "Qatal - Guru Randhawa", filepath: "./songs/9.mp3", coverpath: "./covers/9.jpeg" },
];

// Update UI with song data
songItems.forEach((element, i) => {
  element.getElementsByTagName("img")[0].src = songs[i].coverpath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Play/Pause button
masterplay.addEventListener('click', () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterplay.classList.remove('fa-pause-circle');
    masterplay.classList.add('fa-play-circle');
    gif.style.opacity = 0;
  }
});

// Time update for progress bar
audioElement.addEventListener('timeupdate', () => {
  let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  MyProgressBar.value = progress;
});

MyProgressBar.addEventListener('change', () => {
  audioElement.currentTime = (MyProgressBar.value * audioElement.duration) / 100;
});

const makeAllPlays = () => {
  Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.classList.remove('fa-pause-circle');
    element.classList.add('fa-play-circle');
  });
};

// Click on song in the list
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
  element.addEventListener('click', (e) => {
    makeAllPlays();
    songIndex = parseInt(e.target.id);
    e.target.classList.remove('fa-play-circle');
    e.target.classList.add('fa-pause-circle');
    audioElement.src = songs[songIndex].filepath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    gif.style.opacity = 1;
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
  });
});

// ✅ Corrected next button logic
document.getElementById('next').addEventListener('click', () => {
  songIndex = (songIndex + 1) % songs.length;
  audioElement.src = songs[songIndex].filepath;
  masterSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  gif.style.opacity = 1;
  masterplay.classList.remove('fa-play-circle');
  masterplay.classList.add('fa-pause-circle');
});

// ✅ Corrected previous button logic
document.getElementById('previous').addEventListener('click', () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  audioElement.src = songs[songIndex].filepath;
  masterSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  gif.style.opacity = 1;
  masterplay.classList.remove('fa-play-circle');
  masterplay.classList.add('fa-pause-circle');
});
