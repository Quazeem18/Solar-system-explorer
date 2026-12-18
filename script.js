const video = document.getElementById('solarVideo');
const playButton = document.getElementById('videoPlay');
const videoHelp = document.getElementById('videoHelp');

// Browsers may block autoplay even when muted. The visible control lets visitors start it.
if (video) {
  video.muted = true;
  const attemptAutoplay = video.play();
  if (attemptAutoplay && typeof attemptAutoplay.catch === 'function') {
    attemptAutoplay.catch(() => {
      videoHelp.textContent = 'Autoplay was blocked by your browser. Press Play video to start.';
    });
  }
  video.addEventListener('error', () => {
    videoHelp.textContent = 'Video file not found. Check that solar-system.mp4 is uploaded beside index.html in GitHub.';
  });
}
if (playButton && video) {
  playButton.addEventListener('click', async () => {
    if (video.paused) {
      try { await video.play(); playButton.textContent = 'Ⅱ Pause video'; }
      catch { videoHelp.textContent = 'The video could not load. Check the MP4 file and its name.'; }
    } else {
      video.pause(); playButton.textContent = '▶ Play video';
    }
  });
  video.addEventListener('play', () => { playButton.textContent = 'Ⅱ Pause video'; });
  video.addEventListener('pause', () => { playButton.textContent = '▶ Play video'; });
}
