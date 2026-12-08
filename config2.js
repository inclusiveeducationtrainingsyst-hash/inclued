const SUPABASE_URL = 'https://kkatwyyaeptyuvgwhjiw.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_ecvPCeVei0OYcuuH3RkG6g_VHEvC8Zf';
  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { detectSessionInUrl: true } });

/* ============ Resource URL resolver ============
   Keeps absolute Supabase Storage URLs unchanged.
   Resolves legacy relative paths (e.g. "pdfs/adhd-module1.pdf", "ADHD1.mp4")
   against the verified Teacher resource base (thesis server on port 8101). */
function resolveResourceUrl(url) {
  if (!url) return null;
  var s = String(url).trim();
  if (!s) return null;
  if (/^https?:\/\//i.test(s)) return s;
  var TEACHER_RESOURCE_BASE = 'http://localhost:8101';
  var path = s.startsWith('/') ? s : '/' + s;
  var lower = path.toLowerCase();
  if (/\.pdf$/i.test(lower) && !/^\/pdfs\//i.test(lower)) {
    path = '/pdfs' + path;
  }
  return TEACHER_RESOURCE_BASE + path;
}

/* ============ Video retry state tracker (Teacher page) ============ */
var teacherVideoRetryState = {};
var MAX_TEACHER_VIDEO_RETRY_ATTEMPTS = 3;
var TEACHER_VIDEO_RETRY_DELAY_MS = 2000;

function clearTeacherVideoRetryTimer(videoId) {
  var st = teacherVideoRetryState[videoId];
  if (st && st.timer) { clearTimeout(st.timer); st.timer = null; }
}

function retryTeacherVideoLoad(videoId) {
  var st = teacherVideoRetryState[videoId];
  if (!st) return;
  if (st.inProgress) return;
  if (st.attempts >= st.maxAttempts) return;

  var videoEl = document.getElementById(videoId);
  if (!videoEl) return;

  st.inProgress = true;
  st.attempts++;
  console.log('[IncluEd teacher video] Retry attempt ' + st.attempts + '/' + st.maxAttempts + ' for ' + videoId + ' src=' + videoEl.src);

  var timer = setTimeout(function() {
    st.inProgress = false;
    videoEl.load();
  }, TEACHER_VIDEO_RETRY_DELAY_MS);
  st.timer = timer;
}

function showTeacherVideoErrorWithRetry(videoEl, fileName, errorMsg) {
  var wrapper = videoEl.parentElement;
  if (!wrapper) return;
  var videoId = videoEl.id || '';
  var st = teacherVideoRetryState[videoId] || { attempts: 0, maxAttempts: MAX_TEACHER_VIDEO_RETRY_ATTEMPTS };
  var remaining = Math.max(0, st.maxAttempts - st.attempts);
  var retryHtml = remaining > 0
    ? '<br><button onclick="retryTeacherVideoLoad(\'' + videoId + '\')" style="margin-top:6px;padding:4px 10px;font-size:.75rem">Retry (' + remaining + ' left)</button>'
    : '';
  wrapper.innerHTML = '<div style="font-size:.74rem;color:#ff9f9f;margin-top:6px;text-align:center">' +
    '<i class="fa-solid fa-triangle-exclamation"></i> ' + errorMsg + ': ' + fileName + retryHtml +
    '</div>';
}

function handleTeacherVideoLoadStart(videoEl) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'inline';
  console.log('[IncluEd teacher video] loadstart:', videoEl.src);
}
function handleTeacherVideoLoaded(videoEl) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'none';
  console.log('[IncluEd teacher video] loadedmetadata: video ready', videoEl.src, 'duration=', videoEl.duration, 'width=', videoEl.videoWidth, 'height=', videoEl.videoHeight);
}
function handleTeacherVideoCanPlay(videoEl) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'none';
  console.log('[IncluEd teacher video] canplay: video can play', videoEl.src);
}
function handleTeacherVideoWaiting(videoEl) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'inline';
  console.log('[IncluEd teacher video] waiting:', videoEl.src);
}
function handleTeacherVideoStalled(videoEl) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'inline';
  console.log('[IncluEd teacher video] stalled:', videoEl.src);
}
function handleTeacherVideoError(videoEl, fileName) {
  var loadingEl = document.getElementById('tload-' + videoEl.id.replace('tvid-', 'tload-'));
  if (loadingEl) loadingEl.style.display = 'none';
  console.error('[IncluEd teacher video] ERROR loading video:', videoEl.src, 'errorCode=', videoEl.error ? videoEl.error.code : 'unknown', 'message=', videoEl.error ? videoEl.error.message : 'none');
  var videoId = videoEl.id || '';
  var st = teacherVideoRetryState[videoId];
  if (!st) {
    st = { attempts: 0, maxAttempts: MAX_TEACHER_VIDEO_RETRY_ATTEMPTS, timer: null, inProgress: false };
    teacherVideoRetryState[videoId] = st;
  }
  showTeacherVideoErrorWithRetry(videoEl, fileName, 'Video file could not be loaded');
}

// --- Network retry helper ---
function isNetworkError(e){ if(!e) return false; const msg=String(e.message||e||'').toLowerCase(); return msg.includes('failed to fetch') || msg.includes('network') || msg.includes('err_network') || msg.includes('err_internet') || msg.includes('load failed') || msg.includes('networkerror') || e.name==='TypeError'; }
async function withRetry(fn, maxRetries=3, delayMs=1000){ let lastErr=null; for(let attempt=0; attempt<=maxRetries; attempt++){ try{ return await fn(); }catch(e){ lastErr=e; if(!isNetworkError(e) || attempt===maxRetries) throw e; await new Promise(r=>setTimeout(r,delayMs*(attempt+1))); } } throw lastErr; }
window.addEventListener('online', function(){ console.log('[IncluEd] Network restored'); });
window.addEventListener('offline', function(){ console.warn('[IncluEd] Network lost'); if(typeof toast==='function') toast('Network connection lost. Your answers are saved locally. Reconnecting...', 'error'); });
document.addEventListener('visibilitychange', function(){ if(!document.hidden){ console.log('[IncluEd] Page visible again, checking network...'); if(!navigator.onLine){ if(typeof toast==='function') toast('You are offline. Answers are saved locally and will sync when reconnected.', 'error'); } } });