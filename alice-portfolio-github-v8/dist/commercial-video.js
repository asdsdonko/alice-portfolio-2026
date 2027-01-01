// Upload the original commercial as assets/adlibs/commercial.mp4.
// The player appears automatically only when the actual video is playable.
(() => {
  const video = document.getElementById('adCommercialVideo');
  const pending = document.getElementById('adVideoPending');
  const slot = document.getElementById('adVideo');
  if (!video || !pending || !slot) return;
  const path = 'assets/adlibs/commercial.mp4';
  const show = () => {
    video.hidden = false;
    pending.hidden = true;
    slot.classList.add('has-video');
  };
  const fallback = () => {
    video.hidden = true;
    pending.hidden = false;
    slot.classList.remove('has-video');
  };
  video.addEventListener('loadedmetadata', show);
  video.addEventListener('error', fallback);
  fetch(path, {method: 'HEAD', cache: 'no-cache'}).then(response => {
    if (response.ok && /^(video\/mp4|application\/octet-stream)(?:;|$)/i.test(response.headers.get('content-type') || '')) {
      video.src = path;
      video.load();
    }
  }).catch(fallback);
})();
