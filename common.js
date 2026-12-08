/* IncluEd Admin — shared UI helpers + Supabase Auth guard */

const Auth = {
  async getSession() {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) { console.error(error); return null; }
    return data.session;
  },
  async login(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) return { ok: false, message: error.message };
    return { ok: true, session: data.session };
  },
  async logout() {
    await supabaseClient.auth.signOut();
    location.href = rootPath() + 'login.html';
  },
  // Call at the top of every protected page. Redirects and returns false if not signed in.
  async guard() {
    const session = await this.getSession();
    if (!session) {
      const here = encodeURIComponent(location.pathname.split('/').pop());
      location.href = rootPath() + 'login.html?redirect=' + here;
      return false;
    }
    return true;
  }
};

/* Send a status-change email to the teacher via a Supabase Edge Function.
   Fails silently (logs to console) so a missing function never blocks the UI. */
async function sendStatusEmail(email, name, status){
  try {
    const { error } = await supabaseClient.functions.invoke('send-teacher-status-email', {
      body: { email, name, status }
    });
    if (error) console.warn('Email send failed:', error.message);
  } catch (e) { console.warn('Email send error:', e); }
}

async function deactivateTeacher(id, email, name){
  if (!confirm('Deactivate this teacher account?\n\n"' + name + '" will lose access to the training system. The account can be reactivated later.')) return;
  try {
    await Store.update('teachers', id, { status:'deactivated' });
    if (email && name) await sendStatusEmail(email, name, 'deactivated');
    location.reload();
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('teacher-sync');
      ch.postMessage({ type: 'teacher-updated' });
    }
  } catch (e) { UI.showError(e); }
}

async function reactivateTeacher(id, email, name){
  if (!confirm('Reactivate this teacher account?\n\n"' + name + '" will regain access to the training system.')) return;
  try {
    await Store.update('teachers', id, { status:'approved' });
    if (email && name) await sendStatusEmail(email, name, 'approved');
    location.reload();
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('teacher-sync');
      ch.postMessage({ type: 'teacher-updated' });
    }
  } catch (e) { UI.showError(e); }
}

async function approveTeacher(id, email, name){
  if (!confirm('Approve this teacher account?\n\n"' + name + '" will be able to log in and access training pages.')) return;
  try {
    await Store.update('teachers', id, { status:'approved' });
    if (email && name) await sendStatusEmail(email, name, 'approved');
    location.reload();
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('teacher-sync');
      ch.postMessage({ type: 'teacher-updated' });
    }
  } catch (e) { UI.showError(e); }
}

async function rejectTeacher(id, email, name){
  if (!confirm('Reject this teacher account?\n\n"' + name + '" will be blocked from accessing training pages. The account can be reviewed later.')) return;
  try {
    await Store.update('teachers', id, { status:'rejected' });
    if (email && name) await sendStatusEmail(email, name, 'rejected');
    location.reload();
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('teacher-sync');
      ch.postMessage({ type: 'teacher-updated' });
    }
  } catch (e) { UI.showError(e); }
}

/* Create the user's own `teachers` profile (status='pending') if they don't have
   one yet. Idempotent: safe to call on every login/signup. Used so that accounts
   created via signup.php/login — including the "Confirm email on" flow where
   signUp has no session yet — still land in "Recently Registered Teachers". */
async function ensureTeacherProfile(user) {
  if (!user || !user.id) return null;
  try {
    const email = user.email || '';
    const rawName = (user.user_metadata && user.user_metadata.full_name) ||
      (email ? email.split('@')[0] : '') || 'New Teacher';
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    // Preferred path: SECURITY DEFINER RPC bypasses RLS, so it works even when
    // the user has no session (e.g. Confirm-email signups). Falls back to a
    // direct insert when the RPC is missing from the project.
    let ok = false, rpcErr = null;
    try {
      const { error: rErr } = await supabaseClient.rpc('create_pending_teacher', {
        p_email: email, p_name: name, p_school: null, p_role: 'Teacher', p_user_id: user.id
      });
      if (!rErr) ok = true; else rpcErr = rErr;
    } catch (e) { rpcErr = e; }
    if (!ok) {
      const { data, error } = await supabaseClient
        .from('teachers')
        .select('id,status')
        .eq('user_id', user.id)
        .maybeSingle();
      if (error) { console.warn('teacher lookup:', error.message); return null; }
      if (data) return data;
      const { error: insError } = await supabaseClient.from('teachers').insert({
        user_id: user.id, email: email, name: name, school: null, role: 'Teacher', status: 'pending'
      });
      if (insError) console.warn('teacher profile create:', insError.message);
    }
  } catch (e) {
    console.warn('ensureTeacherProfile:', (e && e.message) ? e.message : e);
  }
  return null;
}

// Detects whether the current page lives in /auth/ so links resolve either way.
function rootPath() {
  return location.pathname.includes('/auth/') ? '../' : '';
}

const UI = {
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  },
  fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return '—';
    return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
  },
  fmtDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return '—';
    return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' }) + ' · ' +
      d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });
  },
  flashSet(type, message) {
    sessionStorage.setItem('inclued_flash', JSON.stringify({ type, message }));
  },
  flashRender() {
    const el = document.getElementById('flash');
    if (!el) return;
    const raw = sessionStorage.getItem('inclued_flash');
    if (!raw) return;
    sessionStorage.removeItem('inclued_flash');
    try {
      const { type, message } = JSON.parse(raw);
      el.innerHTML = `<div class="flash flash-${type === 'error' ? 'error' : 'success'}">${UI.escapeHtml(message)}</div>`;
    } catch (e) { /* ignore */ }
  },
  showError(err) {
    const el = document.getElementById('flash');
    const msg = (err && err.message) ? err.message : 'Something went wrong talking to the database.';
    if (el) el.innerHTML = `<div class="flash flash-error">${UI.escapeHtml(msg)}</div>`;
    console.error(err);
  }
};

const NAV_ITEMS = [
  { key: 'dashboard', href: 'dashboard.html', icon: 'fa-gauge-high', label: 'Dashboard' },
  { key: 'teachers', href: 'teachers.html', icon: 'fa-chalkboard-user', label: 'Teachers' },
  { key: 'elearning', href: 'elearning.html', icon: 'fa-graduation-cap', label: 'E-Learning' },
  { key: 'assessments', href: 'assessments.html', icon: 'fa-clipboard-check', label: 'Assessment' },
  { key: 'assessment_category', href: 'assessment_category.html', icon: 'fa-list-check', label: 'Assessment Category' },
  { key: 'live_events', href: 'live_events.html', icon: 'fa-video', label: 'Live Events' },
  { key: 'certificates', href: 'certificates.html', icon: 'fa-certificate', label: 'Certificates' },
  { key: 'account_settings', href: 'account_settings.html', icon: 'fa-gear', label: 'Account Settings' },
];

function renderShell(active) {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.className = 'sidebar';
    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="mark"><span class="dot"></span> IncluEd Admin</div>
        <small>Inclusive Education · Philippines</small>
      </div>
      <nav class="sidebar-nav">
        ${NAV_ITEMS.map(it => `<a href="${it.href}" class="${active === it.key ? 'active' : ''}"><i class="fa-solid ${it.icon}"></i> ${it.label}</a>`).join('')}
      </nav>
      <div class="sidebar-foot">
        <div class="who"><i class="fa-solid fa-user-shield"></i> Signed in</div>
        <button id="logoutBtn" type="button"><i class="fa-solid fa-arrow-right-from-bracket"></i> Log out</button>
      </div>`;
    const btn = document.getElementById('logoutBtn');
    if (btn) btn.addEventListener('click', () => Auth.logout());
  }
  UI.flashRender();
}