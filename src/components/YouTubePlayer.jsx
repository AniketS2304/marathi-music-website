import React, { useEffect, useRef, useCallback } from 'react';

/**
 * Robust YouTube IFrame Player API wrapper.
 * Handles React StrictMode double-mount, API ready race conditions,
 * and properly syncs play/pause/seek/volume state.
 */
export default function YouTubePlayer({
  videoId,
  isPlaying,
  volume,
  seekToTime,
  onReady,
  onStateChange,
  onTimeUpdate,
  onDurationChange,
  onEnded
}) {
  const playerRef = useRef(null);          // YT.Player instance
  const containerRef = useRef(null);       // DOM div for YT to replace
  const timerRef = useRef(null);           // setInterval handle
  const isDestroyedRef = useRef(false);    // track unmount

  // Stable refs for callbacks (avoids stale closures, prevents re-running effects)
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const onDurationChangeRef = useRef(onDurationChange);
  const onEndedRef = useRef(onEnded);
  const onReadyRef = useRef(onReady);
  const onStateChangeRef = useRef(onStateChange);

  useEffect(() => { onTimeUpdateRef.current = onTimeUpdate; }, [onTimeUpdate]);
  useEffect(() => { onDurationChangeRef.current = onDurationChange; }, [onDurationChange]);
  useEffect(() => { onEndedRef.current = onEnded; }, [onEnded]);
  useEffect(() => { onReadyRef.current = onReady; }, [onReady]);
  useEffect(() => { onStateChangeRef.current = onStateChange; }, [onStateChange]);

  // ── Stable callback: start the progress polling interval
  const startPolling = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const player = playerRef.current;
      if (!player || typeof player.getCurrentTime !== 'function') return;
      const t = player.getCurrentTime();
      const d = player.getDuration();
      if (t !== undefined) onTimeUpdateRef.current?.(t);
      if (d) onDurationChangeRef.current?.(d);
    }, 300);
  }, []);

  const stopPolling = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // ── Initialize the player (called once API is ready)
  const initPlayer = useCallback((vid) => {
    if (!containerRef.current || playerRef.current || isDestroyedRef.current) return;

    playerRef.current = new window.YT.Player(containerRef.current, {
      height: '1',
      width: '1',
      videoId: vid,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        playsinline: 1,
        enablejsapi: 1,
      },
      events: {
        onReady: (event) => {
          if (isDestroyedRef.current) return;
          const player = event.target;
          // Set initial volume
          if (volume !== undefined) player.setVolume(volume);
          // Report duration if available
          const dur = player.getDuration();
          if (dur) onDurationChangeRef.current?.(dur);
          onReadyRef.current?.(player);
        },
        onStateChange: (event) => {
          if (isDestroyedRef.current) return;
          const state = event.data;
          onStateChangeRef.current?.(state);

          if (state === window.YT.PlayerState.PLAYING) {
            const dur = playerRef.current?.getDuration();
            if (dur) onDurationChangeRef.current?.(dur);
            startPolling();
          } else if (
            state === window.YT.PlayerState.PAUSED ||
            state === window.YT.PlayerState.ENDED ||
            state === window.YT.PlayerState.UNSTARTED
          ) {
            stopPolling();
          }

          if (state === window.YT.PlayerState.ENDED) {
            onEndedRef.current?.();
          }
        },
        onError: (event) => {
          console.warn('[YT Player] Error code:', event.data);
          stopPolling();
        }
      }
    });
  }, []); // eslint-disable-line

  // ── Mount / unmount: load API script, hook into onYouTubeIframeAPIReady
  useEffect(() => {
    isDestroyedRef.current = false;

    const setupPlayer = (vid) => {
      if (window.YT && window.YT.Player) {
        initPlayer(vid);
      } else {
        // Store any existing callback so we can chain it
        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (previousReady) previousReady();
          initPlayer(vid);
        };

        // Only inject the script tag if it isn't already there
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const tag = document.createElement('script');
          tag.src = 'https://www.youtube.com/iframe_api';
          document.head.appendChild(tag);
        }
      }
    };

    setupPlayer(videoId);

    return () => {
      isDestroyedRef.current = true;
      stopPolling();
      // Destroy the YT player on unmount to avoid leaks
      try {
        if (playerRef.current && typeof playerRef.current.destroy === 'function') {
          playerRef.current.destroy();
        }
      } catch (_) { /* ignore */ }
      playerRef.current = null;
    };
  }, []); // eslint-disable-line — intentionally runs once

  // ── When videoId changes: load the new video
  useEffect(() => {
    if (!videoId) return;
    const player = playerRef.current;
    if (!player || typeof player.loadVideoById !== 'function') return;

    stopPolling();
    // loadVideoById auto-plays the video — ideal behaviour when user picks a song
    player.loadVideoById({ videoId, startSeconds: 0 });
  }, [videoId]); // eslint-disable-line

  // ── Sync play / pause
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    if (isPlaying) {
      if (typeof player.playVideo === 'function') player.playVideo();
    } else {
      if (typeof player.pauseVideo === 'function') player.pauseVideo();
    }
  }, [isPlaying]);

  // ── Sync volume
  useEffect(() => {
    const player = playerRef.current;
    if (!player || typeof player.setVolume !== 'function') return;
    player.setVolume(volume);
  }, [volume]);

  // ── Sync seek
  useEffect(() => {
    if (seekToTime == null) return;
    const player = playerRef.current;
    if (!player || typeof player.seekTo !== 'function') return;
    player.seekTo(seekToTime, true);
  }, [seekToTime]);

  // Hidden off-screen container — must stay in DOM
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: '-9999px',
        left: '-9999px',
        width: '1px',
        height: '1px',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div ref={containerRef} id="yt-player-instance" />
    </div>
  );
}
