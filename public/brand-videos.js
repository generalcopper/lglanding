(function () {
  'use strict';
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var records = new Map();
  var observer = null, suspended = false, frame = 0;
  var MIN_VISIBLE = 0.12;
  var firstVideo = null, firstTimer = 0;
  var ring = document.querySelector('#brands.is-ring');
  var surface = ring && document.querySelector('#ringCanvas');
  var ringPlay = document.querySelector('#ringPlay'), workPlay = document.querySelector('#workPlay');
  var initialVideos = new Set(), started = false;

  // Give the selected clip the first decode. A blocked or very slow connection
  // must not stall its neighbours, or delay play() inside a trusted gesture.
  function releaseNeighbours() {
    if (!firstVideo) return;
    firstVideo = null;
    clearTimeout(firstTimer);
    scheduleRefresh();
  }

  function isRing() {
    return surface && ring.classList.contains('is-ring');
  }
  function visible(video) {
    var state = records.get(video);
    if (state.work && !state.wanted) return false;
    var inRing = !state.work && isRing();
    if (inRing && video.closest('.card').classList.contains('is-far')) return false;
    var rect = (inRing ? surface : video).getBoundingClientRect();
    var stage = inRing ? null : video.closest(state.work ? '.work-stage:not(.is-inline)' : '.brand-stage');
    var clip = stage ? stage.getBoundingClientRect() : rect;
    var width = Math.max(0, Math.min(rect.right, clip.right, window.innerWidth) - Math.max(rect.left, clip.left, 0));
    var height = Math.max(0, Math.min(rect.bottom, clip.bottom, window.innerHeight) - Math.max(rect.top, clip.top, 0));
    return rect.width > 0 && rect.height > 0 && width * height / (rect.width * rect.height) >= MIN_VISIBLE;
  }

  function allowed(state) {
    return state.visible && !suspended && !document.hidden && !motion.matches;
  }
  function controls() {
    var brand = false, work = false;
    records.forEach(function (state) {
      if (!state.blocked || !allowed(state)) return;
      if (state.work) {
        if (state.primary) work = true;
      } else if (isRing() && ring.dataset.film === state.video.closest('.card').id) brand = true;
    });
    if (ringPlay && ringPlay.hidden === brand) ringPlay.hidden = !brand;
    if (workPlay && workPlay.hidden === work) workPlay.hidden = !work;
  }
  function clearRecovery(state) {
    clearTimeout(state.timer);
    clearTimeout(state.watch);
    state.timer = state.watch = 0;
  }
  function waitForGesture(state) {
    clearRecovery(state);
    state.blocked = true;
    controls();
  }
  // Recover once from a browser interruption. Never repeat a refused
  // autoplay request until a real gesture, a new visit or a different slide.
  function recover(state) {
    if (!allowed(state) || state.blocked || state.timer || !state.video.paused) return;
    if (state.retried && Math.abs(state.video.currentTime - state.retryTime) < .5) {
      waitForGesture(state);
      return;
    }
    state.retried = true;
    state.retryTime = state.video.currentTime;
    state.timer = setTimeout(function () {
      state.timer = 0;
      if (allowed(state) && visible(state.video)) play(state, false);
    }, 180);
  }

  function cancelFrame(state) {
    if (state.frameId == null) return;
    if (state.video.cancelVideoFrameCallback) state.video.cancelVideoFrameCallback(state.frameId);
    else cancelAnimationFrame(state.frameId);
    state.frameId = null;
  }

  // Only the first visible set holds the loading screen. Leaving the viewport,
  // playback restrictions and media errors all release the corresponding slot.
  function settled(state) {
    if (state.video === firstVideo) releaseNeighbours();
    if (initialVideos.delete(state.video) && !initialVideos.size) {
      document.dispatchEvent(new Event('lg:cards-ready'));
    }
  }

  function waitForFrame(state) {
    if (!initialVideos.has(state.video) || state.frameId != null) return;
    function presented() {
      state.frameId = null;
      settled(state);
    }
    state.frameId = state.video.requestVideoFrameCallback
      ? state.video.requestVideoFrameCallback(presented)
      : requestAnimationFrame(presented);
  }

  function stop(state) {
    state.visible = false;
    settled(state);
    cancelFrame(state);
    clearRecovery(state);
    state.blocked = state.retried = false;
    state.attempt++;
    state.pending = false;
    state.video.autoplay = false;
    state.video.removeAttribute('autoplay');
    if (!state.video.paused) state.video.pause();
    state.video.classList.remove('is-playing');
  }

  function prepare(state) {
    var video = state.video, changed = false;
    // Set these before assigning any media URL, including inside a trusted gesture.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.controls = false;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('disablepictureinpicture', '');
    video.setAttribute('disableremoteplayback', '');
    // Explicit, muted play() also works when the DOM element supplies the
    // texture for a separate, visible 3D surface.
    video.autoplay = !state.work && !isRing();
    if (video.hasAttribute('data-src')) {
      video.src = video.getAttribute('data-src');
      video.removeAttribute('data-src');
      changed = true;
    }
    video.querySelectorAll('source[data-src]').forEach(function (source) {
      source.src = source.getAttribute('data-src');
      source.removeAttribute('data-src');
      changed = true;
    });
    if (changed) {
      video.preload = 'auto';
      video.load();
    }
  }

  function play(state, retry) {
    if (!allowed(state)) return;
    if (!state.work && firstVideo && firstVideo !== state.video) return;
    var stalled = retry && state.blocked;
    if (retry) {
      clearRecovery(state);
      state.blocked = state.retried = false;
      if (state.pending && state.video.paused) { state.attempt++; state.pending = false; }
    }
    if (state.timer) return;
    if (state.blocked || state.pending || (!stalled && !state.video.paused)) return;
    prepare(state);
    state.pending = true;
    var attempt = ++state.attempt;
    // Some mobile WebViews leave play() pending without a rejection. Give
    // the visitor a way to start it without polling or restarting the file.
    var startTime = state.video.currentTime;
    state.watch = setTimeout(function () {
      if (attempt !== state.attempt || !allowed(state)) return;
      if (state.video.paused || state.video.currentTime === startTime) {
        state.pending = false;
        settled(state);
        waitForGesture(state);
      }
    }, 2400);
    function failed(error) {
      if (attempt !== state.attempt) return;
      clearRecovery(state);
      settled(state);
      state.pending = false;
      if (error && error.name === 'NotAllowedError') waitForGesture(state);
      else recover(state);
      state.video.classList.remove('is-playing');
    }
    try {
      var promise = state.video.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(function () {
          if (attempt === state.attempt) state.pending = false;
        }, failed);
      } else state.pending = false;
    } catch (error) { failed(error); }
  }

  function update(state, active, retry) {
    state.visible = active;
    if (allowed(state)) play(state, retry);
    else stop(state);
  }

  function refresh(retry) {
    records.forEach(function (state) { update(state, visible(state.video), retry); });
    controls();
  }

  function register(video, work) {
    if (!video || records.has(video)) return;
    var state = { video: video, work: !!work, wanted: false, primary: false, visible: false,
      pending: false, blocked: false, attempt: 0, retried: false, retryTime: 0, timer: 0, watch: 0 };
    records.set(video, state);
    stop(state);
    state.ready = function () { play(state, false); };
    state.playing = function () {
      if (!allowed(state)) { stop(state); return; }
      clearRecovery(state);
      state.pending = state.blocked = false;
      controls();
      video.classList.add('is-playing');
      waitForFrame(state);
    };
    state.paused = function () {
      if (!video.paused) return; // A late pause event can follow a newer play().
      cancelFrame(state);
      video.classList.remove('is-playing');
      if (allowed(state) && !state.pending) recover(state);
    };
    state.error = function () {
      cancelFrame(state);
      state.attempt++;
      state.pending = false;
      clearRecovery(state);
      settled(state);
      if (video.hasAttribute('data-backup')) {
        // A missing or unsupported HD clip falls back to the original file.
        var source = video.querySelector('source');
        source.src = video.getAttribute('data-backup');
        video.removeAttribute('data-backup');
        video.load();
        if (allowed(state)) play(state, false);
      } else {
        video.classList.remove('is-playing');
        if (allowed(state)) waitForGesture(state);
      }
    };
    if (video.hasAttribute('data-backup')) {
      video.querySelector('source').addEventListener('error', state.error, { once: true });
    }
    video.addEventListener('loadeddata', state.ready);
    video.addEventListener('canplay', state.ready);
    video.addEventListener('playing', state.playing);
    video.addEventListener('pause', state.paused);
    video.addEventListener('error', state.error);
    if (observer) observer.observe(video);
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === surface) { scheduleRefresh(); return; }
        var state = records.get(entry.target);
        if (!state) return;
        if (!state.work && isRing()) return;
        var active = entry.isIntersecting && entry.intersectionRatio >= MIN_VISIBLE;
        update(state, active && (!state.work || state.wanted), false);
      });
      controls();
    }, { rootMargin: '0px', threshold: [0, MIN_VISIBLE] });
    if (surface) observer.observe(surface);
  }
  window.lgRefreshBrandVideos = scheduleRefresh;
  window.lgSetWorkVideo = function (video, wanted, primary) {
    if (!records.has(video)) {
      if (!wanted) return;
      register(video, true);
    }
    var state = records.get(video);
    if (state.wanted === wanted && state.primary === primary) return;
    state.wanted = wanted;
    state.primary = primary;
    update(state, wanted && visible(video), false);
    controls();
  };

  // Register after all deferred scripts have positioned the initial card, including
  // direct links and any extra slides on very wide screens.
  function start() {
    started = true;
    document.querySelectorAll('.card-video').forEach(function (v) { register(v, false); });
    if (!document.hidden && !motion.matches) {
      records.forEach(function (state) {
        if (!state.work && visible(state.video)) initialVideos.add(state.video);
      });
    }
    if (!initialVideos.size) document.dispatchEvent(new Event('lg:cards-ready'));
    var active = document.querySelector('.card.is-current .card-video');
    if (initialVideos.has(active)) {
      firstVideo = active;
      firstTimer = setTimeout(releaseNeighbours, 140);
    }
    refresh(false);
  }
  // Later resize batches must finish positioning every copy before we read geometry.
  window.lgObserveBrandCard = function (card, enabled) {
    if (!started) return;
    var video = card.querySelector('.card-video');
    if (!video) return;
    if (enabled) {
      register(video);
      scheduleRefresh();
    } else {
      var state = records.get(video);
      if (!state) return;
      if (observer) observer.unobserve(video);
      stop(state);
      video.removeEventListener('loadeddata', state.ready);
      video.removeEventListener('canplay', state.ready);
      video.removeEventListener('playing', state.playing);
      video.removeEventListener('pause', state.paused);
      video.removeEventListener('error', state.error);
      records.delete(video);
    }
  };

  // Keep play() directly in the trusted event: deferring it loses iOS activation.
  // Do not preventDefault or intercept links, swipes, the menu or cookie choices.
  function gesture(event) {
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    releaseNeighbours();
    refresh(true);
  }
  document.addEventListener('touchend', gesture, { passive: true, capture: true });
  document.addEventListener('click', gesture, { passive: true, capture: true });
  document.addEventListener('keydown', gesture, { capture: true });
  document.addEventListener('visibilitychange', function () { refresh(!document.hidden); });
  window.addEventListener('pagehide', function () { suspended = true; records.forEach(stop); controls(); });
  window.addEventListener('pageshow', function () { suspended = false; refresh(true); });
  if (motion.addEventListener) motion.addEventListener('change', function () { refresh(true); });
  else if (motion.addListener) motion.addListener(function () { refresh(true); });

  function scheduleRefresh() {
    if (frame) return;
    frame = requestAnimationFrame(function () { frame = 0; refresh(false); });
  }
  window.addEventListener('resize', scheduleRefresh, { passive: true });
  if (!observer) document.addEventListener('scroll', scheduleRefresh, { passive: true, capture: true });
  if (document.readyState === 'interactive' || document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else start();
})();
