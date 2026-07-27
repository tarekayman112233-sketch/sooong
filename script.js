const button = document.getElementById("musicButton");
const music = document.getElementById("music");

music.volume = 0.75;

function setPlayingState(isPlaying) {
  button.classList.toggle("is-playing", isPlaying);
  button.setAttribute(
    "aria-label",
    isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"
  );
  button.setAttribute(
    "title",
    isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"
  );
}

button.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      setPlayingState(true);
    } else {
      music.pause();
      setPlayingState(false);
    }
  } catch (error) {
    console.error("تعذر تشغيل الأغنية:", error);
    alert("تعذر تشغيل الأغنية. تأكد أن الملف اسمه song.mp3 ومرفوع مع باقي الملفات.");
  }
});

music.addEventListener("ended", () => setPlayingState(false));
music.addEventListener("pause", () => setPlayingState(false));
music.addEventListener("play", () => setPlayingState(true));
