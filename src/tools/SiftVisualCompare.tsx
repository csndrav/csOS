import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { HomeLang } from '../lib/homeCopy';
import {
  clampVisualOffset,
  computeVisualCrop,
  VISUAL_DURATION_OPTIONS,
  VISUAL_OFFSET_MAX_MS,
  VISUAL_OFFSET_MIN_MS,
  VISUAL_OFFSET_STEP_MS,
  VISUAL_TOKEN_TTL_MS,
  VISUAL_ZOOM_OPTIONS,
  visualAlignmentLabel,
  visualAlignmentStatus,
  visualCandidateLabel,
  visualTimeBounds,
  type SiftComparisonCandidate,
  type SiftVisualDurationMs,
  type SiftVisualView,
  type SiftVisualZoom,
} from './sift';
import type { ComparisonSessionHandle } from './siftEngine';

type FrameMeta = { mediaTime: number; expectedDisplayTime?: number };
type VideoWithVfc = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: (now: number, meta: FrameMeta) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

type Mode = 'frame' | 'motion';
type MobileSide = 'both' | 'A' | 'B';

interface TrackSnapshot {
  actualMs: number;
  effectivePct: number | null;
  crop: [number, number, number, number];
  displayW: number;
  displayH: number;
}

const COPY = {
  en: {
    title: 'Visual comparison',
    swap: 'Swap sides',
    close: 'Close',
    showA: 'Show A',
    showB: 'Show B',
    showBoth: 'Show both',
    source: (side: 'A' | 'B') => `Source ${side}`,
    prevFrame: '−1 frame',
    nextFrame: '+1 frame',
    sceneTime: 'Scene time',
    offsetB: 'Offset B',
    viewMode: 'Image scope',
    viewArea: 'Same area',
    viewPixels: 'Original pixels',
    fit: 'Fit',
    reset: 'Reset',
    duration: 'Motion duration',
    seconds: (s: number) => `${s} s`,
    play: 'Play motion',
    pause: 'Pause',
    resume: 'Resume',
    replay: 'Replay',
    backToFrame: 'Back to frame',
    choose: (side: 'A' | 'B') => `Choose ${side}`,
    reading: 'Reading local frames…',
    preparing: 'Preparing motion…',
    waiting: 'Waiting for both videos…',
    delta: (ms: number) => `Delta ${ms.toFixed(1)} ms`,
    measured: 'Measured',
    approx: 'Approximate',
    startAt: (ms: number) => `Start ${Math.round(ms)} ms`,
    finished: (s: number) => `Clip finished · ${s.toFixed(2)} s`,
    frameFailed: 'Frame unavailable — codec may not be supported by this browser.',
    codecUnsupported: 'MOTION_CODEC_UNSUPPORTED · Use still frame preview.',
    syncLimited: 'MOTION_SYNC_LIMITED · Check still frames instead.',
    expired: 'Preview expired. Press Replay or start a new comparison.',
    ratioWarn: 'Display aspect ratios differ. Verify scene framing.',
    durationWarn: 'Durations differ. Verify scene alignment.',
    effective: (pct: number) => `${pct}% eff.`,
    hidden: 'hidden',
    canvasAria: (side: 'A' | 'B') => `Comparison frame ${side}. Click, drag, or use arrow keys to pan.`,
    chooseDisabled: 'Select a valid session candidate.',
  },
  id: {
    title: 'Perbandingan visual',
    swap: 'Tukar sisi',
    close: 'Tutup',
    showA: 'Tampilkan A',
    showB: 'Tampilkan B',
    showBoth: 'Tampilkan keduanya',
    source: (side: 'A' | 'B') => `Sumber ${side}`,
    prevFrame: '−1 frame',
    nextFrame: '+1 frame',
    sceneTime: 'Waktu adegan',
    offsetB: 'Offset B',
    viewMode: 'Cakupan gambar',
    viewArea: 'Area sama',
    viewPixels: 'Piksel asli',
    fit: 'Pas layar',
    reset: 'Reset',
    duration: 'Durasi gerakan',
    seconds: (s: number) => `${s} detik`,
    play: 'Putar gerakan',
    pause: 'Jeda',
    resume: 'Lanjutkan',
    replay: 'Ulang',
    backToFrame: 'Kembali ke frame',
    choose: (side: 'A' | 'B') => `Pilih ${side}`,
    reading: 'Membaca frame lokal…',
    preparing: 'Menyiapkan gerakan…',
    waiting: 'Menunggu kedua video…',
    delta: (ms: number) => `Selisih ${ms.toFixed(1)} ms`,
    measured: 'Terukur',
    approx: 'Perkiraan',
    startAt: (ms: number) => `Mulai ${Math.round(ms)} ms`,
    finished: (s: number) => `Cuplikan selesai · ${s.toFixed(2)} detik`,
    frameFailed: 'Frame tidak tersedia — codec mungkin tidak didukung browser ini.',
    codecUnsupported: 'MOTION_CODEC_UNSUPPORTED · Gunakan pratinjau frame.',
    syncLimited: 'MOTION_SYNC_LIMITED · Periksa frame statis.',
    expired: 'Izin berakhir. Tekan Ulang atau mulai comparison baru.',
    ratioWarn: 'Rasio tampilan berbeda. Periksa cakupan adegan.',
    durationWarn: 'Durasi berbeda. Periksa kecocokan adegan.',
    effective: (pct: number) => `${pct}% efektif`,
    hidden: 'tersembunyi',
    canvasAria: (side: 'A' | 'B') => `Frame perbandingan ${side}. Klik, seret, atau pakai panah untuk geser.`,
    chooseDisabled: 'Pilih kandidat sesi yang valid.',
  },
} as const;

function candidateSpanMs(c: SiftComparisonCandidate | undefined): number {
  const ins = c?.inspection;
  const dur = ins?.video.durationS ?? ins?.containerDurationS ?? 0;
  return Number.isFinite(dur) && dur > 0 ? dur * 1000 : 0;
}

function candidateIntervalMs(c: SiftComparisonCandidate | undefined): number | null {
  const fps = c?.inspection?.video.fps;
  return fps && Number.isFinite(fps) && fps > 0 ? 1000 / fps : null;
}

function rangeStyle(value: number, min: number, max: number): CSSProperties {
  return {
    '--control-value': value,
    '--attr-min': min,
    '--attr-max': max,
  } as CSSProperties;
}

function seekVideo(video: HTMLVideoElement, targetS: number, signal: AbortSignal): Promise<void> {
  const clamped = Math.max(0, Number.isFinite(video.duration) && video.duration > 0 ? Math.min(video.duration - 0.001, targetS) : targetS);
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new Error('aborted'));
    const finish = () => {
      cleanup();
      resolve();
    };
    const fail = () => {
      cleanup();
      reject(new Error('decode'));
    };
    const onAbort = () => {
      cleanup();
      reject(new Error('aborted'));
    };
    const cleanup = () => {
      window.clearTimeout(timer);
      video.removeEventListener('seeked', finish);
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('error', fail);
      signal.removeEventListener('abort', onAbort);
    };
    const onLoaded = () => {
      if (Math.abs(video.currentTime - clamped) < 0.005) finish();
      else {
        try {
          video.currentTime = clamped;
        } catch {
          fail();
        }
      }
    };
    const timer = window.setTimeout(() => {
      cleanup();
      if (video.readyState >= 2) resolve();
      else reject(new Error('timeout'));
    }, 4000);
    signal.addEventListener('abort', onAbort, { once: true });
    video.addEventListener('error', fail, { once: true });
    if (video.readyState >= 2 && Math.abs(video.currentTime - clamped) < 0.004) {
      cleanup();
      resolve();
      return;
    }
    video.addEventListener('seeked', finish, { once: true });
    if (video.readyState < 1) {
      video.addEventListener('loadeddata', onLoaded, { once: true });
    } else {
      try {
        video.currentTime = clamped;
      } catch {
        fail();
      }
    }
  });
}

function drawFrameToCanvas(
  video: HTMLVideoElement,
  canvas: HTMLCanvasElement,
  displayW: number,
  displayH: number,
  crop: [number, number, number, number],
  zoom: SiftVisualZoom,
): number | null {
  const [x, y, w, h] = crop;
  const vw = video.videoWidth || displayW;
  const vh = video.videoHeight || displayH;
  const sx = (x * vw) / displayW;
  const sy = (y * vh) / displayH;
  const sw = Math.max(1, (w * vw) / displayW);
  const sh = Math.max(1, (h * vh) / displayH);

  const longest = Math.max(w, h, 1);
  const factor = Math.min(1, 960 / longest);
  const targetW = Math.max(1, Math.round(w * factor));
  const targetH = Math.max(1, Math.round(h * factor));
  if (canvas.width !== targetW) canvas.width = targetW;
  if (canvas.height !== targetH) canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = zoom === 'fit';
  ctx.clearRect(0, 0, targetW, targetH);
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetW, targetH);

  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return null;
  const dpr = window.devicePixelRatio || 1;
  return Math.round((rect.width * dpr * 100) / Math.max(1, w));
}

export function SiftVisualCompare({
  handle,
  lang,
  busy,
  onSelect,
  onClose,
}: {
  handle: ComparisonSessionHandle;
  lang: HomeLang;
  busy: boolean;
  onSelect: (candidateId: string) => void;
  onClose: () => void;
}) {
  const copy = COPY[lang];
  const uid = useId();
  const selectable = handle.session.candidates.filter((c) => c.selectable);
  const initialLeft = handle.session.visual?.left_id ?? selectable[0]?.candidate_id ?? '';
  const initialRight = handle.session.visual?.right_id ?? selectable.find((c) => c.candidate_id !== initialLeft)?.candidate_id ?? '';

  const [ids, setIds] = useState<[string, string]>([initialLeft, initialRight]);
  const [timeMs, setTimeMs] = useState<number>(() => {
    const a = selectable.find((c) => c.candidate_id === initialLeft);
    const b = selectable.find((c) => c.candidate_id === initialRight);
    const { minMs, maxMs } = visualTimeBounds(candidateSpanMs(a), candidateSpanMs(b), 0);
    return Math.round((minMs + maxMs) / 2);
  });
  const [offsetBMs, setOffsetBMs] = useState(0);
  const [view, setView] = useState<SiftVisualView>('area');
  const [zoom, setZoom] = useState<SiftVisualZoom>('fit');
  const [center, setCenter] = useState<[number, number]>([0.5, 0.5]);
  const [durationMs, setDurationMs] = useState<SiftVisualDurationMs>(4000);
  const [mode, setMode] = useState<Mode>('frame');
  const [paused, setPaused] = useState(false);
  const [motionEnded, setMotionEnded] = useState(false);
  const [mobileSide, setMobileSide] = useState<MobileSide>('both');
  const [statusText, setStatusText] = useState<string>(copy.reading);
  const [frameFailed, setFrameFailed] = useState(false);
  const [snaps, setSnaps] = useState<[TrackSnapshot | null, TrackSnapshot | null]>([null, null]);
  const [motionStamps, setMotionStamps] = useState<[string, string]>(['', '']);

  const urlsRef = useRef<Map<string, string>>(new Map());
  const videoRefs = useRef<[VideoWithVfc | null, VideoWithVfc | null]>([null, null]);
  const canvasRefs = useRef<[HTMLCanvasElement | null, HTMLCanvasElement | null]>([null, null]);
  const motionStopRef = useRef<(() => void) | null>(null);
  const motionToggleRef = useRef<(() => void) | null>(null);
  const dragRef = useRef<{
    side: 0 | 1;
    x: number;
    y: number;
    width: number;
    height: number;
    fracW: number;
    fracH: number;
    originCenter: [number, number];
    point: [number, number];
    moved: boolean;
  } | null>(null);

  // Create object URLs once for the active session blobs and revoke them on unmount.
  useEffect(() => {
    const map = new Map<string, string>();
    for (const [id, blob] of handle.blobs.entries()) {
      map.set(id, URL.createObjectURL(blob));
    }
    urlsRef.current = map;
    return () => {
      motionStopRef.current?.();
      for (const url of map.values()) URL.revokeObjectURL(url);
      urlsRef.current = new Map();
    };
  }, [handle]);

  // Stop local media on pagehide and enforce session expiry.
  useEffect(() => {
    const onHide = () => motionStopRef.current?.();
    window.addEventListener('pagehide', onHide);
    const leftMs = Math.max(0, handle.session.expires_at - Date.now());
    const timer = window.setTimeout(() => {
      motionStopRef.current?.();
      setStatusText(copy.expired);
    }, leftMs);
    return () => {
      window.removeEventListener('pagehide', onHide);
      window.clearTimeout(timer);
    };
  }, [copy.expired, handle.session.expires_at]);

  const candA = selectable.find((c) => c.candidate_id === ids[0]);
  const candB = selectable.find((c) => c.candidate_id === ids[1]);
  const spanA = candidateSpanMs(candA);
  const spanB = candidateSpanMs(candB);
  const intervalA = candidateIntervalMs(candA);
  const intervalB = candidateIntervalMs(candB);
  const stepMs = intervalA ?? 33.333;
  const bounds = visualTimeBounds(spanA, spanB, offsetBMs);
  const clampedTimeMs = Math.max(bounds.minMs, Math.min(bounds.maxMs, timeMs));

  const warnings: string[] = [];
  if (candA?.inspection && candB?.inspection) {
    const va = candA.inspection.video;
    const vb = candB.inspection.video;
    if (va.width * vb.height !== vb.width * va.height) warnings.push(copy.ratioWarn);
    if (Math.abs(spanA - spanB) > Math.max(1000, Math.max(spanA, spanB) / 50)) warnings.push(copy.durationWarn);
  }

  const stopMotion = () => {
    motionStopRef.current?.();
    motionStopRef.current = null;
    motionToggleRef.current = null;
    setPaused(false);
    setMotionEnded(false);
  };

  // Update <video> src when track candidate IDs change.
  useEffect(() => {
    const map = urlsRef.current;
    for (const i of [0, 1] as const) {
      const video = videoRefs.current[i];
      if (!video) continue;
      const target = map.get(ids[i]) ?? '';
      if (video.dataset.cid !== ids[i]) {
        video.dataset.cid = ids[i];
        video.src = target;
        video.load();
      }
    }
  }, [ids, handle]);

  // Render side-by-side frame previews whenever frame params change.
  useEffect(() => {
    if (mode !== 'frame' || !candA || !candB) return;
    const ctl = new AbortController();
    const timer = window.setTimeout(() => {
      setStatusText(copy.reading);
      setFrameFailed(false);
      const vA = videoRefs.current[0];
      const vB = videoRefs.current[1];
      const cA = canvasRefs.current[0];
      const cB = canvasRefs.current[1];
      if (!vA || !vB || !cA || !cB) return;

      const targetAS = clampedTimeMs / 1000;
      const targetBS = Math.max(0, (clampedTimeMs + offsetBMs) / 1000);

      void Promise.all([seekVideo(vA, targetAS, ctl.signal), seekVideo(vB, targetBS, ctl.signal)])
        .then(() => {
          if (ctl.signal.aborted) return;
          const dwA = candA.inspection?.video.width || vA.videoWidth || 320;
          const dhA = candA.inspection?.video.height || vA.videoHeight || 240;
          const dwB = candB.inspection?.video.width || vB.videoWidth || 320;
          const dhB = candB.inspection?.video.height || vB.videoHeight || 240;
          const longest = Math.max(dwA, dhA, dwB, dhB);
          const cropA = computeVisualCrop(dwA, dhA, view, zoom, center[0], center[1], longest);
          const cropB = computeVisualCrop(dwB, dhB, view, zoom, center[0], center[1], longest);
          const pctA = drawFrameToCanvas(vA, cA, dwA, dhA, cropA, zoom);
          const pctB = drawFrameToCanvas(vB, cB, dwB, dhB, cropB, zoom);
          const actualA = vA.currentTime * 1000;
          const actualB = vB.currentTime * 1000;
          const deltaMs = Math.abs(actualB - offsetBMs - actualA);
          const scopeOk =
            candA.inspection?.video.scanStatus === 'complete' && candB.inspection?.video.scanStatus === 'complete';
          const align = visualAlignmentStatus(deltaMs, intervalA, intervalB, scopeOk);
          setSnaps([
            { actualMs: actualA, effectivePct: pctA, crop: cropA, displayW: dwA, displayH: dhA },
            { actualMs: actualB, effectivePct: pctB, crop: cropB, displayW: dwB, displayH: dhB },
          ]);
          setStatusText(`${visualAlignmentLabel(align, lang)} · ${copy.delta(deltaMs)}`);
        })
        .catch((err: unknown) => {
          if (ctl.signal.aborted || (err instanceof Error && err.message === 'aborted')) return;
          setFrameFailed(true);
          setStatusText(copy.frameFailed);
        });
    }, 90);
    return () => {
      window.clearTimeout(timer);
      ctl.abort();
    };
  }, [candA, candB, center, clampedTimeMs, copy, intervalA, intervalB, lang, mode, offsetBMs, view, zoom]);

  const startMotion = (clipDuration: SiftVisualDurationMs = durationMs) => {
    stopMotion();
    const vA = videoRefs.current[0];
    const vB = videoRefs.current[1];
    if (!vA || !vB || !candA || !candB) return;

    const maxStart = Math.max(bounds.minMs, bounds.maxMs - clipDuration);
    const startMs = Math.min(clampedTimeMs, maxStart);
    const starts: [number, number] = [startMs, Math.max(0, startMs + offsetBMs)];
    const hasVfc = typeof vA.requestVideoFrameCallback === 'function' && typeof vB.requestVideoFrameCallback === 'function';
    const toleranceMs = Math.max(50, intervalA ?? 0, intervalB ?? 0);
    const expiry = Math.min(handle.session.expires_at, Date.now() + VISUAL_TOKEN_TTL_MS);

    let closed = false;
    let isPaused = false;
    let finished = false;
    let playing = false;
    let waiting = true;
    let driftTicks = 0;
    let attempts = 0;
    let epoch = 0;
    let samples: ({ t: number; at: number } | undefined)[] = [undefined, undefined];
    let handles: (number | undefined)[] = [undefined, undefined];

    setMode('motion');
    setPaused(false);
    setMotionEnded(false);
    setStatusText(copy.preparing);
    setMotionStamps(['', '']);

    const videos: [VideoWithVfc, VideoWithVfc] = [vA, vB];
    const halt = () => {
      epoch += 1;
      playing = false;
      videos.forEach((v, i) => {
        v.pause();
        const h = handles[i];
        if (h !== undefined) v.cancelVideoFrameCallback?.(h);
      });
      samples = [undefined, undefined];
      handles = [undefined, undefined];
    };
    const end = (text: string) => {
      halt();
      finished = true;
      setMotionEnded(true);
      setStatusText(text);
    };
    const fail = () => {
      if (!closed && !finished) end(copy.codecUnsupported);
    };
    const sample = (i: 0 | 1, now: number, meta: FrameMeta) => {
      if (!playing || closed || finished) return;
      samples[i] = { t: meta.mediaTime * 1000 - starts[i], at: meta.expectedDisplayTime ?? now };
      handles[i] = videos[i].requestVideoFrameCallback?.((n, m) => sample(i, n, m));
    };
    const tryStart = () => {
      if (closed || playing || isPaused || finished || videos.some((v) => v.seeking || v.readyState < 2)) return;
      waiting = false;
      playing = true;
      const round = ++epoch;
      videos.forEach((v, i) => {
        if (hasVfc) handles[i] = v.requestVideoFrameCallback?.((n, m) => sample(i as 0 | 1, n, m));
      });
      Promise.all(videos.map((v) => v.play())).catch(() => {
        if (round === epoch) fail();
      });
    };
    const resync = (elapsedMs: number) => {
      halt();
      waiting = true;
      driftTicks = 0;
      videos.forEach((v, i) => {
        v.currentTime = (starts[i] + elapsedMs) / 1000;
      });
    };

    videos.forEach((v, i) => {
      v.playbackRate = 1;
      v.currentTime = starts[i] / 1000;
      v.onwaiting = () => {
        if (playing) {
          halt();
          waiting = true;
          setStatusText(copy.waiting);
        }
      };
      v.onerror = () => fail();
      v.onended = () => end(copy.finished(clipDuration / 1000));
    });

    const interval = window.setInterval(() => {
      if (closed || finished) return;
      if (Date.now() >= expiry) {
        end(copy.expired);
        return;
      }
      if (waiting) {
        tryStart();
        return;
      }
      if (!playing) return;
      const elapsed: [number, number] = [vA.currentTime * 1000 - starts[0], vB.currentTime * 1000 - starts[1]];
      if (Math.max(elapsed[0], elapsed[1]) >= clipDuration) {
        end(copy.finished(clipDuration / 1000));
        return;
      }
      const s0 = samples[0];
      const s1 = samples[1];
      const measured = hasVfc && !!s0 && !!s1;
      const delta = measured ? Math.abs(s0.t - s1.t - s0.at + s1.at) : Math.abs(elapsed[0] - elapsed[1]);
      setMotionStamps([`${Math.round(starts[0] + elapsed[0])} ms`, `${Math.round(starts[1] + elapsed[1])} ms`]);
      setStatusText(`${measured ? copy.measured : copy.approx} · ${copy.delta(delta)} · ${copy.startAt(startMs)}`);
      driftTicks = delta > toleranceMs ? driftTicks + 1 : 0;
      if (driftTicks >= 3) {
        if (attempts++ >= 2) end(copy.syncLimited);
        else resync(Math.max(0, Math.min(elapsed[0], elapsed[1])));
      }
    }, 33);

    motionStopRef.current = () => {
      closed = true;
      window.clearInterval(interval);
      halt();
      videos.forEach((v) => {
        v.onwaiting = null;
        v.onerror = null;
        v.onended = null;
      });
    };

    const togglePause = () => {
      if (closed || finished) return;
      isPaused = !isPaused;
      setPaused(isPaused);
      if (isPaused) halt();
      else waiting = true;
    };
    motionToggleRef.current = togglePause;
  };

  const toggleMotionPause = () => {
    motionToggleRef.current?.();
  };

  const backToFrame = () => {
    stopMotion();
    setMode('frame');
  };

  const stepFrame = (dir: -1 | 1) => {
    backToFrame();
    setTimeMs(Math.max(bounds.minMs, Math.min(bounds.maxMs, Math.round(clampedTimeMs + dir * stepMs))));
  };

  const swapSides = () => {
    backToFrame();
    setIds(([a, b]) => [b, a]);
    setOffsetBMs((o) => clampVisualOffset(-o));
  };

  const changeTrack = (index: 0 | 1, value: string) => {
    backToFrame();
    setIds((prev) => (value === prev[1 - index] ? [prev[1], prev[0]] : index === 0 ? [value, prev[1]] : [prev[0], value]));
  };

  const resetView = () => {
    backToFrame();
    setZoom('fit');
    setView('area');
    setCenter([0.5, 0.5]);
    setOffsetBMs(0);
    const { minMs, maxMs } = visualTimeBounds(spanA, spanB, 0);
    setTimeMs(Math.round((minMs + maxMs) / 2));
  };

  const onCanvasKeyDown = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const deltas: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const delta = deltas[e.key];
    if (!delta) return;
    e.preventDefault();
    const factor = typeof zoom === 'number' ? zoom : 1;
    setCenter(([cx, cy]) => [
      Math.max(0, Math.min(1, cx + (delta[0] * 0.04) / factor)),
      Math.max(0, Math.min(1, cy + (delta[1] * 0.04) / factor)),
    ]);
  };

  const onCanvasPointerDown = (side: 0 | 1, e: PointerEvent<HTMLCanvasElement>) => {
    const snap = snaps[side];
    if (!snap || zoom === 'fit') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const [x, y, w, h] = snap.crop;
    const point: [number, number] = [
      (x + (w * (e.clientX - rect.left)) / rect.width) / snap.displayW,
      (y + (h * (e.clientY - rect.top)) / rect.height) / snap.displayH,
    ];
    dragRef.current = {
      side,
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      height: rect.height,
      fracW: w / snap.displayW,
      fracH: h / snap.displayH,
      originCenter: center,
      point,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onCanvasPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) < 3) return;
    d.moved = true;
    setCenter([
      Math.max(0, Math.min(1, d.originCenter[0] - (dx * d.fracW) / d.width)),
      Math.max(0, Math.min(1, d.originCenter[1] - (dy * d.fracH) / d.height)),
    ]);
  };

  const onCanvasPointerUp = () => {
    const d = dragRef.current;
    if (d && !d.moved) {
      setCenter([Math.max(0, Math.min(1, d.point[0])), Math.max(0, Math.min(1, d.point[1]))]);
    }
    dragRef.current = null;
  };

  const cycleMobileSide = () => {
    setMobileSide((s) => (s === 'both' ? 'A' : s === 'A' ? 'B' : 'both'));
  };

  const toggleLabel = mobileSide === 'A' ? copy.showB : mobileSide === 'B' ? copy.showBoth : copy.showA;

  return (
    <div className="sift-visual" aria-label={copy.title}>
      <div className="sift-visual-bar">
        <strong className="sift-visual-title">{copy.title}</strong>
        <div className="sift-row-actions">
          <button type="button" className="chop-btn is-ghost sift-mini-btn" onClick={swapSides}>
            {copy.swap}
          </button>
          <button type="button" className="chop-btn is-ghost sift-mini-btn sift-ab-toggle" onClick={cycleMobileSide}>
            {toggleLabel}
          </button>
          <button
            type="button"
            className="chop-btn is-ghost sift-mini-btn"
            onClick={() => {
              stopMotion();
              onClose();
            }}
          >
            {copy.close}
          </button>
        </div>
      </div>

      <div className="sift-ab-grid" data-side={mobileSide}>
        {(['A', 'B'] as const).map((side, index) => {
          const i = index as 0 | 1;
          const cand = i === 0 ? candA : candB;
          const snap = snaps[i];
          const stamp =
            mode === 'motion'
              ? motionStamps[i]
              : snap
                ? `${snap.actualMs.toFixed(1)} ms · ${snap.effectivePct !== null ? copy.effective(snap.effectivePct) : copy.hidden}`
                : '';
          const selectId = `${uid}-src-${side}`;
          return (
            <div key={side} className="sift-ab-track">
              <label className="sr-only" htmlFor={selectId}>
                {copy.source(side)}
              </label>
              <select
                id={selectId}
                className="sift-visual-select"
                value={ids[i]}
                disabled={busy}
                onChange={(e) => changeTrack(i, e.target.value)}
              >
                {selectable.map((c, idx) => (
                  <option key={c.candidate_id} value={c.candidate_id}>
                    {side} · {idx + 1} · {c.variant}
                    {c.inspection ? ` (${c.inspection.video.width}×${c.inspection.video.height})` : ''}
                  </option>
                ))}
              </select>
              {cand && (
                <span className="sift-mono">
                  {visualCandidateLabel(cand, handle.session.recommended_id, lang)}
                  {cand.inspection?.video.fps ? ` · ${cand.inspection.video.fps.toFixed(2)} FPS` : ''}
                </span>
              )}
              <div className={`sift-ab-screen${zoom !== 'fit' && mode === 'frame' ? ' is-zoomed' : ''}`}>
                <canvas
                  ref={(el) => {
                    canvasRefs.current[i] = el;
                  }}
                  hidden={mode !== 'frame' || frameFailed}
                  tabIndex={mode === 'frame' && !frameFailed ? 0 : -1}
                  role="img"
                  aria-label={copy.canvasAria(side)}
                  onKeyDown={onCanvasKeyDown}
                  onPointerDown={(e) => onCanvasPointerDown(i, e)}
                  onPointerMove={onCanvasPointerMove}
                  onPointerUp={onCanvasPointerUp}
                  onPointerCancel={() => {
                    dragRef.current = null;
                  }}
                />
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  muted
                  playsInline
                  preload="metadata"
                  hidden={mode !== 'motion'}
                  className={mode === 'frame' ? 'sift-ab-decoder' : undefined}
                />
              </div>
              <span className="sift-mono sift-ab-stamp">{stamp}</span>
            </div>
          );
        })}
      </div>

      <div className="sift-visual-controls">
        <div className="sift-slider-row">
          <label className="sift-visual-label" htmlFor={`${uid}-time`}>
            {copy.sceneTime}
          </label>
          <div className="sift-row-actions">
            <button type="button" className="chop-btn is-ghost sift-mini-btn" disabled={busy || clampedTimeMs <= bounds.minMs} onClick={() => stepFrame(-1)}>
              {copy.prevFrame}
            </button>
            <span className="sift-mono sift-num">{Math.round(clampedTimeMs)} ms</span>
            <button type="button" className="chop-btn is-ghost sift-mini-btn" disabled={busy || clampedTimeMs >= bounds.maxMs} onClick={() => stepFrame(1)}>
              {copy.nextFrame}
            </button>
          </div>
        </div>
        <input
          id={`${uid}-time`}
          className="sift-range"
          type="range"
          min={Math.ceil(bounds.minMs)}
          max={Math.max(Math.ceil(bounds.minMs) + 1, Math.floor(bounds.maxMs))}
          step={10}
          value={Math.round(clampedTimeMs)}
          aria-valuetext={`${Math.round(clampedTimeMs)} ms`}
          style={rangeStyle(Math.round(clampedTimeMs), Math.ceil(bounds.minMs), Math.max(Math.ceil(bounds.minMs) + 1, Math.floor(bounds.maxMs)))}
          onChange={(e) => {
            backToFrame();
            setTimeMs(Number(e.target.value));
          }}
        />

        <div className="sift-slider-row">
          <label className="sift-visual-label" htmlFor={`${uid}-offset`}>
            {copy.offsetB}
          </label>
          <span className="sift-mono sift-num">{offsetBMs > 0 ? `+${offsetBMs}` : offsetBMs} ms</span>
        </div>
        <input
          id={`${uid}-offset`}
          className="sift-range"
          type="range"
          min={VISUAL_OFFSET_MIN_MS}
          max={VISUAL_OFFSET_MAX_MS}
          step={VISUAL_OFFSET_STEP_MS}
          value={offsetBMs}
          aria-valuetext={`${offsetBMs > 0 ? '+' : ''}${offsetBMs} ms`}
          style={rangeStyle(offsetBMs, VISUAL_OFFSET_MIN_MS, VISUAL_OFFSET_MAX_MS)}
          onChange={(e) => {
            backToFrame();
            setOffsetBMs(clampVisualOffset(Number(e.target.value)));
          }}
        />

        <div className="sift-visual-toolbar">
          <label className="sr-only" htmlFor={`${uid}-view`}>
            {copy.viewMode}
          </label>
          <select
            id={`${uid}-view`}
            className="sift-visual-select is-compact"
            value={view}
            onChange={(e) => {
              backToFrame();
              setView(e.target.value as SiftVisualView);
            }}
          >
            <option value="area">{copy.viewArea}</option>
            <option value="pixels">{copy.viewPixels}</option>
          </select>
          <div className="chop-seg sift-zoom-seg" role="group" aria-label="Zoom">
            {VISUAL_ZOOM_OPTIONS.map((z) => (
              <button
                key={String(z)}
                type="button"
                aria-pressed={zoom === z}
                onClick={() => {
                  backToFrame();
                  setZoom(z);
                }}
              >
                {z === 'fit' ? copy.fit : `${z * 100}%`}
              </button>
            ))}
          </div>
          <button type="button" className="chop-btn is-ghost sift-mini-btn" onClick={resetView}>
            {copy.reset}
          </button>
        </div>

        <div className="sift-visual-toolbar">
          <label className="sr-only" htmlFor={`${uid}-dur`}>
            {copy.duration}
          </label>
          <select
            id={`${uid}-dur`}
            className="sift-visual-select is-compact"
            value={durationMs}
            onChange={(e) => {
              const next = Number(e.target.value) as SiftVisualDurationMs;
              setDurationMs(next);
              if (mode === 'motion') startMotion(next);
            }}
          >
            {VISUAL_DURATION_OPTIONS.map((ms) => (
              <option key={ms} value={ms}>
                {copy.seconds(ms / 1000)}
              </option>
            ))}
          </select>
          {mode === 'frame' ? (
            <button type="button" className="chop-btn is-ghost sift-mini-btn" disabled={busy || !candA || !candB} onClick={() => startMotion()}>
              {copy.play}
            </button>
          ) : (
            <>
              {!motionEnded && (
                <button type="button" className="chop-btn is-ghost sift-mini-btn" onClick={toggleMotionPause}>
                  {paused ? copy.resume : copy.pause}
                </button>
              )}
              <button type="button" className="chop-btn is-ghost sift-mini-btn" onClick={() => startMotion()}>
                {copy.replay}
              </button>
              <button type="button" className="chop-btn is-ghost sift-mini-btn" onClick={backToFrame}>
                {copy.backToFrame}
              </button>
            </>
          )}
        </div>
      </div>

      <span className="sift-mono sift-visual-status" role="status" aria-live="polite">
        {statusText}
      </span>
      {warnings.length > 0 && <span className="sift-mono sift-fidelity-warn">{warnings.join(' · ')}</span>}

      <div className="sift-row-actions">
        <button
          type="button"
          className="chop-save"
          disabled={busy || !candA}
          title={!candA ? copy.chooseDisabled : undefined}
          onClick={() => {
            if (!candA) return;
            stopMotion();
            onSelect(candA.candidate_id);
          }}
        >
          {copy.choose('A')}
        </button>
        <button
          type="button"
          className="chop-save"
          disabled={busy || !candB}
          title={!candB ? copy.chooseDisabled : undefined}
          onClick={() => {
            if (!candB) return;
            stopMotion();
            onSelect(candB.candidate_id);
          }}
        >
          {copy.choose('B')}
        </button>
      </div>
    </div>
  );
}
