'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface SecureCustomPlayerProps {
  videoId: string;
  resumePosition?: number;
  initialDuration?: number;
  title: string;
  studentName?: string;
  onStateChange?: (isPlaying: boolean) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export function SecureCustomPlayer({
  videoId,
  resumePosition = 0,
  initialDuration = 0,
  title,
  studentName,
  onStateChange,
  onTimeUpdate,
}: SecureCustomPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Freeze initial start time for this mounted video so async resumePosition updates never reload the iframe
  const initialStartRef = useRef<number>(
    initialDuration > 0 && resumePosition >= initialDuration - 5
      ? 0
      : Math.max(0, Math.floor(resumePosition || 0))
  );

  const [origin, setOrigin] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialStartRef.current);
  const [duration, setDuration] = useState<number>(initialDuration > 0 ? initialDuration : 0);
  const [volume, setVolume] = useState(100);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [centerFeedback, setCenterFeedback] = useState<'play' | 'pause' | null>(null);

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSeekingRef = useRef<boolean>(false);
  const lastSeekDragValueRef = useRef<number | null>(null);
  const pendingSeekRef = useRef<{ target: number; expiresAt: number } | null>(null);
  const pendingInitialSeekRef = useRef<number | null>(
    initialStartRef.current > 0 ? initialStartRef.current : null
  );
  const hasStartedPlaybackRef = useRef<boolean>(false);
  const isPlayingRef = useRef<boolean>(false);
  const durationRef = useRef<number>(initialDuration > 0 ? initialDuration : 0);
  const playbackSpeedRef = useRef<number>(1);
  const volumeRef = useRef<number>(100);
  const isMutedRef = useRef<boolean>(false);
  const userMutedRef = useRef<boolean>(false);
  const lastAutoUnmuteRef = useRef<number>(0);
  const lastSyncedAtRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    playbackSpeedRef.current = playbackSpeed;
  }, [playbackSpeed]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (initialDuration > 0 && durationRef.current === 0) {
      durationRef.current = initialDuration;
      setDuration(initialDuration);
    }
  }, [initialDuration]);

  // Clear controls auto-hide timer on unmount
  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const scheduleHideControls = useCallback(() => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
      setShowSpeedMenu(false);
    }, 11000);
  }, []);

  // Send JSON-RPC command to YouTube iframe API
  const sendCommand = useCallback((func: string, args: any[] = []) => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }),
        '*'
      );
    }
  }, []);

  const sendListening = useCallback(() => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
        '*'
      );
    }
  }, []);

  const ensureAudioEnabled = useCallback(
    (force = false) => {
      if (userMutedRef.current) return;
      const now = Date.now();
      if (!force && now - lastAutoUnmuteRef.current < 1500) return;
      lastAutoUnmuteRef.current = now;
      const vol = volumeRef.current > 0 ? volumeRef.current : 100;
      sendCommand('unMute');
      sendCommand('setVolume', [vol]);
    },
    [sendCommand]
  );

  const handleIframeLoad = useCallback(() => {
    sendListening();
    sendCommand('getDuration');
    sendCommand('getCurrentTime');
    ensureAudioEnabled(true);
  }, [sendListening, sendCommand, ensureAudioEnabled]);

  // Sync state changes back to parent
  useEffect(() => {
    onStateChange?.(isPlaying);
  }, [isPlaying, onStateChange]);

  const effectiveDuration = duration > 0 ? duration : initialDuration > 0 ? initialDuration : 0;

  useEffect(() => {
    onTimeUpdate?.(currentTime, effectiveDuration);
  }, [currentTime, effectiveDuration, onTimeUpdate]);

  // Handle Play / Pause Toggle
  const togglePlay = useCallback(() => {
    setHasInteracted(true);
    if (isPlayingRef.current) {
      sendCommand('pauseVideo');
      setIsPlaying(false);
      setCenterFeedback('pause');
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    } else {
      // If video was at the very end, restart from 0
      if (durationRef.current > 0 && currentTime >= durationRef.current - 1) {
        pendingSeekRef.current = { target: 0, expiresAt: Date.now() + 2500 };
        pendingInitialSeekRef.current = null;
        setCurrentTime(0);
        sendCommand('seekTo', [0, true]);
      } else if (pendingInitialSeekRef.current !== null) {
        sendCommand('seekTo', [pendingInitialSeekRef.current, true]);
      }
      sendCommand('playVideo');
      ensureAudioEnabled(true);
      setIsPlaying(true);
      setCenterFeedback('play');
      scheduleHideControls();
    }
    setTimeout(() => setCenterFeedback(null), 800);
  }, [currentTime, ensureAudioEnabled, scheduleHideControls, sendCommand]);

  // Free Seek helper: Allows seeking freely anywhere from 0 to duration without snapping back
  const commitSeek = useCallback(
    (rawSeconds: number) => {
      const maxDur = durationRef.current > 0 ? durationRef.current : initialDuration;
      const target =
        maxDur > 0 ? Math.max(0, Math.min(maxDur, rawSeconds)) : Math.max(0, rawSeconds);

      setHasInteracted(true);
      setCurrentTime(target);
      lastSyncedAtRef.current = Date.now();
      pendingSeekRef.current = { target, expiresAt: Date.now() + 2500 };
      setShowControls(true);

      if (!hasStartedPlaybackRef.current) {
        pendingInitialSeekRef.current = target;
        sendCommand('seekTo', [target, true]);
        sendCommand('playVideo');
        ensureAudioEnabled(true);
        setIsPlaying(true);
        scheduleHideControls();
      } else {
        pendingInitialSeekRef.current = null;
        sendCommand('seekTo', [target, true]);
        ensureAudioEnabled(true);
        if (isPlayingRef.current) {
          scheduleHideControls();
        }
      }
    },
    [ensureAudioEnabled, initialDuration, scheduleHideControls, sendCommand]
  );

  // Release drag reliably even if pointer leaves the slider
  useEffect(() => {
    const handleWindowPointerUp = () => {
      if (isSeekingRef.current) {
        isSeekingRef.current = false;
        if (lastSeekDragValueRef.current !== null) {
          const target = lastSeekDragValueRef.current;
          lastSeekDragValueRef.current = null;
          commitSeek(target);
        }
      }
    };
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, [commitSeek]);

  // Speed Helper
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    sendCommand('setPlaybackRate', [speed]);
    setShowSpeedMenu(false);
  };

  // Volume Helper
  const handleVolumeChange = (newVol: number) => {
    volumeRef.current = newVol;
    setVolume(newVol);
    if (newVol === 0) {
      userMutedRef.current = true;
      isMutedRef.current = true;
      setIsMuted(true);
      sendCommand('mute');
    } else {
      userMutedRef.current = false;
      isMutedRef.current = false;
      setIsMuted(false);
      sendCommand('unMute');
      sendCommand('setVolume', [newVol]);
    }
  };

  const toggleMute = () => {
    if (isMutedRef.current) {
      userMutedRef.current = false;
      isMutedRef.current = false;
      setIsMuted(false);
      const vol = volumeRef.current > 0 ? volumeRef.current : 100;
      volumeRef.current = vol;
      setVolume(vol);
      sendCommand('unMute');
      sendCommand('setVolume', [vol]);
    } else {
      userMutedRef.current = true;
      isMutedRef.current = true;
      setIsMuted(true);
      sendCommand('mute');
    }
  };

  // Fullscreen Helper
  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
      if (isPlayingRef.current) {
        scheduleHideControls();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [scheduleHideControls]);

  // Listen to postMessage from YouTube iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data) return;
      if (iframeRef.current?.contentWindow && event.source !== iframeRef.current.contentWindow) {
        return;
      }
      if (event.origin && !event.origin.includes('youtube')) {
        return;
      }

      let data: any = event.data;
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }

      if (data.event === 'onReady' || data.event === 'initialDelivery') {
        sendListening();
        sendCommand('getDuration');
        sendCommand('getCurrentTime');
        ensureAudioEnabled(true);
        if (data.info && typeof data.info.duration === 'number' && data.info.duration > 0) {
          durationRef.current = data.info.duration;
          setDuration(data.info.duration);
        }
      }

      if (data.event === 'onStateChange') {
        // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
        if (data.info === 1) {
          hasStartedPlaybackRef.current = true;
          setHasInteracted(true);
          setIsPlaying(true);
          setShowControls(true);
          scheduleHideControls();
          ensureAudioEnabled(true);
          if (playbackSpeedRef.current !== 1) {
            sendCommand('setPlaybackRate', [playbackSpeedRef.current]);
          }
        } else if (data.info === 2) {
          hasStartedPlaybackRef.current = true;
          setIsPlaying(false);
          setShowControls(true);
          if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        } else if (data.info === 0) {
          hasStartedPlaybackRef.current = true;
          setIsPlaying(false);
          setShowControls(true);
          if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
          if (durationRef.current > 0) {
            pendingSeekRef.current = null;
            setCurrentTime(durationRef.current);
            lastSyncedAtRef.current = Date.now();
          }
        }
      }

      // Continuous telemetry infoDelivery
      if (data.info && typeof data.info === 'object') {
        if (typeof data.info.duration === 'number' && data.info.duration > 0) {
          durationRef.current = data.info.duration;
          setDuration(data.info.duration);
        }

        if (
          !userMutedRef.current &&
          isPlayingRef.current &&
          (data.info.muted === true || (typeof data.info.volume === 'number' && data.info.volume === 0))
        ) {
          ensureAudioEnabled(false);
        }

        if (typeof data.info.playerState === 'number') {
          if (data.info.playerState === 1) {
            hasStartedPlaybackRef.current = true;
            setHasInteracted(true);
            setIsPlaying(true);
          } else if (data.info.playerState === 2) {
            hasStartedPlaybackRef.current = true;
            setIsPlaying(false);
            setShowControls(true);
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
          } else if (data.info.playerState === 0) {
            hasStartedPlaybackRef.current = true;
            setIsPlaying(false);
            setShowControls(true);
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
            if (durationRef.current > 0) {
              pendingSeekRef.current = null;
              setCurrentTime(durationRef.current);
              lastSyncedAtRef.current = Date.now();
              return;
            }
          }
        }

        if (typeof data.info.currentTime === 'number' && !isSeekingRef.current) {
          const reported = Math.max(0, data.info.currentTime);
          const now = Date.now();

          if (pendingInitialSeekRef.current !== null && isPlayingRef.current) {
            const target = pendingInitialSeekRef.current;
            if (Math.abs(reported - target) <= 3) {
              pendingInitialSeekRef.current = null;
              pendingSeekRef.current = null;
              setCurrentTime(reported);
              lastSyncedAtRef.current = now;
            } else {
              pendingInitialSeekRef.current = null;
              pendingSeekRef.current = { target, expiresAt: now + 2500 };
              sendCommand('seekTo', [target, true]);
            }
            return;
          }

          if (pendingSeekRef.current) {
            const { target, expiresAt } = pendingSeekRef.current;
            if (Math.abs(reported - target) <= 2.5 || now > expiresAt) {
              pendingSeekRef.current = null;
              setCurrentTime(
                durationRef.current > 0 ? Math.min(durationRef.current, reported) : reported
              );
              lastSyncedAtRef.current = now;
            }
            // Otherwise ignore stale pre-seek timestamp from YouTube
            return;
          }

          setCurrentTime(
            durationRef.current > 0 ? Math.min(durationRef.current, reported) : reported
          );
          lastSyncedAtRef.current = now;
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [ensureAudioEnabled, scheduleHideControls, sendListening, sendCommand]);

  // Smooth local timer tick while playing so counter never stalls between YouTube infoDelivery events
  useEffect(() => {
    if (!isPlaying) return;
    let lastTick = Date.now();

    const timer = setInterval(() => {
      const now = Date.now();
      const deltaSec = (now - lastTick) / 1000;
      lastTick = now;

      if (isSeekingRef.current || pendingSeekRef.current) return;
      if (now - lastSyncedAtRef.current < 450) return;

      setCurrentTime((prev) => {
        const next = prev + deltaSec * playbackSpeedRef.current;
        if (durationRef.current > 0) {
          return Math.min(durationRef.current, next);
        }
        return next;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Periodic heartbeat sync to ensure YouTube listening channel remains active
  useEffect(() => {
    sendListening();
    const interval = setInterval(() => {
      if (durationRef.current === 0) {
        sendListening();
        sendCommand('getDuration');
      }
      if (isPlayingRef.current && iframeRef.current?.contentWindow) {
        sendCommand('getCurrentTime');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [sendListening, sendCommand]);

  // Format seconds to MM:SS or HH:MM:SS
  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const sec = Math.floor(seconds);
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;

    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent =
    effectiveDuration > 0
      ? Math.max(0, Math.min(100, (currentTime / effectiveDuration) * 100))
      : 0;

  // Frozen embed URL (only changes if videoId or origin changes) with controls=0
  const embedUrl = useMemo(() => {
    const params = new URLSearchParams({
      enablejsapi: '1',
      controls: '0',
      rel: '0',
      playsinline: '1',
      mute: '0',
      modestbranding: '1',
      iv_load_policy: '3',
      disablekb: '1',
      fs: '0',
      widgetid: '1',
    });
    if (origin) {
      params.set('origin', origin);
    }
    if (initialStartRef.current > 0) {
      params.set('start', String(initialStartRef.current));
    }
    return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
  }, [videoId, origin]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black border-2 border-[#0d6e4f]/40 dark:border-emerald-500/30 shadow-2xl group select-none font-cairo"
    >
      {/* 1. Underlying YouTube IFrame with controls=0 */}
      {origin && (
        <iframe
          ref={iframeRef}
          src={embedUrl}
          title={title}
          onLoad={handleIframeLoad}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="w-full h-full border-0 pointer-events-none"
        />
      )}

      {/* 2. FULL TRANSPARENT CLICK SHIELD (Catches 100% of clicks over video) */}
      <div
        className="absolute inset-0 z-20 cursor-pointer"
        onClick={togglePlay}
        onDoubleClick={toggleFullscreen}
      />

      {/* 3. CENTER PLAY / PAUSE FEEDBACK ANIMATION */}
      {centerFeedback && (
        <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center animate-ping duration-500">
          <div className="w-20 h-20 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center text-emerald-400 border border-emerald-500/40">
            {centerFeedback === 'play' ? (
              <Play className="w-10 h-10 fill-current ms-1" />
            ) : (
              <Pause className="w-10 h-10 fill-current" />
            )}
          </div>
        </div>
      )}

      {/* INITIAL PLAY OVERLAY (Before video starts) */}
      {!isPlaying && !hasInteracted && (
        <div
          className="absolute inset-0 z-25 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4 cursor-pointer"
          onClick={togglePlay}
        >
          <div className="w-20 h-20 rounded-full bg-[#0d6e4f] text-white flex items-center justify-center shadow-2xl shadow-[#0d6e4f]/50 hover:scale-110 transition-transform">
            <Play className="w-9 h-9 fill-current ms-1" />
          </div>
          <span className="text-sm font-black text-white bg-black/70 px-4 py-1.5 rounded-full border border-white/10">
            اضغط لبدء مشاهدة المحاضرة
          </span>
        </div>
      )}

      {/* 4. TOP SOLID BLACK FRAME (Hides channel logo & title completely as part of the frame) */}
      <div
        className={`absolute top-0 inset-x-0 z-30 p-3 sm:p-4 bg-black border-b border-white/10 transition-opacity duration-300 pointer-events-auto flex items-center justify-between text-white ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 max-w-[70%]">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-black text-xs sm:text-sm text-gray-100 truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {studentName && (
            <span className="hidden sm:inline text-[11px] font-mono text-gray-400 bg-neutral-900 px-2.5 py-1 rounded-lg border border-white/10">
              طالب: {studentName}
            </span>
          )}
          <span className="text-[10px] font-black bg-[#0d6e4f] text-white px-2.5 py-1 rounded-lg shadow-sm">
            منصة مستر عمر مكاوي
          </span>
        </div>
      </div>

      {/* 5. BOTTOM SOLID BLACK CONTROL BAR FRAME (Hides YouTube watermark logo completely) */}
      <div
        dir="ltr"
        className={`absolute bottom-0 inset-x-0 z-30 p-3 sm:p-4 bg-black border-t border-white/10 transition-opacity duration-300 pointer-events-auto space-y-2.5 text-white ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Interactive Progress Slider (Free Seeking Enabled) */}
        <div className="relative group/timeline flex items-center py-1" dir="ltr">
          <input
            type="range"
            dir="ltr"
            min={0}
            max={effectiveDuration > 0 ? Math.floor(effectiveDuration) : 100}
            step={1}
            value={effectiveDuration > 0 ? Math.min(Math.floor(effectiveDuration), Math.floor(currentTime)) : 0}
            disabled={effectiveDuration <= 0}
            onPointerDown={(e) => {
              e.stopPropagation();
              isSeekingRef.current = true;
              lastSeekDragValueRef.current = Number((e.target as HTMLInputElement).value);
            }}
            onChange={(e) => {
              const target = Number(e.target.value);
              lastSeekDragValueRef.current = target;
              setCurrentTime(target);
              if (!isSeekingRef.current) {
                lastSeekDragValueRef.current = null;
                commitSeek(target);
              }
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              const target = Number((e.target as HTMLInputElement).value);
              isSeekingRef.current = false;
              lastSeekDragValueRef.current = null;
              commitSeek(target);
            }}
            onPointerCancel={() => {
              isSeekingRef.current = false;
              lastSeekDragValueRef.current = null;
            }}
            onKeyUp={(e) => {
              if (
                e.key === 'ArrowLeft' ||
                e.key === 'ArrowRight' ||
                e.key === 'ArrowUp' ||
                e.key === 'ArrowDown' ||
                e.key === 'Home' ||
                e.key === 'End'
              ) {
                commitSeek(Number((e.target as HTMLInputElement).value));
              }
            }}
            aria-label="شريط تقدم الفيديو"
            className="w-full h-2 bg-gray-700/80 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:h-2.5 transition-all disabled:cursor-not-allowed"
            style={{
              direction: 'ltr',
              background: `linear-gradient(to right, #0d6e4f 0%, #10b981 ${progressPercent}%, #374151 ${progressPercent}%, #374151 100%)`,
            }}
          />
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between text-xs font-bold gap-2" dir="ltr">
          {/* Left Controls: Play/Pause, Volume, Time */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-xl bg-[#0d6e4f] hover:bg-[#0a4834] text-white transition-all shadow-md shadow-[#0d6e4f]/30 cursor-pointer"
              title={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ms-0.5" />
              )}
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-1.5 group/vol relative">
              <button
                type="button"
                onClick={toggleMute}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                title={isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <input
                type="range"
                dir="ltr"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="w-16 sm:w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-emerald-400 hidden sm:block"
                style={{ direction: 'ltr' }}
              />
            </div>

            {/* Current / Duration Time */}
            <span className="text-[11px] font-mono tabular-nums text-gray-300 ps-1" dir="ltr">
              {formatTime(currentTime)} / {effectiveDuration > 0 ? formatTime(effectiveDuration) : '--:--'}
            </span>
          </div>

          {/* Right Controls: Speed Selector & Fullscreen */}
          <div className="flex items-center gap-2">
            {/* Speed Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-400 text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer border border-emerald-500/30"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{playbackSpeed}x</span>
              </button>

              {/* Speed Menu Popover */}
              {showSpeedMenu && (
                <div
                  dir="rtl"
                  className="absolute bottom-full end-0 mb-2 w-32 bg-stone-900 border border-stone-700 rounded-2xl p-1.5 shadow-2xl z-50 text-xs font-bold space-y-0.5 animate-in fade-in slide-in-from-bottom-2"
                >
                  <div className="px-3 py-1.5 text-[10px] text-gray-400 border-b border-stone-800">
                    سرعة التشغيل
                  </div>
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleSpeedChange(rate)}
                      className={`w-full px-3 py-1.5 rounded-xl text-start flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        playbackSpeed === rate
                          ? 'bg-[#0d6e4f] text-white'
                          : 'text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      <span>{rate === 1 ? '1x (عادي)' : `${rate}x`}</span>
                      {playbackSpeed === rate && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fullscreen Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
              title={isFullscreen ? 'إلغاء ملء الشاشة' : 'ملء الشاشة'}
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4" />
              ) : (
                <Maximize className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
