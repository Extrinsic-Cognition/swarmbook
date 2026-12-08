import {createPaywall, HOLD_S, onHold, reached, DRAWN_FRAME, MINT_CLOSES, FRAME_S} from './dl-paywall.js?v=climax-1';
import {SKIP_EVENT, ASK_EVENT} from './dl-athena.mjs';   // SKIP TO THE MINT's word to her, and its question asked of her (the law's, one name for both)
import {keepTime as keepClock, soundIn, pictureIn, debugStartOf, debugStartWord, asksNest, startAt, startWhenSeekable, restartTo, DEBUG_START_S} from './dl-twelve-clock.js?v=skip-waits-1';
const REV = {song: '2bd2d1cc', film: 'e2321f14'};
const PRIME_S = 10, PRIME_MS = 15000;

function sphereReady() {
  if (window.genesisSphere) return Promise.resolve(window.genesisSphere);
  return new Promise(resolve => addEventListener('genesis-sphere', event => resolve(event.detail), {once:true}));
}
// the last second the media can be sought to (0 on a server that ignores Range requests: every seek there lands on 0)
const reach = media => media.seekable.length ? media.seekable.end(media.seekable.length - 1) : null;
// seconds of media held past its current time
const ahead = media => {
  const b = media.buffered, t = media.currentTime;
  for (let i = 0; i < b.length; i++) if (b.start(i) <= t + 0.25 && b.end(i) >= t) return b.end(i) - t;
  return 0;
};

sphereReady().then(sphere => {
  const canvas = document.querySelector('#genesis-sphere');
  const stage = document.querySelector('#sphere-stage');
  const motion = document.querySelector('#motion');
  const sound = stage.querySelector('[data-twelve-sound]');
  const pause = stage.querySelector('[data-twelve-pause]');
  const restart = stage.querySelector('[data-twelve-restart]');
  const skip = stage.querySelector('[data-twelve-skip]');
  let skipped = false;   // SKIP TO THE MINT pressed this visit (below)
  const song = document.createElement('audio');
  song.id = 'dl-twelve-song';
  song.loop = true;
  song.preload = 'auto';
  song.src = new URL(`./saint-seiya.m4a?v=${REV.song}`, import.meta.url).href;
  stage.append(song);
  const film = document.createElement('video');
  film.id = 'dl-twelve-film';
  film.hidden = true;
  film.muted = true;
  film.defaultMuted = true;
  film.loop = true;
  film.playsInline = true;
  film.preload = 'metadata';
  film.src = new URL(`./saint-seiya.mp4?v=${REV.film}`, import.meta.url).href;
  stage.append(film);
  sphere.setChairs(Array(12).fill(film));
  sphere.setStar(film);
  const cinematicEnabled = false;
  const wall = createPaywall({film, song, sphere, continuousSound: cinematicEnabled,
    choice: stage.ownerDocument.querySelector('#dl-paywall-choice'), onChange: () => sync(), stopsFilm: true, hold: DRAWN_FRAME, closes: MINT_CLOSES});
  const FREEZE_S = DRAWN_FRAME * FRAME_S, FREEZE_FADE = .8;
  const SKIP_BEFORE_S = 3;   // SKIP TO THE MINT lands this far before the arrow, so the film plays into the stop and the wall holds it as always, her entrance's frames loaded on the way
  const windowAhead = () => { const s = wall.state(); return s.state === 'held' || (s.state === 'watch' && s.exclusive); };
  const toWindow = (t) => {
    const ahead = windowAhead(), k = ahead && t > FREEZE_S - FREEZE_FADE ? Math.max(0, Math.min(1, (FREEZE_S - t) / FREEZE_FADE)) : 1;
    if (song.volume !== k) song.volume = k;
    sphere.setMintWindow?.(ahead);
  };

  let inView = false, suspended = false, frame = null;
  let primed = false;       // the song holds PRIME_S: the film may load whole and play
  let soundOn = false;      // his tap has started the song
  let soundStarted = false; // once heard, a refused foreground play resumes without seeking
  let joining = false;
  let songBroken = false;   // the song's file failed: the film carries the sound, as before this cut
  const cinematic = {active: false, completed: false, t: HOLD_S, mode: 'opus-liquor'};
  let cinematicFrame = null, cinematicStamp = null, cinematicTicking = false;
  const count = {seeks:0, nudges:0, held:0, waits:{song:0, film:0}, drift:0, primed_ms:null, primed_by:null, tapped_ms:null};
  const asked = debugStartOf(location.search);
  let debugAt = null, debugHold = false;
  const debugStart = (at, from) => {
    if (debugAt !== null || soundOn) return;
    debugAt = at; debugHold = true; count.debug = {at, from, film: null, song: null, held_ms: null, released: null};
    const put = (media, name) => {
      const go = () => {
        if (soundOn) return;
        count.debug[name] = startAt(media, debugAt) || media.currentTime >= debugAt;
      };
      if (media.readyState >= 1) go(); else media.addEventListener('loadedmetadata', go, {once:true});
    };
    put(song, 'song'); put(film, 'film');
    const t0 = performance.now(), heroUp = () => Boolean(window.hero?.theater && window.hero?.unbox);
    const release = (why) => {
      if (!debugHold) return;
      debugHold = false; count.debug.held_ms = Math.round(performance.now() - t0); count.debug.released = why;
      prime('debug'); sync();
    };
    const wait = () => { if (!debugHold) return; if (heroUp()) release('hero'); else if (performance.now() - t0 > 20000) release('time'); else setTimeout(wait, 200); };
    setTimeout(wait, 0);
  };
  if (asked != null) debugStart(asked, 'address');
  else if (asked === undefined && asksNest(location.hostname) && !navigator.webdriver) {
    fetch(`${location.origin}/nest/ref/mint/debug-start`, {cache: 'no-store', signal: AbortSignal.timeout(3000)})
      .then(r => r.ok ? r.json() : null)
      .then(body => { const at = debugStartWord(body?.ref?.value); if (at !== null) debugStart(at, 'nest'); })
      .catch(() => {});
  }
  const videoFrames = typeof film.requestVideoFrameCallback === 'function';
  const stopFrames = () => {
    if (frame === null) return;
    if (videoFrames) film.cancelVideoFrameCallback(frame);
    else cancelAnimationFrame(frame);
    frame = null;
  };
  const hearing = () => songBroken ? !film.muted : soundOn && !song.muted;
  // The song is the clock and the picture follows it by a drift only (dl-twelve-clock.js keepTime: THE SOUND NEVER RESTARTS THE PICTURE). A joining tap (the sound coming in at the picture's second) waits for the clock's first step.
  const keepTime = () => {
    if (!soundOn || songBroken || cinematic.active) return;
    if (keepClock({song, film, joining, count})) joining = false;
  };
  // THE MOMENT: the sphere's growth is the film's, never the page's (warm-sphere.js SEIYA_MOMENTS: the twelve hold until the Ryu Sei Ken's meteors at 107 s). Each painted frame and each seek hands the sphere the second the faces show.
  const moment = () => sphere.setMoment?.(film.currentTime);
  const follow = () => {
    if (frame !== null || film.paused || document.hidden || !inView || suspended) return;
    const draw = (now, presented) => {
      frame = null;
      if (cinematicEnabled && reached(presented?.mediaTime ?? film.currentTime)) { sync(); return; }
      toWindow(presented?.mediaTime ?? film.currentTime);
      // held on this frame: the sphere is handed its second all the same, so it stands on the stop itself (THE MINT WINDOW lands whole)
      if (wall.at(presented?.mediaTime ?? film.currentTime, soundOn && !songBroken && !song.paused ? song.currentTime : NaN)) { moment(); return; }
      keepTime(); moment(); sphere.redraw(); follow();
    };
    frame = videoFrames ? film.requestVideoFrameCallback(draw) : requestAnimationFrame(draw);
  };
  const userPaused = () => motion.getAttribute('aria-pressed') === 'true';
  const canAttend = () => !debugHold && !document.hidden && inView && !suspended && !userPaused();
  const stopCinematic = () => {
    if (cinematicFrame !== null) cancelAnimationFrame(cinematicFrame);
    cinematicFrame = null; cinematicStamp = null;
  };
  const advanceCinematic = now => {
    cinematicFrame = null;
    if (!cinematic.active || !canAttend()) { cinematicStamp = null; return; }
    // A monotonic visual clock, independent of the looping soundtrack. It moves only while a drop, ripple or the finite camera entrance is alive.
    cinematic.t += cinematicStamp === null ? 0 : Math.min(.1, (now - cinematicStamp) / 1000);
    cinematicStamp = now;
    const scene = window.hero?.unbox?.freeze;
    // tick() can publish a redraw; it must not recursively schedule another transport frame while this callback is already scheduling its successor.
    cinematicTicking = true;
    try { if (scene?.active) scene.tick(cinematic.t); }
    finally { cinematicTicking = false; }
    if (scene?.active && scene.needsFrame) cinematicFrame = requestAnimationFrame(advanceCinematic);
    else cinematicStamp = null;
  };
  const wakeLiquor = () => {
    if (cinematic.active && canAttend() && !cinematicTicking && cinematicFrame === null)
      cinematicFrame = requestAnimationFrame(advanceCinematic);
  };
  const showState = () => {
    const on = hearing();
    sound.textContent = on ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(on));
    sound.setAttribute('aria-label', on ? 'Mute the Saint Seiya soundtrack' : 'Enable the Saint Seiya soundtrack');
    pause.textContent = userPaused() ? 'Play' : 'Pause';
    pause.setAttribute('aria-pressed', String(userPaused()));
    pause.setAttribute('aria-label', userPaused() ? 'Resume the film and motion' : 'Pause the film and motion');
    if (restart) restart.disabled = wall.holds();
    if (skip) skip.hidden = wall.holds() || !windowAhead() || skipped;   // toward the stop only: on it her own Skip stands; a holder plays on
  };
  const refused = error => error && error.name === 'NotAllowedError';
  const sync = () => {
    showState();
    sphere.setMintWindow?.(windowAhead());   // THE MINT WINDOW: the wall's word at each of its changes (open after the hold: the way back)
    // This picture replacement is for every viewer, including existing holders. It is independent of the signed receipt that authorizes a Society seat.
    if (cinematicEnabled && reached(film.currentTime) && !cinematic.active) {
      cinematic.active = true; cinematic.completed = false; cinematic.t = HOLD_S;
      film.pause();
      if (!onHold(film.currentTime)) film.currentTime = HOLD_S;
      wall.at(HOLD_S);
      sphere.setHeld?.(true);
      sphere.redraw();
    } else if (!reached(film.currentTime) && cinematic.active) {
      cinematic.active = false; stopCinematic();
      sphere.setHeld?.(false);
    }
    if (!canAttend()) { film.pause(); song.pause(); stopFrames(); stopCinematic(); return; }
    if (wall.holds() && !cinematicEnabled) { film.pause(); song.pause(); stopFrames(); return; }
    // A first sound tap during the silent reveal must join its present second. If that range is not available yet, hold both clocks until media progress.
    if (cinematic.active && joining && !songBroken) {
      if (!soundIn(song, {currentTime: cinematic.t, readyState: film.readyState})) {
        song.pause(); stopCinematic(); return;
      }
      joining = false;
    }
    // the song first
    if (soundOn && !songBroken) song.play().catch(error => {
      // A browser may require another gesture after foregrounding: the song waits for his next tap and the button says so.
      if (refused(error)) { soundOn = false; showState(); }
    });
    if (cinematic.active) {
      film.pause(); stopFrames(); sphere.setHeld?.(true);
      wakeLiquor();
      return;
    }
    // The picture is muted and may always play. Only the fallback, the film carrying the sound, can be refused: mute it, keep the picture.
    if (primed) film.play().catch(error => {
      if (refused(error) && !film.muted) { film.muted = true; showState(); film.play().catch(() => {}); }
    });
  };
  const prime = why => {
    if (primed) return;
    primed = true; count.primed_ms = Math.round(performance.now()); count.primed_by = why;
    clearTimeout(primeTimer);
    film.preload = 'auto';
    sync();
  };
  const primeTimer = setTimeout(() => prime('time'), PRIME_MS);
  const songHeld = () => { if (!primed && ahead(song) + 0.05 >= Math.min(PRIME_S, song.duration || PRIME_S)) prime('held'); else if (cinematic.active && joining) sync(); };
  for (const type of ['progress', 'loadeddata', 'suspend']) song.addEventListener(type, songHeld);
  song.addEventListener('error', () => { songBroken = true; console.error('Saint Seiya mint sound could not load; the film carries it.'); prime('error'); sync(); });
  song.addEventListener('volumechange', showState);
  song.addEventListener('playing', () => { soundStarted = true; });
  song.addEventListener('waiting', () => count.waits.song++);
  // The gesture: the first starts the song AT THE PICTURE'S SECOND and never touches the picture (dl-twelve-clock.js soundIn; his 13:5x and 22:0x WEST words there); from then on the song is the clock and the picture follows it by a drift (keepTime). The next taps mute and unmute it. The clock never stops for a mute.
  const toggleSound = () => {
    if (songBroken) { film.muted = !film.muted; sync(); return; }
    if (soundOn) { song.muted = !song.muted; showState(); return; }
    if (soundStarted) { soundOn = true; joining = false; song.muted = false; sync(); return; }
    soundOn = true; joining = true; count.tapped_ms = Math.round(performance.now());
    const joined = soundIn(song, cinematic.active ? {currentTime: cinematic.t, readyState: film.readyState} : film);
    if (cinematic.active) joining = !joined;
    sync();
  };
  sound.addEventListener('click', toggleSound);
  pause.addEventListener('click', () => { motion.click(); sync(); });
  const restartStory = () => {
    if (wall.holds()) { showState(); return; }
    count.restarts = (count.restarts || 0) + 1;
    count.restart = {film: restartTo(film), song: soundOn && !songBroken ? restartTo(song) : null};
    if (userPaused()) motion.click();
    moment(); sphere.redraw(); sync();
  };
  if (restart) restart.addEventListener('click', restartStory);
  const skipToMint = () => {
    if (wall.holds() || !windowAhead() || skipped) { showState(); return; }
    skipped = true; count.skip = {at: Math.round(performance.now()), from: film.currentTime};
    const at = Math.max(0, FREEZE_S - SKIP_BEFORE_S);
    const late = (name) => (put) => { count.skip[name] = put; sphere.redraw(); };
    count.skip.film = startWhenSeekable(film, at, late('film')); count.skip.song = soundOn && !songBroken ? startWhenSeekable(song, at, late('song')) : null;
    if (userPaused()) motion.click();
    document.dispatchEvent(new CustomEvent(SKIP_EVENT, {detail: {at: count.skip.at}}));
    moment(); sphere.redraw(); sync();
  };
  const askToSkip = () => { if (document.dispatchEvent(new CustomEvent(ASK_EVENT, {cancelable: true, detail: {go: skipToMint, from: skip}}))) skipToMint(); };
  if (skip) skip.addEventListener('click', askToSkip); if (new URLSearchParams(location.search).get('door') === 'deposit') skipToMint();
  film.addEventListener('volumechange', showState);
  film.addEventListener('playing', follow);
  film.addEventListener('pause', stopFrames);
  film.addEventListener('waiting', () => count.waits.film++);
  film.addEventListener('loadeddata', () => { if (soundOn && !songBroken && !cinematic.active) pictureIn(song, film); moment(); sphere.redraw(); sync(); });   // forward only
  film.addEventListener('seeked', () => { moment(); sync(); });
  film.addEventListener('error', () => console.error('Saint Seiya mint video could not load.'));
  const visible = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); });
  visible.observe(canvas);
  const motionState = new MutationObserver(sync);
  motionState.observe(motion, {attributes:true, attributeFilter:['aria-pressed']});
  document.addEventListener('visibilitychange', sync);
  // A tap starts the sound; rotating the sphere must not change it.
  let pointer = null;
  canvas.addEventListener('pointerdown', event => {
    pointer = event.button === 0 && event.isPrimary
      ? {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false} : null;
  });
  canvas.addEventListener('pointermove', event => {
    if (pointer?.id === event.pointerId && Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 5) pointer.moved = true;
  });
  canvas.addEventListener('pointerup', event => {
    const tap = pointer?.id === event.pointerId && !pointer.moved
      && Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) <= 5;
    pointer = null;
    if (tap && !hearing()) toggleSound();
  });
  canvas.addEventListener('pointercancel', () => { pointer = null; });
  stage.addEventListener('pointerdown', () => stage.classList.add('dl-twelve-controls-visible'));
  stage.addEventListener('pointerleave', () => stage.classList.remove('dl-twelve-controls-visible'));
  window.addEventListener('pagehide', () => { suspended = true; sync(); });
  window.addEventListener('pageshow', () => { suspended = false; sync(); });
  window.dlTwelve = {
    wakeLiquor,
    state: () => ({
      primed, soundOn, songBroken, hearing: hearing(), inView, cinematic: {...cinematic}, ...count,
      song: {t: song.currentTime, ready: song.readyState, paused: song.paused, muted: song.muted, ahead: ahead(song), seekable: reach(song)},
      film: {t: film.currentTime, ready: film.readyState, paused: film.paused, rate: film.playbackRate, preload: film.preload, ahead: ahead(film), seekable: reach(film)},
      sphere: (({scene, phaseTime, moment, cosmos, capacity, count, held}) => ({scene, phaseTime, moment, cosmos, capacity, count, held}))(sphere.getViewState()),
      paywall: wall.state(),
    }),
  };
  showState();
});
