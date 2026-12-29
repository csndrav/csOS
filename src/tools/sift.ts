import type { HomeLang } from '../lib/homeCopy';
import { toolStorageKey } from './storage';

export const SIFT_VERSION = 'Basalt 2.0';
export const TIKWM_API = 'https://www.tikwm.com/api/';
/** Batas ukuran unduhan, sama dengan `max_bytes` bawaan di repo Sift. */
export const MAX_BYTES = 500_000_000;
/** Batas jumlah foto per album, sama dengan `max_photos` bawaan di repo Sift. */
export const MAX_PHOTOS = 100;
/** Batas piksel per gambar, sama dengan `max_image_pixels` bawaan di repo Sift. */
export const MAX_IMAGE_PIXELS = 50_000_000;
/** Batas riwayat metadata permanen di browser. */
export const MAX_HISTORY = 50;
/** Masa berlaku snapshot galeri foto (10 menit, sama dengan Basalt 2.0). */
export const GALLERY_TTL_MS = 10 * 60 * 1000;
/** Masa berlaku sesi comparison manual (30 menit, sama dengan Basalt 2.0). */
export const COMPARISON_TTL_MS = 30 * 60 * 1000;
/** Batas kandidat unik per sesi comparison manual. */
export const COMPARISON_MAX_CANDIDATES = 8;
/** Batas percobaan resume Range per transfer MP4. */
export const RESUME_MAX_ATTEMPTS = 2;
/** Masa berlaku izin pemutaran motion preview (120 detik, sama dengan Basalt 2.0). */
export const VISUAL_TOKEN_TTL_MS = 120_000;
/** Rentang dan langkah koreksi offset B dalam milidetik. */
export const VISUAL_OFFSET_MIN_MS = -2000;
export const VISUAL_OFFSET_MAX_MS = 2000;
export const VISUAL_OFFSET_STEP_MS = 10;
/** Pilihan zoom bersama dan durasi cuplikan motion preview (Basalt 2.0). */
export const VISUAL_ZOOM_OPTIONS = ['fit', 1, 2, 4] as const;
export const VISUAL_DURATION_OPTIONS = [3000, 4000, 5000] as const;
/** Pemetaan codec audio ke ekstensi kontainer lossless (selaras `tkdl/audio.py`). */
export const AUDIO_CONTAINERS: Readonly<Record<string, { ext: SiftAudioExt; mime: string }>> = {
  aac: { ext: 'm4a', mime: 'audio/mp4' },
  alac: { ext: 'm4a', mime: 'audio/mp4' },
  mp3: { ext: 'mp3', mime: 'audio/mpeg' },
  flac: { ext: 'mka', mime: 'audio/x-matroska' },
};
/** TikWM membatasi satu permintaan per detik. */
export const MIN_GAP_MS = 1100;
export const RETRY_DELAYS_MS = [1000, 3000] as const;
export const TIKWM_TIMEOUT_MS = 60_000;

export const HISTORY_KEY = toolStorageKey('sift', 'history');

export type SiftMediaType = 'video' | 'photo';
export type SiftFormat = 'auto' | 'mp4' | 'audio' | 'mp3' | 'photo';
export type SiftFormatFilter = 'all' | 'mp4' | 'audio' | 'mp3' | 'photo';
export type SiftAudioSource = 'auto' | 'video' | 'provider';
export type SiftAudioExt = 'm4a' | 'mp3' | 'mka';
export type SiftAudioEvidenceStatus =
  | 'pending'
  | 'complete'
  | 'offset_warning'
  | 'limited'
  | 'missing'
  | 'truncated'
  | 'invalid'
  | 'packet_identical'
  | 'decoded_identical'
  | 'transcoded';
export type SiftAudioOperation = 'preserved_in_mp4' | 'stream_copy' | 'direct_copy' | 'transcoded';
export type SiftHdScope = 'pending' | 'filtered' | 'out_of_scope' | 'disabled' | 'available' | 'unavailable' | 'provider_failed';
export type SiftHdSelectionStatus =
  | 'pending'
  | 'preferred_verified'
  | 'alternate_verified'
  | 'below_hd'
  | 'no_audio'
  | 'partial';
export type SiftQuality = 'nowm' | 'hd' | 'wm' | 'source';
export type SiftQualityStatus = 'standard' | 'pending' | 'verified' | 'partial';
export type SiftIntegrityStatus = 'pending' | 'source_verified' | 'failed';
export type SiftOriginalStatus = 'not_checked' | 'original_matched' | 'original_mismatch';
export type SiftScanStatus = 'pending' | 'complete' | 'partial';
export type SiftCadence = 'cfr' | 'vfr' | 'unknown';
export type SiftAudioStatus = 'verified' | 'none' | 'unknown';
export type SiftSelectionMode = 'auto' | 'manual';
export type SiftAvSyncStatus = 'aligned' | 'unavailable' | 'partial' | 'offset_detected' | 'large_offset' | 'no_audio' | 'not_run';
export type SiftFrameIntegrityStatus = 'not_run' | 'complete' | 'limited';
export type SiftVisualZoom = (typeof VISUAL_ZOOM_OPTIONS)[number];
export type SiftVisualView = 'area' | 'pixels';
export type SiftVisualDurationMs = (typeof VISUAL_DURATION_OPTIONS)[number];
export type SiftVisualAlignmentStatus = 'aligned' | 'approximate' | 'unknown';
export type SiftVisualHdStatus =
  | 'available'
  | 'filtered'
  | 'out_of_scope'
  | 'skipped'
  | 'failed'
  | 'unavailable'
  | 'ineligible';
export type SiftVisualSourceRelation = 'same_bytes' | 'different_bytes' | 'unknown';
export type SiftWarning =
  | 'FIDELITY_PARTIAL'
  | 'DURATION_MISMATCH'
  | 'RESOLUTION_FPS_TRADEOFF'
  | 'SOURCE_REUSED'
  | 'ORIGINAL_MISMATCH'
  | 'TIMELINE_GAP'
  | 'AV_OFFSET_DETECTED'
  | 'FRAME_AUDIT_LIMITED'
  | 'POTENTIAL_FREEZE'
  | 'MULTIPLE_TIKTOKIO_HD'
  | 'VISUAL_ALIGNMENT_LIMITED'
  | 'HD_PROVIDER_DISABLED'
  | 'HD_LABEL_MISMATCH'
  | 'HD_ALTERNATE_SOURCE'
  | 'HD_BELOW_TARGET'
  | 'HD_SCAN_LIMITED'
  | 'HD_REUSED_SNAPSHOT'
  | 'AUDIO_MULTIPLE_DEFAULTS'
  | 'AUDIO_SCAN_LIMITED'
  | 'AUDIO_PROVIDER_SEPARATE'
  | 'AUDIO_TRANSCODED'
  | 'AUDIO_PARAMETERS_CHANGED'
  | 'AUDIO_REUSED_SNAPSHOT';
export type SiftNaming = 'id' | 'title';
export type SiftDuplicatePolicy = 'auto' | 'reuse' | 'keep';
export type SiftDownloadStatus = 'downloaded' | 'reused';
export type SiftImageExt = 'jpg' | 'png' | 'webp';

export interface SiftPhoto {
  index: number;
  url: string;
}

export interface SiftCandidate {
  kind: 'mp4_nowm' | 'mp4_hd' | 'mp4_wm';
  url: string;
  size: number | null;
}

export interface SiftCandidateAlias {
  provider: 'tikwm' | 'tiktokio';
  variant: SiftCandidate['kind'];
}

export interface SiftHdCandidateRow {
  provider: 'tikwm' | 'tiktokio';
  variant: SiftCandidate['kind'];
  index: number;
  sha256: string;
  aliases: SiftCandidateAlias[];
  audio_status: SiftAudioEvidenceStatus;
  width: number;
  height: number;
  fps: number | null;
}

export interface SiftHdSelection {
  policy_version: 2;
  strict: boolean;
  status: SiftHdSelectionStatus;
  tiktokio_hd: SiftHdScope;
  selected_has_tiktokio_hd_alias?: boolean;
  site_reference_status: 'not_checked';
  fallback_reason?: string | null;
  candidates?: SiftHdCandidateRow[];
  failures?: { provider: string; variant: string; index: number; reason: string }[];
  display_width?: number;
  display_height?: number;
}

export interface SiftAudioStreamEvidence {
  stream_index: number;
  codec: string | null;
  sample_rate_hz: number | null;
  channels: number | null;
  channel_layout?: string | null;
  language?: string | null;
  default?: boolean;
  duration_s: number | null;
  sample_count?: number | null;
  decoded_frames?: number;
  bitrate_bps?: number | null;
  start_s?: number | null;
  end_s?: number | null;
}

export interface SiftAudioFidelity {
  source: 'embedded' | 'provider';
  operation?: SiftAudioOperation;
  status: SiftAudioEvidenceStatus;
  streams?: SiftAudioStreamEvidence[];
  input_stream_index?: number | null;
  multiple_defaults?: boolean;
  source_mp4_sha256?: string;
  source_status?: SiftAudioEvidenceStatus;
  input_codec?: string | null;
  output_codec?: string | null;
  sample_rate_hz?: number | null;
  channels?: number | null;
  channel_layout?: string | null;
  bitrate_bps?: number | null;
  duration_s?: number | null;
  input_sample_rate_hz?: number | null;
  input_channels?: number | null;
  packet_count?: number;
  output_packet_count?: number;
  source_packet_sha256?: string;
  output_packet_sha256?: string;
  sample_count?: number | null;
  output_sample_count?: number | null;
}

export interface SiftVisualHdReport {
  status: SiftVisualHdStatus;
  candidate_ids: string[];
  source_relation: SiftVisualSourceRelation;
  site_reference_status: 'not_checked';
}

export interface SiftVisualReport {
  available: boolean;
  left_id: string | null;
  right_id: string | null;
  frame_available: boolean;
  motion_available: boolean;
  warnings: string[];
  tiktokio_hd: SiftVisualHdReport;
}

export interface SiftVisualComparisonSummary {
  version: 1;
  recommended_candidate_id: string;
  selected_candidate_id: string;
  selected_has_tiktokio_hd_alias: boolean;
  tiktokio_hd_status: SiftVisualHdStatus;
  source_relation: SiftVisualSourceRelation;
  site_reference_status: 'not_checked';
}

export interface SiftTimeline {
  gap_count: number;
  max_gap_ms: number | null;
  sample_count: number;
  cadence: SiftCadence;
  duration_s: number | null;
  missing_timestamp_count: number;
}

export interface SiftAvSyncAudioStream {
  stream_index: number;
  status: Exclude<SiftAvSyncStatus, 'no_audio' | 'not_run'>;
  partial: boolean;
  start_offset_ms: number | null;
  end_offset_ms: number | null;
  duration_delta_ms: number | null;
  sample_count: number;
  missing_timestamp_count: number;
}

export interface SiftAvSync {
  method?: 'stream-timeline-v1';
  status: SiftAvSyncStatus;
  partial?: boolean;
  audio_streams?: SiftAvSyncAudioStream[];
}

export interface SiftFrameIntegrity {
  status: SiftFrameIntegrityStatus;
  method?: 'decoded-framehash-v1';
  frames_checked?: number;
  identical_consecutive_frames?: number;
  potential_freeze_count?: number;
}

export interface SiftTransferStats {
  resume_enabled: boolean;
  resumed: boolean;
  bytes_resumed: number;
  network_bytes: number;
  range_attempts: number;
  restart_count: number;
}

export interface SiftVideoInspection {
  width: number;
  height: number;
  fps: number | null;
  fpsRatio: string | null;
  codec: string | null;
  profile: string | null;
  bitrateBps: number | null;
  durationS: number | null;
  frameCount: number;
  cadence: SiftCadence;
  rotation: number;
  scanStatus: SiftScanStatus;
  timeline?: SiftTimeline;
}

export interface SiftAudioInspection {
  streamIndex?: number;
  codec: string | null;
  sampleRateHz: number | null;
  channels: number | null;
  channelLayout?: string | null;
  language?: string | null;
  default?: boolean;
  durationS: number | null;
  sampleCount?: number | null;
  decodedFrames?: number;
  bitrateBps?: number | null;
  startS?: number | null;
  endS?: number | null;
}

export interface SiftFidelityInspection {
  bytes: number;
  sha256: string;
  containerDurationS: number | null;
  scanCompleted: boolean;
  video: SiftVideoInspection;
  audioStreams: SiftAudioInspection[];
  audioStatus: SiftAudioStatus;
  avSync?: SiftAvSync;
  timeline?: SiftTimeline;
  warnings: SiftWarning[];
}

export interface SiftCandidateRow {
  variant: 'mp4_nowm' | 'mp4_hd' | 'mp4_wm';
  status: 'selected' | 'evaluated' | 'excluded';
  width?: number;
  height?: number;
  fps?: number | null;
  codec?: string | null;
  bitrate_bps?: number | null;
  cadence?: SiftCadence;
  scan?: SiftScanStatus;
  audio?: SiftAudioStatus;
  error?: SiftErrorCode;
  warnings?: SiftWarning[];
}

export interface SiftFidelityReport {
  policy_version: 1;
  scan_completed: boolean;
  source_sha256: string;
  output_sha256?: string;
  video: SiftVideoInspection;
  audio_streams: SiftAudioInspection[];
  audio_status: SiftAudioStatus;
  container_duration_s: number | null;
  selection_reason: string;
  candidates: SiftCandidateRow[];
}

export interface SiftComparisonCandidate {
  candidate_id: string;
  variant: SiftCandidate['kind'];
  aliases: SiftCandidateAlias[];
  selectable: boolean;
  recommended: boolean;
  bytes: number;
  sha256: string;
  inspection?: SiftFidelityInspection;
  av_sync?: SiftAvSync;
  frame_integrity?: SiftFrameIntegrity;
  timeline?: SiftTimeline;
  transfer?: SiftTransferStats;
  warnings: SiftWarning[];
  error?: SiftErrorCode;
}

export interface SiftComparisonSession {
  comparison_id: string;
  video_id: string;
  canonical_url: string;
  created_at: number;
  expires_at: number;
  quality_status: SiftQualityStatus;
  recommended_id: string;
  recommendation_reason: string;
  warnings: SiftWarning[];
  candidates: SiftComparisonCandidate[];
  visual?: SiftVisualReport;
}

export interface SiftOptions {
  format: SiftFormat;
  quality: SiftQuality;
  naming: SiftNaming;
  withAudio: boolean;
  duplicate: SiftDuplicatePolicy;
  resume?: boolean;
  hdStrict?: boolean;
  audioSource?: SiftAudioSource;
  audioTrack?: number | null;
}

export const DEFAULTS: SiftOptions = {
  format: 'auto',
  quality: 'nowm',
  naming: 'id',
  withAudio: false,
  duplicate: 'auto',
  resume: true,
  hdStrict: false,
  audioSource: 'auto',
  audioTrack: null,
};

export interface SiftPlan {
  canonical_url: string;
  video_id: string;
  provider: 'tikwm';
  media_type: SiftMediaType;
  title: string;
  author: string;
  duration_s: number | null;
  cover_url: string | null;
  variant: 'audio' | 'mp4_nowm' | 'mp4_hd' | 'mp4_wm' | 'photo_album';
  format: 'mp4' | 'audio' | 'mp3' | 'photo';
  filename: string;
  extension?: string | null;
  extension_pending?: boolean;
  media_url: string;
  size: number | null;
  photos: SiftPhoto[];
  audio_url: string | null;
  audio_source?: 'video' | 'provider';
  audio_track?: number | null;
  with_audio: boolean;
  formats_available?: ('mp4' | 'audio' | 'mp3' | 'photo')[];
  audio_available?: boolean;
  photo_count?: number;
  photo_total?: number;
  selected_photos?: number[];
  quality_requested?: SiftQuality;
  quality_status?: SiftQualityStatus;
  integrity_status?: SiftIntegrityStatus;
  fidelity_scan_status?: SiftScanStatus;
  original_status?: SiftOriginalStatus;
  candidates?: SiftCandidate[];
  selection_mode?: SiftSelectionMode;
  visual_comparison?: SiftVisualComparisonSummary | null;
  hd_selection?: SiftHdSelection | null;
  audio_fidelity?: SiftAudioFidelity | null;
  frame_integrity?: SiftFrameIntegrity;
  av_sync?: SiftAvSync;
  transfer?: SiftTransferStats;
}

export interface SiftHistoryMember {
  name: string;
  role: 'video' | 'audio' | 'photo' | 'archive';
  bytes: number;
  sha256: string;
}

export interface SiftHistoryEntry {
  id: number;
  media_id: string;
  canonical_url: string;
  title: string;
  author: string;
  media_type: SiftMediaType;
  format: 'mp4' | 'audio' | 'mp3' | 'photo';
  extension?: string | null;
  source_history_id?: number;
  audio_source?: 'auto' | 'video' | 'provider';
  audio_track?: number | null;
  hd_strict?: boolean;
  variant: SiftPlan['variant'];
  filename: string;
  bytes: number;
  sha256: string;
  content_sha256: string;
  photo_count: number;
  photo_total?: number;
  selected_photos?: number[];
  with_audio: boolean;
  quality: SiftQuality;
  quality_requested?: SiftQuality;
  quality_status?: SiftQualityStatus;
  integrity_status?: SiftIntegrityStatus;
  fidelity_scan_status?: SiftScanStatus;
  original_status?: SiftOriginalStatus;
  selection_mode?: SiftSelectionMode;
  selected_candidate_id?: string;
  recommended_candidate_id?: string;
  visual_comparison?: SiftVisualComparisonSummary | null;
  hd_selection?: SiftHdSelection | null;
  audio_fidelity?: SiftAudioFidelity | null;
  aliases?: SiftCandidateAlias[];
  av_sync?: SiftAvSync;
  frame_integrity?: SiftFrameIntegrity;
  timeline?: SiftTimeline;
  transfer?: SiftTransferStats;
  warnings?: SiftWarning[];
  fidelity?: SiftFidelityReport;
  naming: SiftNaming;
  duration_s: number | null;
  cover_url: string | null;
  created_at: string;
  files: SiftHistoryMember[];
}

export type SiftErrorCode =
  | 'E_INPUT'
  | 'E_LINK'
  | 'E_TRACK'
  | 'E_OPTIONS'
  | 'E_FORMAT'
  | 'E_SELECTION'
  | 'E_PRIVATE'
  | 'E_GEO'
  | 'E_NOT_FOUND'
  | 'E_SLIDESHOW'
  | 'E_NO_AUDIO'
  | 'E_QUALITY'
  | 'E_HD_UNAVAILABLE'
  | 'E_AUDIO_UNAVAILABLE'
  | 'E_AUDIO_UNVERIFIED'
  | 'E_AUDIO_FORMAT'
  | 'E_INTEGRITY'
  | 'E_COMPARISON_STALE'
  | 'E_VISUAL_LIMIT'
  | 'E_BUSY'
  | 'E_PROVIDER'
  | 'E_NETWORK'
  | 'E_RATE'
  | 'E_IO'
  | 'E_TOO_BIG'
  | 'E_CANCELLED';

export class SiftFailure extends Error {
  readonly code: SiftErrorCode;
  constructor(code: SiftErrorCode, message: string = code) {
    super(message);
    this.code = code;
  }
}

export type PyReply<T> = { ok: true; value: T } | { ok: false; code: string; message: string };

const KNOWN_CODES: ReadonlySet<string> = new Set<SiftErrorCode>([
  'E_INPUT',
  'E_LINK',
  'E_TRACK',
  'E_OPTIONS',
  'E_FORMAT',
  'E_SELECTION',
  'E_PRIVATE',
  'E_GEO',
  'E_NOT_FOUND',
  'E_SLIDESHOW',
  'E_NO_AUDIO',
  'E_QUALITY',
  'E_HD_UNAVAILABLE',
  'E_AUDIO_UNAVAILABLE',
  'E_AUDIO_UNVERIFIED',
  'E_AUDIO_FORMAT',
  'E_INTEGRITY',
  'E_COMPARISON_STALE',
  'E_VISUAL_LIMIT',
  'E_BUSY',
  'E_PROVIDER',
  'E_NETWORK',
  'E_RATE',
  'E_IO',
  'E_TOO_BIG',
  'E_CANCELLED',
]);

/** Mengurai balasan JSON dari inti Python; balasan rusak dianggap galat provider. */
export function parseReply<T>(json: string): T {
  let reply: PyReply<T>;
  try {
    reply = JSON.parse(json) as PyReply<T>;
  } catch {
    throw new SiftFailure('E_PROVIDER');
  }
  if (reply.ok) return reply.value;
  throw new SiftFailure(KNOWN_CODES.has(reply.code) ? (reply.code as SiftErrorCode) : 'E_PROVIDER', reply.message);
}

export function tikwmUrl(canonicalUrl: string): string {
  return `${TIKWM_API}?${new URLSearchParams({ url: canonicalUrl, hd: '1' }).toString()}`;
}

/** TikWM menjawab HTTP 200 dengan `code: -1` saat kena batas kecepatan. */
export function isRateLimitMessage(message: unknown): boolean {
  return typeof message === 'string' && /limit|too many|1 request/i.test(message);
}

export function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

export const retryDelayMs = (attempt: number): number | null => RETRY_DELAYS_MS[attempt] ?? null;

/**
 * Cek tanda tangan berkas sebelum disimpan: MP4 punya `ftyp` di byte 4–8,
 * audio boleh juga berawalan `ID3` atau frame MP3 (0xFFE_). Sama dengan `transfer` di Sift asli.
 */
export function looksLikeMedia(head: Uint8Array, audio: boolean): boolean {
  const ftyp = head.length >= 8 && head[4] === 0x66 && head[5] === 0x74 && head[6] === 0x79 && head[7] === 0x70;
  if (ftyp) return true;
  if (!audio) return false;
  const id3 = head.length >= 3 && head[0] === 0x49 && head[1] === 0x44 && head[2] === 0x33;
  const frame = head.length >= 2 && head[0] === 0xff && (head[1] & 0xe0) === 0xe0;
  return id3 || frame;
}

/**
 * Deteksi format foto (JPEG, PNG, WebP) dari magic bytes.
 * Sama dengan `FORMATS` di `tkdl/photos.py` pada Sift Basalt 1.1.0+.
 */
export function detectImageExt(head: Uint8Array): SiftImageExt | null {
  if (head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return 'jpg';
  if (
    head.length >= 8 &&
    head[0] === 0x89 &&
    head[1] === 0x50 &&
    head[2] === 0x4e &&
    head[3] === 0x47 &&
    head[4] === 0x0d &&
    head[5] === 0x0a &&
    head[6] === 0x1a &&
    head[7] === 0x0a
  ) {
    return 'png';
  }
  if (
    head.length >= 12 &&
    head[0] === 0x52 &&
    head[1] === 0x49 &&
    head[2] === 0x46 &&
    head[3] === 0x46 &&
    head[8] === 0x57 &&
    head[9] === 0x45 &&
    head[10] === 0x42 &&
    head[11] === 0x50
  ) {
    return 'webp';
  }
  return null;
}

export function imageMimeType(ext: SiftImageExt): string {
  switch (ext) {
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    default:
      return 'image/jpeg';
  }
}

export function formatPhotoMemberName(index: number, ext: SiftImageExt): string {
  return `${String(index).padStart(3, '0')}.${ext}`;
}

export function normalizePhotoIndices(indices: readonly number[], total: number): number[] {
  const unique = new Set<number>();
  for (const idx of indices) {
    if (Number.isInteger(idx) && idx >= 1 && idx <= total) unique.add(idx);
  }
  return Array.from(unique).sort((a, b) => a - b);
}

export function formatSelectionRange(indices: readonly number[]): string {
  const sorted = Array.from(new Set(indices.filter((n) => Number.isInteger(n) && n >= 1))).sort((a, b) => a - b);
  if (!sorted.length) return '';
  const ranges: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push(start === end ? String(start) : `${start}–${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push(start === end ? String(start) : `${start}–${end}`);
  return ranges.join(', ');
}

export function sameSelection(a: readonly number[] | undefined, b: readonly number[] | undefined): boolean {
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

export function resolveOutputFilename(plan: SiftPlan, singleExt?: SiftImageExt, selectedIndices?: readonly number[]): string {
  const count = selectedIndices ? selectedIndices.length : plan.photos.length;
  if (plan.format === 'photo' && count === 1 && !plan.with_audio && singleExt) {
    const isSubset = plan.photos.length > 1 && !!selectedIndices;
    if (isSubset) {
      const idx = String(selectedIndices[0]).padStart(3, '0');
      return plan.filename.replace(/\.zip$/i, `-${idx}.${singleExt}`);
    }
    return plan.filename.replace(/\.zip$/i, `.${singleExt}`);
  }
  return plan.filename;
}

/** Hitung SHA-256 hex (huruf kecil) memakai Web Crypto API. */
export async function sha256Hex(data: Uint8Array | ArrayBuffer): Promise<string> {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest('SHA-256', copy.buffer);
  const view = new Uint8Array(digest);
  let out = '';
  for (let i = 0; i < view.length; i++) out += view[i].toString(16).padStart(2, '0');
  return out;
}

/** Canonical payload JSON untuk fingerprint album, selaras dengan `duplicates.album_fingerprint`. */
export function albumFingerprintPayload(members: readonly SiftHistoryMember[]): string {
  const normalized = members
    .filter((m) => m.role === 'photo' || m.role === 'audio')
    .map((m) => ({
      bytes: m.bytes,
      name: m.name,
      role: m.role,
      sha256: m.sha256,
    }));
  return JSON.stringify(normalized);
}

export async function computeAlbumFingerprint(members: readonly SiftHistoryMember[]): Promise<string> {
  return sha256Hex(new TextEncoder().encode(albumFingerprintPayload(members)));
}

/** Tambahkan suffix `-1`, `-2`, … untuk kebijakan duplicate `keep` (selaras dengan `same_name`). */
export function nextKeepFilename(filename: string, existingNames: Iterable<string>): string {
  const taken = new Set<string>();
  for (const name of existingNames) taken.add(name.toLowerCase());
  if (!taken.has(filename.toLowerCase())) return filename;
  const dot = filename.lastIndexOf('.');
  const base = dot > 0 ? filename.slice(0, dot) : filename;
  const ext = dot > 0 ? filename.slice(dot) : '';
  for (let i = 1; i < 10_000; i++) {
    const candidate = `${base}-${i}${ext}`;
    if (!taken.has(candidate.toLowerCase())) return candidate;
  }
  return `${base}-${Date.now()}${ext}`;
}

interface Mp4Box {
  type: string;
  headerSize: number;
  start: number;
  end: number;
}

function readFourCC(bytes: Uint8Array, offset: number): string {
  return String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
}

function readUint64(view: DataView, offset: number): number {
  const hi = view.getUint32(offset, false);
  const lo = view.getUint32(offset + 4, false);
  return hi * 0x1_0000_0000 + lo;
}

function readChildBoxes(bytes: Uint8Array, view: DataView, start: number, end: number): Mp4Box[] {
  const boxes: Mp4Box[] = [];
  let pos = start;
  while (pos + 8 <= end) {
    let size = view.getUint32(pos, false);
    const type = readFourCC(bytes, pos + 4);
    let headerSize = 8;
    if (size === 1) {
      if (pos + 16 > end) break;
      size = readUint64(view, pos + 8);
      headerSize = 16;
    } else if (size === 0) {
      size = end - pos;
    }
    if (size < headerSize || pos + size > end) break;
    boxes.push({ type, headerSize, start: pos, end: pos + size });
    pos += size;
  }
  return boxes;
}

function normalizeCodec(fourcc: string): string {
  const c = fourcc.toLowerCase();
  if (c === 'avc1' || c === 'avc3') return 'h264';
  if (c === 'hvc1' || c === 'hev1') return 'hevc';
  if (c === 'av01') return 'av1';
  if (c === 'vp09') return 'vp9';
  if (c === 'mp4a') return 'aac';
  return c;
}

function avcProfileName(idc: number): string {
  switch (idc) {
    case 66:
      return 'baseline';
    case 77:
      return 'main';
    case 100:
      return 'high';
    case 110:
      return 'high10';
    case 122:
      return 'high422';
    case 244:
      return 'high444';
    default:
      return `profile_${idc}`;
  }
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function parseRotation(view: DataView, matrixOffset: number, end: number): number {
  if (matrixOffset + 20 > end) return 0;
  const a = view.getInt32(matrixOffset, false) / 65536;
  const b = view.getInt32(matrixOffset + 4, false) / 65536;
  const deg = Math.round((Math.atan2(b, a) * 180) / Math.PI);
  return ((deg % 360) + 360) % 360;
}

function parseMvhdDuration(view: DataView, box: Mp4Box): number | null {
  const body = box.start + box.headerSize;
  if (body + 4 > box.end) return null;
  const version = view.getUint8(body);
  let timescale = 0;
  let duration = 0;
  if (version === 1) {
    if (body + 32 > box.end) return null;
    timescale = view.getUint32(body + 20, false);
    duration = readUint64(view, body + 24);
  } else {
    if (body + 20 > box.end) return null;
    timescale = view.getUint32(body + 12, false);
    duration = view.getUint32(body + 16, false);
  }
  if (!timescale || !Number.isFinite(duration) || duration <= 0) return null;
  return duration / timescale;
}

function decodeIsoLanguage(packed: number): string | null {
  const c1 = (packed >> 10) & 0x1f;
  const c2 = (packed >> 5) & 0x1f;
  const c3 = packed & 0x1f;
  if (!c1 || !c2 || !c3) return null;
  const code = String.fromCharCode(c1 + 0x60, c2 + 0x60, c3 + 0x60);
  if (code === 'und' || !/^[a-z]{3}$/.test(code)) return null;
  return code;
}

function parseMdhd(view: DataView, box: Mp4Box): { timescale: number; durationS: number | null; language: string | null } {
  const body = box.start + box.headerSize;
  if (body + 4 > box.end) return { timescale: 0, durationS: null, language: null };
  const version = view.getUint8(body);
  let timescale = 0;
  let duration = 0;
  let langOffset = 0;
  if (version === 1) {
    if (body + 32 > box.end) return { timescale: 0, durationS: null, language: null };
    timescale = view.getUint32(body + 20, false);
    duration = readUint64(view, body + 24);
    langOffset = body + 32;
  } else {
    if (body + 20 > box.end) return { timescale: 0, durationS: null, language: null };
    timescale = view.getUint32(body + 12, false);
    duration = view.getUint32(body + 16, false);
    langOffset = body + 20;
  }
  const language = langOffset + 2 <= box.end ? decodeIsoLanguage(view.getUint16(langOffset, false)) : null;
  return { timescale, durationS: timescale > 0 && duration > 0 ? duration / timescale : null, language };
}

function parseTkhd(view: DataView, box: Mp4Box): { width: number; height: number; rotation: number; enabled: boolean } {
  const body = box.start + box.headerSize;
  if (body + 4 > box.end) return { width: 0, height: 0, rotation: 0, enabled: true };
  const version = view.getUint8(body);
  const flags = (view.getUint8(body + 1) << 16) | (view.getUint8(body + 2) << 8) | view.getUint8(body + 3);
  const matrixOffset = version === 1 ? body + 52 : body + 40;
  const sizeOffset = version === 1 ? body + 88 : body + 76;
  if (sizeOffset + 8 > box.end) return { width: 0, height: 0, rotation: 0, enabled: (flags & 1) !== 0 };
  const width = Math.round(view.getUint32(sizeOffset, false) / 65536);
  const height = Math.round(view.getUint32(sizeOffset + 4, false) / 65536);
  const rotation = parseRotation(view, matrixOffset, box.end);
  return { width, height, rotation, enabled: (flags & 1) !== 0 };
}

function parseStts(
  view: DataView,
  box: Mp4Box,
  timescale: number,
): {
  frameCount: number;
  durationS: number | null;
  fps: number | null;
  fpsRatio: string | null;
  cadence: SiftCadence;
  gapCount: number;
  maxGapMs: number | null;
  missingTimestampCount: number;
} {
  const body = box.start + box.headerSize;
  if (body + 8 > box.end) {
    return { frameCount: 0, durationS: null, fps: null, fpsRatio: null, cadence: 'unknown', gapCount: 0, maxGapMs: null, missingTimestampCount: 0 };
  }
  const entryCount = view.getUint32(body + 4, false);
  let pos = body + 8;
  let frameCount = 0;
  let totalTicks = 0;
  let missingTimestampCount = 0;
  const deltas: number[] = [];
  for (let i = 0; i < entryCount && pos + 8 <= box.end; i++) {
    const sampleCount = view.getUint32(pos, false);
    const sampleDelta = view.getUint32(pos + 4, false);
    pos += 8;
    if (sampleCount > 0) {
      frameCount += sampleCount;
      totalTicks += sampleCount * sampleDelta;
      if (sampleDelta > 0) deltas.push(sampleDelta);
      else missingTimestampCount += sampleCount;
    }
  }
  const durationS = timescale > 0 && totalTicks > 0 ? totalTicks / timescale : null;
  let fps: number | null = null;
  let fpsRatio: string | null = null;
  if (frameCount > 0 && timescale > 0 && totalTicks > 0) {
    fps = Math.round(((frameCount * timescale) / totalTicks) * 1000) / 1000;
    const num = frameCount * timescale;
    const den = totalTicks;
    const g = gcd(num, den);
    fpsRatio = `${Math.round(num / g)}/${Math.round(den / g)}`;
  }
  let cadence: SiftCadence = 'unknown';
  let gapCount = 0;
  let maxGapMs: number | null = null;
  if (deltas.length === 1) {
    cadence = 'cfr';
  } else if (deltas.length > 1) {
    const mean = totalTicks / frameCount;
    const spread = Math.max(...deltas) - Math.min(...deltas);
    cadence = spread <= Math.max(2, mean * 0.02) ? 'cfr' : 'vfr';
    if (timescale > 0 && mean > 0) {
      const gapThreshold = mean * 2.5;
      for (const d of deltas) {
        if (d > gapThreshold) {
          gapCount += 1;
          const gapMs = Math.round((d / timescale) * 10000) / 10;
          maxGapMs = maxGapMs === null ? gapMs : Math.max(maxGapMs, gapMs);
        }
      }
    }
  }
  return { frameCount, durationS, fps, fpsRatio, cadence, gapCount, maxGapMs, missingTimestampCount };
}

function parseStszSampleSizes(view: DataView, box: Mp4Box): number[] | null {
  const body = box.start + box.headerSize;
  if (body + 12 > box.end) return null;
  const sampleSize = view.getUint32(body + 4, false);
  const sampleCount = view.getUint32(body + 8, false);
  if (sampleCount === 0) return [];
  if (sampleSize > 0) return Array.from({ length: sampleCount }, () => sampleSize);
  const out: number[] = [];
  let pos = body + 12;
  for (let i = 0; i < sampleCount && pos + 4 <= box.end; i++) {
    out.push(view.getUint32(pos, false));
    pos += 4;
  }
  return out.length === sampleCount ? out : null;
}

function parseStszBytes(view: DataView, box: Mp4Box): number | null {
  const body = box.start + box.headerSize;
  if (body + 12 > box.end) return null;
  const sampleSize = view.getUint32(body + 4, false);
  const sampleCount = view.getUint32(body + 8, false);
  if (sampleCount === 0) return null;
  if (sampleSize > 0) return sampleSize * sampleCount;
  let total = 0;
  let pos = body + 12;
  for (let i = 0; i < sampleCount && pos + 4 <= box.end; i++) {
    total += view.getUint32(pos, false);
    pos += 4;
  }
  return total > 0 ? total : null;
}

function channelLayoutFor(channels: number | null): string | null {
  if (channels === 1) return 'mono';
  if (channels === 2) return 'stereo';
  if (channels === 6) return '5.1';
  if (channels === 8) return '7.1';
  return null;
}

/**
 * Inspeksi kontainer MP4 murni (ISO BMFF) di browser tanpa FFmpeg.
 * Membaca `moov`/`mvhd`/`trak`/`tkhd`/`mdia`/`mdhd`/`hdlr`/`minf`/`stbl` (`stsd`, `stts`, `stsz`).
 */
export function inspectMp4(bytes: Uint8Array, sha256: string): SiftFidelityInspection {
  if (bytes.length < 16 || !looksLikeMedia(bytes, false)) {
    throw new SiftFailure('E_QUALITY');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const topBoxes = readChildBoxes(bytes, view, 0, bytes.byteLength);
  const moov = topBoxes.find((b) => b.type === 'moov');
  if (!moov) throw new SiftFailure('E_QUALITY');

  const moovChildren = readChildBoxes(bytes, view, moov.start + moov.headerSize, moov.end);
  const mvhd = moovChildren.find((b) => b.type === 'mvhd');
  const containerDurationS = mvhd ? parseMvhdDuration(view, mvhd) : null;

  let video: SiftVideoInspection | null = null;
  const audioStreams: SiftAudioInspection[] = [];
  let streamIdx = -1;

  for (const trak of moovChildren) {
    if (trak.type !== 'trak') continue;
    streamIdx += 1;
    const trakChildren = readChildBoxes(bytes, view, trak.start + trak.headerSize, trak.end);
    const tkhd = trakChildren.find((b) => b.type === 'tkhd');
    const mdia = trakChildren.find((b) => b.type === 'mdia');
    if (!mdia) continue;

    const mdiaChildren = readChildBoxes(bytes, view, mdia.start + mdia.headerSize, mdia.end);
    const hdlr = mdiaChildren.find((b) => b.type === 'hdlr');
    if (!hdlr || hdlr.start + hdlr.headerSize + 12 > hdlr.end) continue;
    const handler = readFourCC(bytes, hdlr.start + hdlr.headerSize + 8);
    if (handler !== 'vide' && handler !== 'soun') continue;

    const mdhd = mdiaChildren.find((b) => b.type === 'mdhd');
    const { timescale, durationS: mdhdDuration, language } = mdhd
      ? parseMdhd(view, mdhd)
      : { timescale: 0, durationS: null, language: null };

    const minf = mdiaChildren.find((b) => b.type === 'minf');
    const minfChildren = minf ? readChildBoxes(bytes, view, minf.start + minf.headerSize, minf.end) : [];
    const stbl = minfChildren.find((b) => b.type === 'stbl');
    const stblChildren = stbl ? readChildBoxes(bytes, view, stbl.start + stbl.headerSize, stbl.end) : [];

    const stsd = stblChildren.find((b) => b.type === 'stsd');
    let codec: string | null = null;
    let profile: string | null = null;
    let entryWidth = 0;
    let entryHeight = 0;
    let channels: number | null = null;
    let sampleRateHz: number | null = null;

    if (stsd && stsd.start + stsd.headerSize + 16 <= stsd.end) {
      const entryStart = stsd.start + stsd.headerSize + 8;
      const entrySize = view.getUint32(entryStart, false);
      const entryEnd = Math.min(stsd.end, entryStart + entrySize);
      if (entrySize >= 8 && entryEnd >= entryStart + 8) {
        const fourcc = readFourCC(bytes, entryStart + 4);
        codec = normalizeCodec(fourcc);
        if (handler === 'vide' && entryStart + 86 <= entryEnd) {
          entryWidth = view.getUint16(entryStart + 32, false);
          entryHeight = view.getUint16(entryStart + 34, false);
          const subBoxes = readChildBoxes(bytes, view, entryStart + 86, entryEnd);
          const avcc = subBoxes.find((b) => b.type === 'avcC');
          if (avcc && avcc.start + avcc.headerSize + 2 <= avcc.end) {
            profile = avcProfileName(view.getUint8(avcc.start + avcc.headerSize + 1));
          }
        } else if (handler === 'soun' && entryStart + 36 <= entryEnd) {
          const ch = view.getUint16(entryStart + 24, false);
          const sr = Math.round(view.getUint32(entryStart + 32, false) / 65536);
          channels = ch > 0 ? ch : null;
          sampleRateHz = sr > 0 ? sr : null;
        }
      }
    }

    if (handler === 'vide' && !video) {
      const tk = tkhd ? parseTkhd(view, tkhd) : { width: 0, height: 0, rotation: 0, enabled: true };
      const width = tk.width > 0 ? tk.width : entryWidth;
      const height = tk.height > 0 ? tk.height : entryHeight;
      if (width <= 0 || height <= 0) continue;
      const stts = stblChildren.find((b) => b.type === 'stts');
      const timing = stts
        ? parseStts(view, stts, timescale)
        : {
            frameCount: 0,
            durationS: null,
            fps: null,
            fpsRatio: null,
            cadence: 'unknown' as SiftCadence,
            gapCount: 0,
            maxGapMs: null,
            missingTimestampCount: 0,
          };
      const durationS = timing.durationS ?? mdhdDuration ?? containerDurationS;
      const roundedDuration = durationS !== null ? Math.round(durationS * 1000) / 1000 : null;
      const stsz = stblChildren.find((b) => b.type === 'stsz');
      const sampleBytes = stsz ? parseStszBytes(view, stsz) : null;
      const bitrateBps =
        sampleBytes !== null && durationS !== null && durationS > 0
          ? Math.round((sampleBytes * 8) / durationS)
          : durationS !== null && durationS > 0
            ? Math.round((bytes.byteLength * 8) / durationS)
            : null;
      const scanStatus: SiftScanStatus = timing.frameCount > 0 && durationS !== null && durationS > 0 ? 'complete' : 'partial';
      const timeline: SiftTimeline = {
        gap_count: timing.gapCount,
        max_gap_ms: timing.maxGapMs,
        sample_count: timing.frameCount,
        cadence: timing.cadence,
        duration_s: roundedDuration,
        missing_timestamp_count: timing.missingTimestampCount,
      };
      video = {
        width,
        height,
        fps: timing.fps,
        fpsRatio: timing.fpsRatio,
        codec,
        profile,
        bitrateBps,
        durationS: roundedDuration,
        frameCount: timing.frameCount,
        cadence: timing.cadence,
        rotation: tk.rotation,
        scanStatus,
        timeline,
      };
    } else if (handler === 'soun') {
      const tk = tkhd ? parseTkhd(view, tkhd) : { width: 0, height: 0, rotation: 0, enabled: true };
      const stsz = stblChildren.find((b) => b.type === 'stsz');
      const stszBytes = stsz ? parseStszBytes(view, stsz) : null;
      const stszCount = stsz && stsz.start + stsz.headerSize + 12 <= stsz.end ? view.getUint32(stsz.start + stsz.headerSize + 8, false) : null;
      const stts = stblChildren.find((b) => b.type === 'stts');
      const audioTiming = stts ? parseStts(view, stts, timescale) : null;
      const audioDurationS = audioTiming?.durationS ?? mdhdDuration;
      const roundedAudioDur = audioDurationS !== null ? Math.round(audioDurationS * 1000) / 1000 : null;
      const decodedFrames = stszCount ?? audioTiming?.frameCount ?? 0;
      const bitrateBps =
        stszBytes !== null && audioDurationS !== null && audioDurationS > 0
          ? Math.round((stszBytes * 8) / audioDurationS)
          : null;
      const sampleCount =
        sampleRateHz !== null && audioDurationS !== null && audioDurationS > 0
          ? Math.round(sampleRateHz * audioDurationS)
          : null;
      audioStreams.push({
        streamIndex: streamIdx,
        codec,
        sampleRateHz,
        channels,
        channelLayout: channelLayoutFor(channels),
        language,
        default: tk.enabled,
        durationS: roundedAudioDur,
        sampleCount,
        decodedFrames,
        bitrateBps,
        startS: roundedAudioDur !== null ? 0 : null,
        endS: roundedAudioDur,
      });
    }
  }

  if (!video) throw new SiftFailure('E_QUALITY');
  const audioStatus: SiftAudioStatus =
    audioStreams.length === 0
      ? 'none'
      : audioStreams.some((a) => a.codec !== null && (a.channels !== null || a.sampleRateHz !== null))
        ? 'verified'
        : 'unknown';
  const complete = video.scanStatus === 'complete';
  const avSync = computeAvSync(video, audioStreams, complete);
  const warnings: SiftWarning[] = [];
  if (video.timeline && video.timeline.gap_count > 0) warnings.push('TIMELINE_GAP');
  if (avSync.status === 'offset_detected' || avSync.status === 'large_offset') warnings.push('AV_OFFSET_DETECTED');

  return {
    bytes: bytes.byteLength,
    sha256: sha256.toLowerCase(),
    containerDurationS: containerDurationS !== null ? Math.round(containerDurationS * 1000) / 1000 : video.durationS,
    scanCompleted: complete,
    video,
    audioStreams,
    audioStatus,
    avSync,
    timeline: video.timeline,
    warnings,
  };
}

const AV_SYNC_ORDER: Record<SiftAvSyncStatus, number> = {
  not_run: -1,
  no_audio: 0,
  aligned: 0,
  unavailable: 1,
  partial: 2,
  offset_detected: 3,
  large_offset: 4,
};

/**
 * Hitung alignment durasi/timeline video-audio tanpa FFmpeg (selaras ambang Basalt 1.5.0:
 * >= 100 ms offset_detected, >= 250 ms large_offset).
 */
export function computeAvSync(
  video: Pick<SiftVideoInspection, 'durationS' | 'timeline'>,
  audioStreams: readonly SiftAudioInspection[],
  complete: boolean,
): SiftAvSync {
  if (audioStreams.length === 0) {
    return { method: 'stream-timeline-v1', status: 'no_audio', partial: false, audio_streams: [] };
  }
  const hasAnomaly = (video.timeline?.missing_timestamp_count ?? 0) > 0;
  const rows: SiftAvSyncAudioStream[] = audioStreams.map((a, index) => {
    const known = video.durationS !== null && a.durationS !== null;
    const endOffset = known ? Math.round((a.durationS! - video.durationS!) * 10000) / 10 : null;
    const absOffset = endOffset !== null ? Math.abs(endOffset) : 0;
    const partial = !complete || !known || hasAnomaly;
    const status: Exclude<SiftAvSyncStatus, 'no_audio' | 'not_run'> =
      absOffset >= 250 ? 'large_offset' : absOffset >= 100 ? 'offset_detected' : partial ? 'partial' : 'aligned';
    return {
      stream_index: index + 1,
      status,
      partial,
      start_offset_ms: known ? 0 : null,
      end_offset_ms: endOffset,
      duration_delta_ms: endOffset,
      sample_count: 0,
      missing_timestamp_count: 0,
    };
  });
  let worst: SiftAvSyncStatus = 'aligned';
  for (const r of rows) {
    if (AV_SYNC_ORDER[r.status] > AV_SYNC_ORDER[worst]) worst = r.status;
  }
  return {
    method: 'stream-timeline-v1',
    status: worst,
    partial: rows.some((r) => r.partial),
    audio_streams: rows,
  };
}

/** Validasi strong ETag sesuai RFC 9110 & aturan resume Basalt 1.5.0 (menolak weak `W/` ETag). */
export function strongEtag(value: string | null | undefined): boolean {
  return typeof value === 'string' && /^"[\x21\x23-\x7e\x80-\xff]*"$/.test(value);
}

/** Validasi balasan HTTP 206 Range sebelum menyambung chunk unduhan MP4. */
export function validContentRange(
  status: number,
  contentRange: string | null,
  responseEtag: string | null,
  expectedEtag: string,
  offset: number,
  total: number,
  contentEncoding: string | null,
  contentLength: string | null,
): boolean {
  if (status !== 206) return false;
  if (!strongEtag(expectedEtag) || responseEtag !== expectedEtag) return false;
  if (contentRange !== `bytes ${offset}-${total - 1}/${total}`) return false;
  if ((contentEncoding ?? 'identity').toLowerCase() !== 'identity') return false;
  if (contentLength !== null) {
    if (!/^\d{1,15}$/.test(contentLength)) return false;
    if (Number(contentLength) !== total - offset) return false;
  }
  return true;
}

export const candidateIdFromHash = (sha256: string): string => `c-${sha256.toLowerCase().slice(0, 24)}`;

export const isComparisonExpired = (session: Pick<SiftComparisonSession, 'expires_at'>, now: number = Date.now()): boolean =>
  session.expires_at <= now;

export function selectComparisonCandidate(
  session: SiftComparisonSession,
  candidateId: string,
  now: number = Date.now(),
): SiftComparisonCandidate {
  if (isComparisonExpired(session, now)) throw new SiftFailure('E_COMPARISON_STALE');
  const candidate = session.candidates.find((c) => c.candidate_id === candidateId && c.selectable);
  if (!candidate) throw new SiftFailure('E_COMPARISON_STALE');
  return candidate;
}

/** Cek apakah kandidat (atau alias-nya) berasal dari provider & varian tertentu. */
export function hasCandidateVariant(
  candidate: Pick<SiftComparisonCandidate, 'variant' | 'aliases'>,
  provider: SiftCandidateAlias['provider'],
  variant: SiftCandidate['kind'],
): boolean {
  if (candidate.aliases.some((a) => a.provider === provider && a.variant === variant)) return true;
  return provider === 'tikwm' && candidate.variant === variant;
}

/**
 * Bangun laporan visual comparison selaras `comparison.visual_report` di Basalt 1.6.0.
 * Di browser, sumber jaringan hanya TikWM sehingga `tiktokio_hd.status` bernilai `'out_of_scope'`
 * kecuali sesi membawa kandidat/alias `tiktokio` (mis. dari fixture atau impor sesi).
 */
export function buildVisualReport(
  session: Pick<SiftComparisonSession, 'candidates' | 'recommended_id'>,
  opts: { wm?: boolean; provider?: 'auto' | 'tikwm' | 'tiktokio'; tiktokioEnabled?: boolean } = {},
): SiftVisualReport {
  const wm = opts.wm ?? false;
  const provider = opts.provider ?? 'tikwm';
  const tiktokioEnabled = opts.tiktokioEnabled ?? false;

  const selectable = session.candidates.filter((c) => c.selectable);
  const ordered = [...selectable].sort((a, b) => {
    if (a.recommended !== b.recommended) return a.recommended ? -1 : 1;
    if (a.inspection && b.inspection) return compareFidelityInspections(b.inspection, a.inspection);
    return 0;
  });
  const rec = session.recommended_id;
  const isHd = (c: SiftComparisonCandidate) => hasCandidateVariant(c, 'tiktokio', 'mp4_hd');
  const hdIds = ordered.filter(isHd).map((c) => c.candidate_id);
  const alternatives = ordered.filter((c) => c.candidate_id !== rec).map((c) => c.candidate_id);

  let status: SiftVisualHdStatus;
  if (wm) {
    status = 'filtered';
  } else if (provider === 'tikwm' || (provider === 'auto' && !tiktokioEnabled)) {
    status = 'out_of_scope';
  } else if (hdIds.length > 0) {
    status = 'available';
  } else if (session.candidates.some(isHd)) {
    status = 'ineligible';
  } else if (session.candidates.some((c) => !c.selectable && c.error === 'E_BUSY' && isHd(c))) {
    status = 'skipped';
  } else if (session.candidates.some((c) => !c.selectable && !!c.error && isHd(c))) {
    status = 'failed';
  } else {
    status = 'unavailable';
  }

  const finalIds = status === 'available' ? hdIds : [];
  const rightId = finalIds.find((id) => id !== rec) ?? alternatives[0] ?? null;
  const relation: SiftVisualSourceRelation =
    finalIds.length === 0 ? 'unknown' : finalIds.includes(rec) ? 'same_bytes' : 'different_bytes';
  const available = rightId !== null;

  return {
    available,
    left_id: available ? rec : ordered[0]?.candidate_id ?? rec ?? null,
    right_id: rightId,
    frame_available: available,
    motion_available: available,
    warnings: [],
    tiktokio_hd: {
      status,
      candidate_ids: finalIds,
      source_relation: relation,
      site_reference_status: 'not_checked',
    },
  };
}

/** Ringkasan receipt `visual_comparison` untuk riwayat unduhan pilihan manual (Basalt 1.6.0). */
export function buildVisualSummary(
  session: Pick<SiftComparisonSession, 'candidates' | 'recommended_id' | 'visual'>,
  candidate: Pick<SiftComparisonCandidate, 'candidate_id' | 'variant' | 'aliases'>,
): SiftVisualComparisonSummary {
  const hd = (session.visual ?? buildVisualReport(session)).tiktokio_hd;
  return {
    version: 1,
    recommended_candidate_id: session.recommended_id,
    selected_candidate_id: candidate.candidate_id,
    selected_has_tiktokio_hd_alias: hasCandidateVariant(candidate, 'tiktokio', 'mp4_hd'),
    tiktokio_hd_status: hd.status,
    source_relation: hd.source_relation,
    site_reference_status: 'not_checked',
  };
}

export function clampVisualOffset(ms: number): number {
  if (!Number.isFinite(ms)) return 0;
  const snapped = Math.round(ms / VISUAL_OFFSET_STEP_MS) * VISUAL_OFFSET_STEP_MS;
  return Math.max(VISUAL_OFFSET_MIN_MS, Math.min(VISUAL_OFFSET_MAX_MS, snapped));
}

export function visualTimeBounds(
  spanAMs: number,
  spanBMs: number,
  offsetBMs: number,
): { minMs: number; maxMs: number } {
  const offset = clampVisualOffset(offsetBMs);
  const safeA = Number.isFinite(spanAMs) && spanAMs > 0 ? spanAMs : 0;
  const safeB = Number.isFinite(spanBMs) && spanBMs > 0 ? spanBMs : 0;
  const minMs = Math.max(0, -offset);
  const maxMs = Math.max(minMs, Math.min(safeA, safeB - offset));
  return { minMs, maxMs };
}

/**
 * Hitung kotak crop `[x, y, w, h]` pada koordinat tampilan video untuk mode `area` (area relatif sama)
 * atau `pixels` (jumlah piksel asli) dengan zoom `fit | 1 | 2 | 4`.
 */
export function computeVisualCrop(
  displayW: number,
  displayH: number,
  view: SiftVisualView,
  zoom: SiftVisualZoom,
  centerX: number,
  centerY: number,
  longestSide: number = Math.max(displayW, displayH),
): [number, number, number, number] {
  const W = Math.max(1, Math.round(displayW));
  const H = Math.max(1, Math.round(displayH));
  const cx = Number.isFinite(centerX) ? Math.max(0, Math.min(1, centerX)) : 0.5;
  const cy = Number.isFinite(centerY) ? Math.max(0, Math.min(1, centerY)) : 0.5;

  let w = W;
  let h = H;
  if (zoom !== 'fit') {
    if (view === 'pixels') {
      w = Math.min(W, Math.max(1, Math.floor(320 / zoom)));
      h = Math.min(H, Math.max(1, Math.floor(240 / zoom)));
    } else {
      const longest = Math.max(1, longestSide);
      const scale = Math.min(1, 320 / longest / zoom);
      w = Math.min(W, Math.max(1, Math.round(W * scale)));
      h = Math.min(H, Math.max(1, Math.round(H * scale)));
    }
  }
  const x = Math.max(0, Math.min(W - w, Math.round(cx * W - w / 2)));
  const y = Math.max(0, Math.min(H - h, Math.round(cy * H - h / 2)));
  return [x, y, w, h];
}

export function visualAlignmentStatus(
  deltaMs: number,
  intervalAMs: number | null | undefined,
  intervalBMs: number | null | undefined,
  scopeComplete: boolean,
): SiftVisualAlignmentStatus {
  if (!scopeComplete || !intervalAMs || !intervalBMs || intervalAMs <= 0 || intervalBMs <= 0 || !Number.isFinite(deltaMs)) {
    return 'unknown';
  }
  const tolerance = Math.max(intervalAMs, intervalBMs) / 2 + 2;
  return Math.abs(deltaMs) <= tolerance ? 'aligned' : 'approximate';
}

export function visualAlignmentLabel(status: SiftVisualAlignmentStatus, lang: HomeLang): string {
  const id = lang === 'id';
  switch (status) {
    case 'aligned':
      return id ? 'Selaras' : 'Aligned';
    case 'approximate':
      return id ? 'Perkiraan' : 'Approximate';
    default:
      return id ? 'Tidak diketahui' : 'Unknown';
  }
}

export function visualCandidateLabel(
  candidate: Pick<SiftComparisonCandidate, 'candidate_id' | 'variant' | 'aliases' | 'inspection'>,
  recommendedId: string,
  lang: HomeLang,
): string {
  const id = lang === 'id';
  const hd = hasCandidateVariant(candidate, 'tiktokio', 'mp4_hd');
  const provider = candidate.aliases[0]?.provider ?? 'tikwm';
  const v = candidate.inspection?.video;
  const parts = [`${provider} / ${candidate.variant}`];
  if (hd) parts.push(id ? 'Kandidat TikTokio HD' : 'TikTokio HD candidate');
  if (candidate.candidate_id === recommendedId) parts.push(id ? 'Rekomendasi Source' : 'Source recommendation');
  if (v && v.width > 0 && v.height > 0) parts.push(`${id ? 'aktual' : 'actual'} ${v.width}×${v.height}`);
  return parts.join(' · ');
}

export function visualHdStatusLabel(
  status: SiftVisualHdStatus,
  relation: SiftVisualSourceRelation,
  lang: HomeLang,
): string {
  const id = lang === 'id';
  const statusText: Record<SiftVisualHdStatus, string> = id
    ? {
        available: 'tersedia',
        filtered: 'tersaring oleh watermark',
        out_of_scope: 'di luar cakupan browser (TikWM saja)',
        skipped: 'dilewati',
        failed: 'gagal diperiksa',
        unavailable: 'tidak tersedia',
        ineligible: 'tidak memenuhi syarat',
      }
    : {
        available: 'available',
        filtered: 'filtered by watermark',
        out_of_scope: 'out of browser scope (TikWM only)',
        skipped: 'skipped',
        failed: 'failed inspection',
        unavailable: 'unavailable',
        ineligible: 'ineligible',
      };
  const relationText: Record<SiftVisualSourceRelation, string> = id
    ? {
        same_bytes: 'Isi file identik',
        different_bytes: 'Isi file berbeda',
        unknown: 'Belum dibandingkan',
      }
    : {
        same_bytes: 'Identical bytes',
        different_bytes: 'Different bytes',
        unknown: 'Not compared',
      };
  return `${id ? 'Kandidat TikTokio HD' : 'TikTokio HD candidate'} ${statusText[status]} · ${relationText[relation]}`;
}

export function avSyncLabel(status: SiftAvSyncStatus, lang: HomeLang): string {
  const id = lang === 'id';
  switch (status) {
    case 'aligned':
      return id ? 'Selaras' : 'Aligned';
    case 'offset_detected':
      return id ? 'Offset terdeteksi' : 'Offset detected';
    case 'large_offset':
      return id ? 'Offset besar' : 'Large offset';
    case 'no_audio':
      return id ? 'Tanpa audio' : 'No audio';
    case 'partial':
      return id ? 'Parsial' : 'Partial';
    case 'unavailable':
      return id ? 'Tidak tersedia' : 'Unavailable';
    default:
      return id ? 'Belum dicek' : 'Not run';
  }
}

export function formatTransferSummary(stats: SiftTransferStats, fmtBytes: (n: number) => string, lang: HomeLang): string {
  const id = lang === 'id';
  const parts = [id ? `Jaringan ${fmtBytes(stats.network_bytes)}` : `Network ${fmtBytes(stats.network_bytes)}`];
  if (stats.bytes_resumed > 0) parts.push(`Resume ${fmtBytes(stats.bytes_resumed)}`);
  if (stats.restart_count > 0) parts.push(id ? `${stats.restart_count} restart` : `${stats.restart_count} restart`);
  return parts.join(' · ');
}

function bestAudioPair(streams: readonly SiftAudioInspection[]): [number, number] {
  let ch = 0;
  let sr = 0;
  for (const s of streams) {
    const sc = s.channels ?? 0;
    const ss = s.sampleRateHz ?? 0;
    if (sc > ch || (sc === ch && ss > sr)) {
      ch = sc;
      sr = ss;
    }
  }
  return [ch, sr];
}

/**
 * Bandingkan dua hasil inspeksi Source Fidelity tanpa referensi (aturan Basalt 1.4.0).
 * Mengembalikan > 0 jika `a` lebih unggul dari `b`, < 0 jika lebih rendah, 0 jika seri.
 */
export function compareFidelityInspections(a: SiftFidelityInspection, b: SiftFidelityInspection): number {
  const va = a.video;
  const vb = b.video;
  const cmp = (x: number, y: number) => (x === y ? 0 : x > y ? 1 : -1);

  let d = cmp(va.scanStatus === 'complete' ? 1 : 0, vb.scanStatus === 'complete' ? 1 : 0);
  if (d !== 0) return d;

  d = cmp(a.audioStatus === 'verified' ? 1 : 0, b.audioStatus === 'verified' ? 1 : 0);
  if (d !== 0) return d;

  d = cmp(va.width * va.height, vb.width * vb.height);
  if (d !== 0) return d;

  d = cmp(Math.min(va.width, va.height), Math.min(vb.width, vb.height));
  if (d !== 0) return d;

  d = cmp(va.fps ?? 0, vb.fps ?? 0);
  if (d !== 0) return d;

  const [aCh, aSr] = bestAudioPair(a.audioStreams);
  const [bCh, bSr] = bestAudioPair(b.audioStreams);
  d = cmp(aCh, bCh);
  if (d !== 0) return d;
  d = cmp(aSr, bSr);
  if (d !== 0) return d;

  // Bandingkan bitrate hanya jika codec, resolusi, dan rasio FPS setara.
  if (
    va.codec &&
    va.codec === vb.codec &&
    va.width === vb.width &&
    va.height === vb.height &&
    va.fpsRatio &&
    va.fpsRatio === vb.fpsRatio
  ) {
    return cmp(va.bitrateBps ?? 0, vb.bitrateBps ?? 0);
  }
  return 0;
}

export function explainFidelityChoice(
  selected: SiftFidelityInspection,
  rows: readonly SiftCandidateRow[],
  lang: HomeLang = 'en',
): string {
  const id = lang === 'id';
  const evaluated = rows.filter((r) => r.status !== 'excluded');
  if (evaluated.length <= 1) {
    return id ? 'Hanya satu kandidat yang lolos pemeriksaan.' : 'Only one candidate passed inspection.';
  }
  const reasons = new Set<string>();
  const sv = selected.video;
  for (const r of evaluated) {
    if (r.status === 'selected') continue;
    if ((sv.scanStatus === 'complete') !== (r.scan === 'complete')) {
      reasons.add(id ? 'kelengkapan pemindaian' : 'scan completeness');
    } else if ((selected.audioStatus === 'verified') !== (r.audio === 'verified')) {
      reasons.add(id ? 'audio terverifikasi' : 'verified audio');
    } else if (sv.width * sv.height !== (r.width ?? 0) * (r.height ?? 0)) {
      reasons.add(id ? 'jumlah piksel' : 'resolution');
    } else if ((sv.fps ?? 0) !== (r.fps ?? 0)) {
      reasons.add(id ? 'FPS terukur' : 'measured FPS');
    } else if (sv.codec && sv.codec === r.codec && (sv.bitrateBps ?? 0) !== (r.bitrate_bps ?? 0)) {
      reasons.add(id ? 'bitrate pada profil setara' : 'bitrate at matching profile');
    } else {
      reasons.add(id ? 'urutan varian' : 'variant order');
    }
  }
  const list = Array.from(reasons).sort().join(', ');
  return id ? `Kandidat dipilih berdasarkan ${list}.` : `Selected by ${list}.`;
}

export function formatFidelitySummary(video: Pick<SiftVideoInspection, 'width' | 'height' | 'fps' | 'cadence' | 'codec'>): string {
  const parts: string[] = [];
  if (video.width > 0 && video.height > 0) parts.push(`${video.width}×${video.height}`);
  if (video.fps !== null && Number.isFinite(video.fps)) parts.push(`${Math.round(video.fps * 100) / 100} fps`);
  if (video.cadence && video.cadence !== 'unknown') parts.push(video.cadence.toUpperCase());
  if (video.codec) parts.push(video.codec.toUpperCase());
  return parts.join(' · ');
}

/** Peringkat kebijakan HD Basalt 2.0 (selaras `hd.tier` di `tkdl/hd.py`). */
export function hdTier(isHd: boolean, status: SiftAudioEvidenceStatus, preferred: boolean): number {
  if (status === 'complete') return isHd ? (preferred ? 6 : 5) : 3;
  if (status === 'offset_warning') return isHd ? 4 : 2;
  if (status === 'limited') return 1;
  if (status === 'missing') return 0;
  return -1;
}

/** Cakupan kandidat TikTokio HD untuk permintaan saat ini (selaras `hd.scope`). */
export function hdScope(opts: { quality: SiftQuality; provider?: 'auto' | 'tikwm' | 'tiktokio'; tiktokioEnabled?: boolean }): SiftHdScope {
  if (opts.quality === 'wm') return 'filtered';
  const provider = opts.provider ?? 'tikwm';
  if (provider === 'tikwm') return 'out_of_scope';
  if (provider === 'auto' && !opts.tiktokioEnabled) return 'disabled';
  return 'pending';
}

/** Konversi `SiftAudioInspection[]` menjadi bukti `SiftAudioStreamEvidence[]`. */
export function toAudioStreamEvidence(streams: readonly SiftAudioInspection[]): SiftAudioStreamEvidence[] {
  return streams.map((s, idx) => ({
    stream_index: s.streamIndex ?? idx + 1,
    codec: s.codec,
    sample_rate_hz: s.sampleRateHz,
    channels: s.channels,
    channel_layout: s.channelLayout ?? channelLayoutFor(s.channels),
    language: s.language ?? null,
    default: s.default ?? idx === 0,
    duration_s: s.durationS,
    sample_count: s.sampleCount ?? null,
    decoded_frames: s.decodedFrames ?? 0,
    bitrate_bps: s.bitrateBps ?? null,
    start_s: s.startS ?? (s.durationS !== null ? 0 : null),
    end_s: s.endS ?? s.durationS,
  }));
}

/** Pilih trek audio eksplisit (`stream_index`), atau default terendah, atau trek pertama. */
export function selectAudioStream<T extends { stream_index: number; default?: boolean }>(
  streams: readonly T[],
  index?: number | null,
): T {
  if (index !== undefined && index !== null) {
    const found = streams.find((s) => Number.isInteger(index) && s.stream_index === index);
    if (!found) throw new SiftFailure('E_TRACK', 'Selected audio track is not available.');
    return found;
  }
  if (streams.length === 0) throw new SiftFailure('E_NO_AUDIO', 'MP4 has no audio track.');
  const defaults = streams.filter((s) => s.default);
  if (defaults.length > 0) {
    return defaults.reduce((best, cur) => (cur.stream_index < best.stream_index ? cur : best));
  }
  return streams[0];
}

/** Evaluasi kelengkapan & keselarasan trek audio tertanam (selaras `audio.evidence`). */
export function evaluateAudioEvidence(inspection: SiftFidelityInspection): SiftAudioFidelity {
  const streams = toAudioStreamEvidence(inspection.audioStreams);
  const sync = inspection.avSync;
  let status: SiftAudioEvidenceStatus = 'complete';
  if (streams.length === 0) {
    status = 'missing';
  } else if (!inspection.scanCompleted) {
    status = 'limited';
  } else if (streams.some((a) => !a.codec || !a.channels || !a.sample_rate_hz || a.duration_s === null)) {
    status = 'limited';
  } else if (streams.some((a) => a.decoded_frames !== undefined && a.decoded_frames === 0)) {
    status = 'invalid';
  } else if (
    streams.some(
      (a) =>
        a.duration_s !== null &&
        a.sample_count &&
        a.sample_rate_hz &&
        a.duration_s - a.sample_count / a.sample_rate_hz > Math.max(0.1, 0.02 * a.duration_s),
    )
  ) {
    status = 'truncated';
  } else if (!sync || sync.partial || !['aligned', 'offset_detected', 'large_offset'].includes(sync.status)) {
    status = 'limited';
  } else if (sync.status !== 'aligned') {
    status = 'offset_warning';
  }
  return {
    source: 'embedded',
    operation: 'preserved_in_mp4',
    status,
    streams,
    input_stream_index: streams.length > 0 ? selectAudioStream(streams).stream_index : null,
    multiple_defaults: streams.filter((s) => s.default).length > 1,
  };
}

/** Nama berkas hasil ekstraksi audio sesuai pola upstream (`{stem}-audio-{streamIndex}.{ext}`). */
export function audioOutputFilename(baseFilename: string, ext: SiftAudioExt, streamIndex?: number | null): string {
  const stem = baseFilename.replace(/\.[^.]+$/, '');
  const suffix = streamIndex !== undefined && streamIndex !== null ? `-audio-${streamIndex}` : '';
  return `${stem}${suffix}.${ext}`;
}

/** Resolusi tampilan video sesudah mempertimbangkan rotasi 90°/270°. */
export function displayDimensions(video: Pick<SiftVideoInspection, 'width' | 'height' | 'rotation'>): { width: number; height: number } {
  const rot = ((video.rotation % 360) + 360) % 360;
  if (rot === 90 || rot === 270) return { width: video.height, height: video.width };
  return { width: video.width, height: video.height };
}

export function hdStatusLabel(status: SiftHdSelectionStatus, lang: HomeLang): string {
  const id = lang === 'id';
  switch (status) {
    case 'preferred_verified':
      return id ? 'TikTokio HD terverifikasi' : 'TikTokio HD verified';
    case 'alternate_verified':
      return id ? 'Sumber alternatif' : 'Alternate source';
    case 'below_hd':
      return id ? 'Di bawah HD' : 'Below HD';
    case 'no_audio':
      return id ? 'Tanpa audio' : 'No audio';
    case 'partial':
      return id ? 'Verifikasi parsial' : 'Partial check';
    default:
      return id ? 'Menunggu verifikasi' : 'Pending';
  }
}

export function hdFallbackReasonLabel(reason: string, lang: HomeLang): string {
  const id = lang === 'id';
  const map: Record<string, string> = id
    ? {
        out_of_scope: 'Browser hanya memakai TikWM',
        filtered: 'Tersaring watermark',
        disabled: 'TikTokio nonaktif',
        audio_missing: 'TikTokio HD tanpa audio',
        below_hd: 'Resolusi di bawah 720p',
        audio_offset_warning: 'Waktu audio bergeser',
        provider_failed: 'Provider tidak tersedia',
        unavailable: 'Varian HD tidak tersedia',
        scan_limited: 'Pemindaian terbatas',
      }
    : {
        out_of_scope: 'Browser queries TikWM only',
        filtered: 'Filtered by watermark',
        disabled: 'TikTokio disabled',
        audio_missing: 'TikTokio HD missing audio',
        below_hd: 'Resolution below 720p',
        audio_offset_warning: 'Audio timing offset',
        provider_failed: 'Provider unavailable',
        unavailable: 'HD variant unavailable',
        scan_limited: 'Scan limited',
      };
  return map[reason] ?? reason;
}

export function audioStatusLabel(status: SiftAudioEvidenceStatus, lang: HomeLang): string {
  const id = lang === 'id';
  switch (status) {
    case 'packet_identical':
      return id ? 'Paket identik' : 'Packets identical';
    case 'decoded_identical':
      return id ? 'PCM identik' : 'Decoded identical';
    case 'complete':
      return id ? 'Lengkap' : 'Complete';
    case 'offset_warning':
      return id ? 'Pergeseran waktu' : 'Offset warning';
    case 'limited':
      return id ? 'Terbatas' : 'Limited';
    case 'missing':
      return id ? 'Tanpa audio' : 'Missing';
    case 'truncated':
      return id ? 'Terpotong' : 'Truncated';
    case 'invalid':
      return id ? 'Tidak valid' : 'Invalid';
    case 'transcoded':
      return id ? 'Terkonversi' : 'Transcoded';
    default:
      return id ? 'Menunggu' : 'Pending';
  }
}

export function audioSourceLabel(source: 'embedded' | 'provider', lang: HomeLang): string {
  const id = lang === 'id';
  return source === 'provider' ? (id ? 'Soundtrack provider' : 'Provider soundtrack') : id ? 'Audio video' : 'Embedded audio';
}

function makeBox(type: string, body: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(8 + body.byteLength);
  const view = new DataView(out.buffer);
  view.setUint32(0, out.byteLength, false);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(body, 8);
  return out;
}

function parseStsc(view: DataView, box: Mp4Box): { firstChunk: number; samplesPerChunk: number }[] {
  const body = box.start + box.headerSize;
  if (body + 8 > box.end) return [];
  const count = view.getUint32(body + 4, false);
  const entries: { firstChunk: number; samplesPerChunk: number }[] = [];
  let pos = body + 8;
  for (let i = 0; i < count && pos + 12 <= box.end; i++) {
    entries.push({
      firstChunk: view.getUint32(pos, false),
      samplesPerChunk: view.getUint32(pos + 4, false),
    });
    pos += 12;
  }
  return entries;
}

function parseChunkOffsets(view: DataView, box: Mp4Box): { offsets: number[]; is64: boolean; tableStart: number } {
  const body = box.start + box.headerSize;
  const is64 = box.type === 'co64';
  if (body + 8 > box.end) return { offsets: [], is64, tableStart: body + 8 };
  const count = view.getUint32(body + 4, false);
  const stride = is64 ? 8 : 4;
  const offsets: number[] = [];
  let pos = body + 8;
  for (let i = 0; i < count && pos + stride <= box.end; i++) {
    offsets.push(is64 ? readUint64(view, pos) : view.getUint32(pos, false));
    pos += stride;
  }
  return { offsets, is64, tableStart: body + 8 };
}

function writeUint64(view: DataView, offset: number, value: number) {
  const hi = Math.floor(value / 0x1_0000_0000);
  const lo = value >>> 0;
  view.setUint32(offset, hi, false);
  view.setUint32(offset + 4, lo, false);
}

function concatUint8Arrays(parts: readonly Uint8Array[]): Uint8Array<ArrayBuffer> {
  let total = 0;
  for (const p of parts) total += p.byteLength;
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.byteLength;
  }
  return out;
}

async function computePacketDigest(packets: readonly Uint8Array[]): Promise<string> {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [enc.encode('sift-audio-packets-v1\n')];
  for (const pkt of packets) {
    const h = await sha256Hex(pkt);
    chunks.push(enc.encode(`${pkt.byteLength}:${h}\n`));
  }
  return sha256Hex(concatUint8Arrays(chunks));
}

export interface ExtractedAudioTrack {
  bytes: Uint8Array<ArrayBuffer>;
  ext: SiftAudioExt;
  mime: string;
  streamIndex: number;
  codec: string;
  sampleRateHz: number | null;
  channels: number | null;
  channelLayout: string | null;
  durationS: number | null;
  bitrateBps: number | null;
  packetCount: number;
  packetSha256: string;
  sampleCount: number | null;
  multipleDefaults: boolean;
}

/**
 * Ekstraksi lossless (stream copy) trek audio dari MP4 non-fragmented ke kontainer `.m4a` (`ipod`/`M4A `)
 * tanpa encoding ulang, lengkap dengan bukti SHA-256 per paket (`sift-audio-packets-v1`).
 */
export async function extractMp4AudioTrack(mp4Bytes: Uint8Array, requestedStreamIndex?: number | null): Promise<ExtractedAudioTrack> {
  if (mp4Bytes.length < 16 || !looksLikeMedia(mp4Bytes, false)) {
    throw new SiftFailure('E_AUDIO_UNAVAILABLE', 'Source file is not a valid MP4.');
  }
  const view = new DataView(mp4Bytes.buffer, mp4Bytes.byteOffset, mp4Bytes.byteLength);
  const topBoxes = readChildBoxes(mp4Bytes, view, 0, mp4Bytes.byteLength);
  if (topBoxes.some((b) => b.type === 'moof')) {
    throw new SiftFailure('E_AUDIO_UNVERIFIED', 'Fragmented MP4 is not supported for browser stream copy.');
  }
  const moov = topBoxes.find((b) => b.type === 'moov');
  if (!moov) throw new SiftFailure('E_AUDIO_UNAVAILABLE', 'MP4 moov box not found.');
  const moovChildren = readChildBoxes(mp4Bytes, view, moov.start + moov.headerSize, moov.end);
  const mvhd = moovChildren.find((b) => b.type === 'mvhd');
  if (!mvhd) throw new SiftFailure('E_AUDIO_UNVERIFIED', 'MP4 mvhd box not found.');

  interface AudioTrakEntry {
    stream_index: number;
    default: boolean;
    trakBox: Mp4Box;
    codec: string;
    sampleRateHz: number | null;
    channels: number | null;
    durationS: number | null;
    stsc: Mp4Box;
    stsz: Mp4Box;
    chunkBox: Mp4Box;
  }

  const audioTraks: AudioTrakEntry[] = [];
  let streamIdx = -1;
  for (const trak of moovChildren) {
    if (trak.type !== 'trak') continue;
    streamIdx += 1;
    const trakChildren = readChildBoxes(mp4Bytes, view, trak.start + trak.headerSize, trak.end);
    const tkhd = trakChildren.find((b) => b.type === 'tkhd');
    const mdia = trakChildren.find((b) => b.type === 'mdia');
    if (!mdia) continue;
    const mdiaChildren = readChildBoxes(mp4Bytes, view, mdia.start + mdia.headerSize, mdia.end);
    const hdlr = mdiaChildren.find((b) => b.type === 'hdlr');
    if (!hdlr || hdlr.start + hdlr.headerSize + 12 > hdlr.end) continue;
    if (readFourCC(mp4Bytes, hdlr.start + hdlr.headerSize + 8) !== 'soun') continue;
    const mdhd = mdiaChildren.find((b) => b.type === 'mdhd');
    const { durationS: mdhdDuration, timescale } = mdhd ? parseMdhd(view, mdhd) : { durationS: null, timescale: 0 };
    const minf = mdiaChildren.find((b) => b.type === 'minf');
    const minfChildren = minf ? readChildBoxes(mp4Bytes, view, minf.start + minf.headerSize, minf.end) : [];
    const stbl = minfChildren.find((b) => b.type === 'stbl');
    const stblChildren = stbl ? readChildBoxes(mp4Bytes, view, stbl.start + stbl.headerSize, stbl.end) : [];
    const stsd = stblChildren.find((b) => b.type === 'stsd');
    const stsc = stblChildren.find((b) => b.type === 'stsc');
    const stsz = stblChildren.find((b) => b.type === 'stsz');
    const chunkBox = stblChildren.find((b) => b.type === 'stco' || b.type === 'co64');
    const stts = stblChildren.find((b) => b.type === 'stts');
    if (!stsd || !stsc || !stsz || !chunkBox) continue;

    let codec = '';
    let channels: number | null = null;
    let sampleRateHz: number | null = null;
    if (stsd.start + stsd.headerSize + 36 <= stsd.end) {
      const entryStart = stsd.start + stsd.headerSize + 8;
      codec = normalizeCodec(readFourCC(mp4Bytes, entryStart + 4));
      const ch = view.getUint16(entryStart + 24, false);
      const sr = Math.round(view.getUint32(entryStart + 32, false) / 65536);
      channels = ch > 0 ? ch : null;
      sampleRateHz = sr > 0 ? sr : null;
    }
    const timing = stts ? parseStts(view, stts, timescale) : null;
    const tk = tkhd ? parseTkhd(view, tkhd) : { enabled: true };
    audioTraks.push({
      stream_index: streamIdx,
      default: tk.enabled,
      trakBox: trak,
      codec,
      sampleRateHz,
      channels,
      durationS: timing?.durationS ?? mdhdDuration,
      stsc,
      stsz,
      chunkBox,
    });
  }

  if (audioTraks.length === 0) throw new SiftFailure('E_NO_AUDIO', 'MP4 has no audio track.');
  const chosen = selectAudioStream(audioTraks, requestedStreamIndex);
  const container = AUDIO_CONTAINERS[chosen.codec];
  if (!container || container.ext !== 'm4a') {
    throw new SiftFailure('E_AUDIO_FORMAT', `Codec ${chosen.codec || 'unknown'} is not supported for browser stream copy.`);
  }

  const sampleSizes = parseStszSampleSizes(view, chosen.stsz);
  const stscEntries = parseStsc(view, chosen.stsc);
  const { offsets, is64, tableStart } = parseChunkOffsets(view, chosen.chunkBox);
  if (!sampleSizes || sampleSizes.length === 0 || stscEntries.length === 0 || offsets.length === 0) {
    throw new SiftFailure('E_AUDIO_UNVERIFIED', 'Incomplete audio sample tables in MP4.');
  }

  // Kumpulkan byte tiap chunk dan paket audio secara exact (tanpa re-encode).
  const chunkSlices: Uint8Array[] = [];
  const packets: Uint8Array[] = [];
  let sampleCursor = 0;
  let totalAudioBytes = 0;
  let stscIdx = 0;

  for (let chunkNum = 1; chunkNum <= offsets.length; chunkNum++) {
    while (stscIdx + 1 < stscEntries.length && stscEntries[stscIdx + 1].firstChunk <= chunkNum) {
      stscIdx += 1;
    }
    const count = stscEntries[stscIdx].samplesPerChunk;
    const startOffset = offsets[chunkNum - 1];
    let chunkSize = 0;
    const chunkPacketSizes: number[] = [];
    for (let s = 0; s < count && sampleCursor < sampleSizes.length; s++) {
      const sz = sampleSizes[sampleCursor++];
      chunkSize += sz;
      chunkPacketSizes.push(sz);
    }
    if (chunkSize === 0 && sampleCursor >= sampleSizes.length) break;
    if (startOffset + chunkSize > mp4Bytes.byteLength) {
      throw new SiftFailure('E_AUDIO_UNVERIFIED', 'Audio chunk extends beyond MP4 boundary.');
    }
    const chunkData = mp4Bytes.subarray(startOffset, startOffset + chunkSize);
    chunkSlices.push(chunkData);
    let inner = 0;
    for (const sz of chunkPacketSizes) {
      packets.push(chunkData.subarray(inner, inner + sz));
      inner += sz;
    }
    totalAudioBytes += chunkSize;
  }

  if (sampleCursor !== sampleSizes.length || packets.length === 0) {
    throw new SiftFailure('E_AUDIO_UNVERIFIED', 'Audio sample table mismatch.');
  }

  // Rakit kontainer M4A: `ftyp` (M4A ) + `moov` (mvhd + cloned trak) + `mdat` (header + chunk data).
  const ftypBody = new Uint8Array(20);
  const ftypText = 'M4A \x00\x00\x00\x00M4A mp42isom';
  for (let i = 0; i < ftypText.length; i++) ftypBody[i] = ftypText.charCodeAt(i);
  const ftyp = makeBox('ftyp', ftypBody);

  const mvhdCopy = mp4Bytes.slice(mvhd.start, mvhd.end);
  const trakCopy = mp4Bytes.slice(chosen.trakBox.start, chosen.trakBox.end);
  const moovDraft = makeBox('moov', concatUint8Arrays([mvhdCopy, trakCopy]));

  const mdatDataStart = ftyp.byteLength + moovDraft.byteLength + 8;
  const relTableStart = tableStart - chosen.trakBox.start;
  const trakView = new DataView(trakCopy.buffer, trakCopy.byteOffset, trakCopy.byteLength);
  let running = 0;
  for (let i = 0; i < chunkSlices.length; i++) {
    const newOff = mdatDataStart + running;
    if (is64) writeUint64(trakView, relTableStart + i * 8, newOff);
    else trakView.setUint32(relTableStart + i * 4, newOff, false);
    running += chunkSlices[i].byteLength;
  }

  // Perbarui `moov` setelah `trakCopy` memiliki offset chunk baru.
  const moovFinal = makeBox('moov', concatUint8Arrays([mvhdCopy, trakCopy]));
  const mdat = makeBox('mdat', concatUint8Arrays(chunkSlices));
  const outBytes = concatUint8Arrays([ftyp, moovFinal, mdat]);
  const packetSha256 = await computePacketDigest(packets);

  const roundedDur = chosen.durationS !== null ? Math.round(chosen.durationS * 1000) / 1000 : null;
  const bitrateBps =
    chosen.durationS !== null && chosen.durationS > 0 ? Math.round((totalAudioBytes * 8) / chosen.durationS) : null;
  const sampleCount =
    chosen.sampleRateHz !== null && chosen.durationS !== null && chosen.durationS > 0
      ? Math.round(chosen.sampleRateHz * chosen.durationS)
      : null;

  return {
    bytes: outBytes,
    ext: container.ext,
    mime: container.mime,
    streamIndex: chosen.stream_index,
    codec: chosen.codec,
    sampleRateHz: chosen.sampleRateHz,
    channels: chosen.channels,
    channelLayout: channelLayoutFor(chosen.channels),
    durationS: roundedDur,
    bitrateBps,
    packetCount: packets.length,
    packetSha256,
    sampleCount,
    multipleDefaults: audioTraks.filter((t) => t.default).length > 1,
  };
}

/** Cocokkan entri riwayat dengan permintaan saat ini (format, kualitas, audio, penamaan, indeks foto, dan source_verified). */
export function matchesHistoryEntry(
  entry: SiftHistoryEntry,
  mediaId: string,
  opts: SiftOptions,
  mediaType?: SiftMediaType,
  selectedPhotos?: readonly number[],
): boolean {
  if (entry.media_id !== mediaId) return false;
  if (mediaType && entry.media_type !== mediaType) return false;
  const wantedFormat = opts.format === 'auto' ? (entry.media_type === 'photo' ? 'photo' : 'mp4') : opts.format;
  if (entry.format !== wantedFormat) return false;
  if (entry.naming !== opts.naming) return false;
  if (wantedFormat === 'mp4') {
    if (entry.quality !== opts.quality) return false;
    if (opts.quality === 'hd' && Boolean(entry.hd_strict) !== Boolean(opts.hdStrict)) return false;
    if (opts.quality === 'source' && entry.integrity_status !== 'source_verified') return false;
  }
  if (wantedFormat === 'audio' || wantedFormat === 'mp3') {
    const reqSource = opts.audioSource ?? 'auto';
    const effSource =
      wantedFormat === 'audio'
        ? reqSource === 'provider'
          ? 'provider'
          : 'video'
        : reqSource === 'video'
          ? 'video'
          : 'provider';
    const entrySource = entry.audio_source ?? entry.audio_fidelity?.source ?? (wantedFormat === 'mp3' ? 'provider' : 'video');
    const normalizedEntrySource = entrySource === 'embedded' ? 'video' : entrySource;
    if (normalizedEntrySource !== effSource) return false;
    if (effSource === 'video') {
      if (entry.quality !== opts.quality) return false;
      if ((entry.audio_track ?? null) !== (opts.audioTrack ?? null)) return false;
    }
  }
  if (wantedFormat === 'photo') {
    if (entry.with_audio !== opts.withAudio) return false;
    if (selectedPhotos && selectedPhotos.length > 0) {
      const entrySelection =
        entry.selected_photos && entry.selected_photos.length > 0
          ? entry.selected_photos
          : entry.photo_count > 0
            ? Array.from({ length: entry.photo_count }, (_, i) => i + 1)
            : undefined;
      if (!sameSelection(entrySelection, selectedPhotos)) return false;
    }
  }
  return true;
}

// Pyodide maps undefined to Python None. JS null becomes JsNull, an invalid index.
export function browserPlanOptions(opts: SiftOptions): [boolean, string, number | undefined, boolean] {
  const audio = opts.format === 'audio' || opts.format === 'mp3';
  const source = audio ? opts.audioSource ?? 'auto' : 'auto';
  const track = audio && source !== 'provider' ? opts.audioTrack ?? undefined : undefined;
  return [opts.format === 'photo' && opts.withAudio, source, track, Boolean(opts.hdStrict)];
}

export function previewOptionsKey(input: string, opts: SiftOptions): string {
  return JSON.stringify([
    input.trim(),
    opts.format,
    opts.quality,
    opts.naming,
    opts.withAudio,
    opts.audioSource ?? 'auto',
    opts.audioTrack ?? null,
    Boolean(opts.hdStrict),
  ]);
}

export function filterHistory(entries: readonly SiftHistoryEntry[], search: string, format: SiftFormatFilter): SiftHistoryEntry[] {
  const q = search.trim().toLowerCase();
  return entries.filter((entry) => {
    if (format !== 'all' && entry.format !== format) return false;
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.author.toLowerCase().includes(q) ||
      entry.filename.toLowerCase().includes(q) ||
      entry.media_id.toLowerCase().includes(q)
    );
  });
}

export const formatShortHash = (hash: string): string => (hash.length > 12 ? hash.slice(0, 12) : hash);

export function formatHistoryDate(iso: string, lang: HomeLang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

const VALID_QUALITY_STATUS: ReadonlySet<string> = new Set<SiftQualityStatus>(['standard', 'pending', 'verified', 'partial']);
const VALID_INTEGRITY_STATUS: ReadonlySet<string> = new Set<SiftIntegrityStatus>(['pending', 'source_verified', 'failed']);
const VALID_ORIGINAL_STATUS: ReadonlySet<string> = new Set<SiftOriginalStatus>([
  'not_checked',
  'original_matched',
  'original_mismatch',
]);
const VALID_SCAN_STATUS: ReadonlySet<string> = new Set<SiftScanStatus>(['pending', 'complete', 'partial']);
const VALID_WARNINGS: ReadonlySet<string> = new Set<SiftWarning>([
  'FIDELITY_PARTIAL',
  'DURATION_MISMATCH',
  'RESOLUTION_FPS_TRADEOFF',
  'SOURCE_REUSED',
  'ORIGINAL_MISMATCH',
  'TIMELINE_GAP',
  'AV_OFFSET_DETECTED',
  'FRAME_AUDIT_LIMITED',
  'POTENTIAL_FREEZE',
  'MULTIPLE_TIKTOKIO_HD',
  'VISUAL_ALIGNMENT_LIMITED',
  'HD_PROVIDER_DISABLED',
  'HD_LABEL_MISMATCH',
  'HD_ALTERNATE_SOURCE',
  'HD_BELOW_TARGET',
  'HD_SCAN_LIMITED',
  'HD_REUSED_SNAPSHOT',
  'AUDIO_MULTIPLE_DEFAULTS',
  'AUDIO_SCAN_LIMITED',
  'AUDIO_PROVIDER_SEPARATE',
  'AUDIO_TRANSCODED',
  'AUDIO_PARAMETERS_CHANGED',
  'AUDIO_REUSED_SNAPSHOT',
]);
const VALID_VISUAL_HD_STATUS: ReadonlySet<string> = new Set<SiftVisualHdStatus>([
  'available',
  'filtered',
  'out_of_scope',
  'skipped',
  'failed',
  'unavailable',
  'ineligible',
]);
const VALID_VISUAL_RELATION: ReadonlySet<string> = new Set<SiftVisualSourceRelation>([
  'same_bytes',
  'different_bytes',
  'unknown',
]);
const VALID_HD_STATUS: ReadonlySet<string> = new Set<SiftHdSelectionStatus>([
  'pending',
  'preferred_verified',
  'alternate_verified',
  'below_hd',
  'no_audio',
  'partial',
]);
const VALID_HD_SCOPE: ReadonlySet<string> = new Set<SiftHdScope>([
  'pending',
  'filtered',
  'out_of_scope',
  'disabled',
  'available',
  'unavailable',
  'provider_failed',
]);
const VALID_AUDIO_STATUS: ReadonlySet<string> = new Set<SiftAudioEvidenceStatus>([
  'pending',
  'complete',
  'offset_warning',
  'limited',
  'missing',
  'truncated',
  'invalid',
  'packet_identical',
  'decoded_identical',
  'transcoded',
]);

export function parseHistory(raw: string | null): SiftHistoryEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const out: SiftHistoryEntry[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const e = item as Partial<SiftHistoryEntry>;
      if (
        typeof e.id !== 'number' ||
        typeof e.media_id !== 'string' ||
        typeof e.canonical_url !== 'string' ||
        typeof e.filename !== 'string' ||
        typeof e.sha256 !== 'string' ||
        (e.format !== 'mp4' && e.format !== 'audio' && e.format !== 'mp3' && e.format !== 'photo')
      ) {
        continue;
      }
      const selected = Array.isArray(e.selected_photos)
        ? e.selected_photos.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1)
        : undefined;
      const quality: SiftQuality =
        e.quality === 'hd' || e.quality === 'wm' || e.quality === 'source' ? e.quality : 'nowm';
      const integrityStatus =
        typeof e.integrity_status === 'string' && VALID_INTEGRITY_STATUS.has(e.integrity_status)
          ? (e.integrity_status as SiftIntegrityStatus)
          : undefined;
      // Entri quality='source' wajib mempertahankan status source_verified / failed / pending secara eksplisit.
      const normalizedIntegrity =
        quality === 'source' ? (integrityStatus ?? 'pending') : integrityStatus;
      const qualityRequested =
        e.quality_requested === 'nowm' ||
        e.quality_requested === 'hd' ||
        e.quality_requested === 'wm' ||
        e.quality_requested === 'source'
          ? e.quality_requested
          : undefined;
      const qualityStatus =
        typeof e.quality_status === 'string' && VALID_QUALITY_STATUS.has(e.quality_status)
          ? (e.quality_status as SiftQualityStatus)
          : undefined;
      const scanStatus =
        typeof e.fidelity_scan_status === 'string' && VALID_SCAN_STATUS.has(e.fidelity_scan_status)
          ? (e.fidelity_scan_status as SiftScanStatus)
          : undefined;
      const originalStatus =
        typeof e.original_status === 'string' && VALID_ORIGINAL_STATUS.has(e.original_status)
          ? (e.original_status as SiftOriginalStatus)
          : undefined;
      const selectionMode: SiftSelectionMode | undefined =
        e.selection_mode === 'manual' || e.selection_mode === 'auto' ? e.selection_mode : undefined;
      const selectedCandidateId = typeof e.selected_candidate_id === 'string' ? e.selected_candidate_id : undefined;
      const recommendedCandidateId = typeof e.recommended_candidate_id === 'string' ? e.recommended_candidate_id : undefined;
      const vc = e.visual_comparison;
      const visualComparison: SiftVisualComparisonSummary | undefined =
        vc &&
        typeof vc === 'object' &&
        vc.version === 1 &&
        typeof vc.recommended_candidate_id === 'string' &&
        typeof vc.selected_candidate_id === 'string' &&
        typeof vc.selected_has_tiktokio_hd_alias === 'boolean' &&
        VALID_VISUAL_HD_STATUS.has(vc.tiktokio_hd_status) &&
        VALID_VISUAL_RELATION.has(vc.source_relation)
          ? {
              version: 1,
              recommended_candidate_id: vc.recommended_candidate_id,
              selected_candidate_id: vc.selected_candidate_id,
              selected_has_tiktokio_hd_alias: vc.selected_has_tiktokio_hd_alias,
              tiktokio_hd_status: vc.tiktokio_hd_status,
              source_relation: vc.source_relation,
              site_reference_status: 'not_checked',
            }
          : undefined;
      const aliases = Array.isArray(e.aliases)
        ? e.aliases.filter(
            (a): a is SiftCandidateAlias =>
              !!a &&
              typeof a === 'object' &&
              ((a as SiftCandidateAlias).provider === 'tikwm' || (a as SiftCandidateAlias).provider === 'tiktokio') &&
              ((a as SiftCandidateAlias).variant === 'mp4_hd' ||
                (a as SiftCandidateAlias).variant === 'mp4_nowm' ||
                (a as SiftCandidateAlias).variant === 'mp4_wm'),
          )
        : undefined;
      const avSync =
        e.av_sync && typeof e.av_sync === 'object' && typeof e.av_sync.status === 'string' ? e.av_sync : undefined;
      const frameIntegrity =
        e.frame_integrity && typeof e.frame_integrity === 'object' && typeof e.frame_integrity.status === 'string'
          ? e.frame_integrity
          : undefined;
      const timeline =
        e.timeline && typeof e.timeline === 'object' && typeof e.timeline.gap_count === 'number' ? e.timeline : undefined;
      const transfer =
        e.transfer && typeof e.transfer === 'object' && typeof e.transfer.network_bytes === 'number' ? e.transfer : undefined;
      const warnings = Array.isArray(e.warnings)
        ? e.warnings.filter((w): w is SiftWarning => typeof w === 'string' && VALID_WARNINGS.has(w))
        : undefined;
      const fidelity =
        e.fidelity && typeof e.fidelity === 'object' && typeof e.fidelity.source_sha256 === 'string' && e.fidelity.video
          ? e.fidelity
          : undefined;
      out.push({
        id: e.id,
        media_id: e.media_id,
        canonical_url: e.canonical_url,
        title: typeof e.title === 'string' ? e.title : '',
        author: typeof e.author === 'string' ? e.author : '',
        media_type: e.media_type === 'photo' ? 'photo' : 'video',
        format: e.format,
        ...(typeof e.extension === 'string' ? { extension: e.extension } : {}),
        ...(typeof e.source_history_id === 'number' && Number.isInteger(e.source_history_id) && e.source_history_id > 0
          ? { source_history_id: e.source_history_id }
          : {}),
        ...(e.audio_source === 'auto' || e.audio_source === 'video' || e.audio_source === 'provider'
          ? { audio_source: e.audio_source }
          : {}),
        ...(typeof e.audio_track === 'number' && Number.isInteger(e.audio_track) && e.audio_track >= 0
          ? { audio_track: e.audio_track }
          : {}),
        ...(typeof e.hd_strict === 'boolean' ? { hd_strict: e.hd_strict } : {}),
        variant:
          e.variant ?? (e.format === 'photo' ? 'photo_album' : e.format === 'mp3' || e.format === 'audio' ? 'audio' : 'mp4_nowm'),
        filename: e.filename,
        bytes: typeof e.bytes === 'number' && Number.isFinite(e.bytes) ? e.bytes : 0,
        sha256: e.sha256,
        content_sha256: typeof e.content_sha256 === 'string' ? e.content_sha256 : e.sha256,
        photo_count: typeof e.photo_count === 'number' ? e.photo_count : 0,
        ...(typeof e.photo_total === 'number' && Number.isInteger(e.photo_total) ? { photo_total: e.photo_total } : {}),
        ...(selected && selected.length > 0 ? { selected_photos: selected } : {}),
        with_audio: Boolean(e.with_audio),
        quality,
        ...(qualityRequested ? { quality_requested: qualityRequested } : {}),
        ...(qualityStatus ? { quality_status: qualityStatus } : {}),
        ...(normalizedIntegrity ? { integrity_status: normalizedIntegrity } : {}),
        ...(scanStatus ? { fidelity_scan_status: scanStatus } : {}),
        ...(originalStatus ? { original_status: originalStatus } : {}),
        ...(selectionMode ? { selection_mode: selectionMode } : {}),
        ...(selectedCandidateId ? { selected_candidate_id: selectedCandidateId } : {}),
        ...(recommendedCandidateId ? { recommended_candidate_id: recommendedCandidateId } : {}),
        ...(visualComparison ? { visual_comparison: visualComparison } : {}),
        ...(e.hd_selection &&
        typeof e.hd_selection === 'object' &&
        e.hd_selection.policy_version === 2 &&
        VALID_HD_STATUS.has(e.hd_selection.status) &&
        VALID_HD_SCOPE.has(e.hd_selection.tiktokio_hd)
          ? { hd_selection: { ...e.hd_selection, site_reference_status: 'not_checked' as const } }
          : {}),
        ...(e.audio_fidelity &&
        typeof e.audio_fidelity === 'object' &&
        (e.audio_fidelity.source === 'embedded' || e.audio_fidelity.source === 'provider') &&
        VALID_AUDIO_STATUS.has(e.audio_fidelity.status)
          ? { audio_fidelity: e.audio_fidelity }
          : {}),
        ...(aliases && aliases.length > 0 ? { aliases } : {}),
        ...(avSync ? { av_sync: avSync } : {}),
        ...(frameIntegrity ? { frame_integrity: frameIntegrity } : {}),
        ...(timeline ? { timeline } : {}),
        ...(transfer ? { transfer } : {}),
        ...(warnings && warnings.length > 0 ? { warnings } : {}),
        ...(fidelity ? { fidelity } : {}),
        naming: e.naming === 'title' ? 'title' : 'id',
        duration_s: typeof e.duration_s === 'number' ? e.duration_s : null,
        cover_url: typeof e.cover_url === 'string' ? e.cover_url : null,
        created_at: typeof e.created_at === 'string' ? e.created_at : new Date(0).toISOString(),
        files: Array.isArray(e.files)
          ? e.files.filter(
              (f): f is SiftHistoryMember =>
                !!f &&
                typeof f === 'object' &&
                typeof (f as SiftHistoryMember).name === 'string' &&
                typeof (f as SiftHistoryMember).bytes === 'number' &&
                typeof (f as SiftHistoryMember).sha256 === 'string' &&
                ((f as SiftHistoryMember).role === 'video' ||
                  (f as SiftHistoryMember).role === 'audio' ||
                  (f as SiftHistoryMember).role === 'photo' ||
                  (f as SiftHistoryMember).role === 'archive'),
            )
          : [],
      });
      if (out.length >= MAX_HISTORY) break;
    }
    return out;
  } catch {
    return [];
  }
}

export function readHistory(): SiftHistoryEntry[] {
  try {
    return parseHistory(localStorage.getItem(HISTORY_KEY));
  } catch {
    return [];
  }
}

export function writeHistory(entries: readonly SiftHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY)));
  } catch {
    /* mode privat / kuota penuh: riwayat sesi tetap berjalan di memori */
  }
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds) || seconds < 0) return '';
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function variantLabel(variant: SiftPlan['variant'], lang: HomeLang, photoCount?: number): string {
  const id = lang === 'id';
  switch (variant) {
    case 'audio':
      return id ? 'Audio asli' : 'Original audio';
    case 'photo_album': {
      const n = photoCount ?? 0;
      if (n <= 1) return id ? '1 foto' : '1 photo';
      return id ? `${n} foto` : `${n} photos`;
    }
    case 'mp4_hd':
      return 'HD';
    case 'mp4_wm':
      return id ? 'Dengan watermark' : 'With watermark';
    default:
      return id ? 'Tanpa watermark' : 'No watermark';
  }
}

const MESSAGES: Record<HomeLang, Record<SiftErrorCode, string>> = {
  en: {
    E_INPUT: 'Paste a TikTok post URL or a vm.tiktok.com or vt.tiktok.com short link.',
    E_LINK: 'TikWM could not read this link. Open the post in TikTok and copy its full URL.',
    E_TRACK: 'Choose an available audio track index or leave it blank for the default track.',
    E_OPTIONS: 'Check the format, quality and audio source. These options cannot be combined.',
    E_FORMAT: 'That format does not match this post. Pick Auto to detect it.',
    E_SELECTION: 'Select at least one valid photo.',
    E_PRIVATE: 'This post is private or has been removed.',
    E_GEO: 'This post is not available in the provider’s region.',
    E_NOT_FOUND: 'The provider could not find this post.',
    E_SLIDESHOW: 'Photo slideshows are not supported in this mode.',
    E_NO_AUDIO: 'No usable audio track for this post.',
    E_QUALITY: 'Could not verify a watermark-free MP4 stream.',
    E_HD_UNAVAILABLE: 'TikTokio HD is unavailable in the browser (TikWM only). Use the Sift CLI for TikTokio HD.',
    E_AUDIO_UNAVAILABLE: 'Could not verify an audio stream for extraction. Try again.',
    E_AUDIO_UNVERIFIED: 'Audio evidence is incomplete or fragmented MP4 is unsupported for browser stream copy.',
    E_AUDIO_FORMAT: 'Browser cannot transcode this codec to MP3. Choose Original audio (stream copy) or Provider soundtrack.',
    E_INTEGRITY: 'SHA-256 verification failed for the output file.',
    E_COMPARISON_STALE: 'This comparison session or candidate expired. Run Compare again.',
    E_VISUAL_LIMIT: 'Inspection limit reached or frame could not be decoded. Try another position.',
    E_BUSY: 'Another comparison or download is using the session quota.',
    E_PROVIDER: 'Provider returned an unusable reply. Try again shortly.',
    E_NETWORK: 'Could not reach the download service. Check your connection.',
    E_RATE: 'Provider is busy. Wait a few seconds and try again.',
    E_IO: 'Download was cut off or invalid. Try again.',
    E_TOO_BIG: 'This download exceeds the 500 MB limit.',
    E_CANCELLED: 'Cancelled.',
  },
  id: {
    E_INPUT: 'Tempel URL postingan TikTok atau tautan pendek vm.tiktok.com atau vt.tiktok.com.',
    E_LINK: 'TikWM gagal membaca tautan. Buka postingan TikTok dan salin URL lengkapnya.',
    E_TRACK: 'Pilih indeks trek audio yang tersedia atau kosongkan untuk memakai trek bawaan.',
    E_OPTIONS: 'Periksa format, kualitas, dan sumber audio. Kombinasi ini tidak didukung.',
    E_FORMAT: 'Format tidak cocok dengan postingan ini. Pilih Otomatis.',
    E_SELECTION: 'Pilih minimal satu foto yang valid.',
    E_PRIVATE: 'Postingan ini privat atau sudah dihapus.',
    E_GEO: 'Postingan ini tidak tersedia di wilayah penyedia.',
    E_NOT_FOUND: 'Penyedia tidak menemukan postingan ini.',
    E_SLIDESHOW: 'Slideshow foto tidak didukung pada mode ini.',
    E_NO_AUDIO: 'Postingan ini tidak punya trek audio yang dapat dipakai.',
    E_QUALITY: 'Tidak dapat memverifikasi stream MP4 tanpa watermark.',
    E_HD_UNAVAILABLE: 'TikTokio HD tidak tersedia di browser (TikWM saja). Gunakan CLI Sift untuk TikTokio HD.',
    E_AUDIO_UNAVAILABLE: 'Trek audio tidak dapat diverifikasi untuk diekstrak. Coba lagi.',
    E_AUDIO_UNVERIFIED: 'Bukti audio tidak lengkap atau MP4 terfragmentasi belum didukung di browser.',
    E_AUDIO_FORMAT: 'Browser tidak dapat mengonversi codec ini ke MP3. Pilih Audio asli (salin trek) atau soundtrack Provider.',
    E_INTEGRITY: 'Verifikasi SHA-256 gagal untuk berkas hasil.',
    E_COMPARISON_STALE: 'Sesi perbandingan atau kandidat sudah kedaluwarsa. Jalankan Bandingkan lagi.',
    E_VISUAL_LIMIT: 'Batas inspeksi tercapai atau frame tidak dapat didekode. Coba posisi lain.',
    E_BUSY: 'Kuota sesi perbandingan sedang penuh. Batalkan atau selesaikan sesi lain.',
    E_PROVIDER: 'Balasan penyedia tidak bisa dipakai. Coba lagi sebentar.',
    E_NETWORK: 'Tidak bisa menjangkau layanan unduh. Periksa koneksi.',
    E_RATE: 'Penyedia sedang sibuk. Tunggu beberapa detik lalu coba lagi.',
    E_IO: 'Unduhan terputus atau tidak valid. Coba lagi.',
    E_TOO_BIG: 'Unduhan melebihi batas 500 MB.',
    E_CANCELLED: 'Dibatalkan.',
  },
};

export const siftErrorMessage = (code: SiftErrorCode, lang: HomeLang): string => MESSAGES[lang][code];

export function nativeEndpoint(address: string): string {
  const url = new URL(address);
  if ((url.protocol !== 'https:' && url.origin !== 'http://127.0.0.1:8766') ||
      url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Invalid Sift server');
  }
  return url.origin + '/native-hd';
}

export function nativePost(input: string): string | null {
  const links = input.match(/https?:\/\/[^\s<>]+/gi);
  if (links && links.length !== 1) return null;
  try {
    const url = new URL(links?.[0] ?? 'https://' + input.trim());
    if (url.username || url.password || url.port ||
        !/^(?:(?:www|m|vt|vm)\.)?tiktok\.com$/.test(url.hostname)) return null;
    return 'https://' + url.hostname + url.pathname;
  } catch {
    return null;
  }
}
