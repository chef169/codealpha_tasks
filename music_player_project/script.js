const songs = [
  {
    title: "Sample Song 1",
    artist: "Artist One",
    src: "songs/song1.mp3"
  },
  {
    title: "Sample Song 2",
    artist: "Artist Two",
    src: "songs/song2.mp3"
  },
  {
    title: "Sample Song 3",
    artist: "Artist Three",
    src: "songs/song3.mp3"
  }
];

let currentSong = 0;

const audio = document.getElementById('audio');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const playBtn = document.getElementById('play-btn');
const volumeControl = document.getElementById('volume');
const playlist = document.getElementById('playlist');

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(songs[currentSong]);
  audio.play();
  playBtn.textContent = "⏸";
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(songs[currentSong]);
  audio.play();
  playBtn.textContent = "⏸";
}

audio.addEventListener('timeupdate', updateProgress);

function updateProgress() {
  const { duration, currentTime } = audio;

  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

function setProgress(e) {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}

function formatTime(time) {
  if (isNaN(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

volumeControl.addEventListener('input', () => {
  audio.volume = volumeControl.value;
});

audio.addEventListener('ended', nextSong);

// Playlist
songs.forEach((song, index) => {
  const li = document.createElement('li');
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener('click', () => {
    currentSong = index;
    loadSong(songs[currentSong]);
    audio.play();
    playBtn.textContent = "⏸";
  });
  playlist.appendChild(li);
});

loadSong(songs[currentSong]);
