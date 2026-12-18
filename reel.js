// Reels autoplay muted (browsers block autoplay with sound).
// This button restarts the reel with audio, then toggles mute.
(function () {
  var frame = document.getElementById('reel');
  var btn = document.querySelector('.reel-sound');
  if (!frame || !btn) return;
  var on = false, started = false;
  function send(func, args) {
    frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), 'https://www.youtube-nocookie.com');
  }
  btn.addEventListener('click', function () {
    on = !on;
    if (on) {
      if (!started) { send('seekTo', [0, true]); started = true; }
      send('unMute');
      send('setVolume', [100]);
      send('playVideo');
    } else {
      send('mute');
    }
    btn.innerHTML = on ? '<i class="fas fa-volume-xmark"></i>Mute' : '<i class="fas fa-volume-high"></i>Sound on';
  });
})();
