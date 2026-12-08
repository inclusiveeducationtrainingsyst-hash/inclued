<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>IETS – Teacher Training System</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎓</text></svg>">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="css/style.css">
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
<script src="js/config.js"></script>
</head>
<body>
<nav class="nav" style="position:relative">
  <div class="nav-inner">
    <div class="logo" onclick="go('home')" role="button" tabindex="0"><i class="fa-solid fa-graduation-cap"></i> IETS</div>
    <ul class="nav-links">
      <li><a id="nl-home" class="active" onclick="go('home')">Home</a></li>
      <li><a id="nl-awareness" onclick="go('awareness')">Awareness</a></li>
      <li><a id="nl-assessment" onclick="go('assessment')">Assessment</a></li>
      <li><a id="nl-seminars" onclick="go('seminars')">Seminars</a></li>
      <li><a id="nl-events" onclick="go('events')">Live Events</a></li>
      <li id="nl-dash-li" style="display:none"><a id="nl-dashboard" onclick="go('dashboard')">Dashboard</a></li>
      <li><a id="nl-about" onclick="go('about')">About</a></li>
      <li><a id="nl-contact" onclick="go('contact')">Contact</a></li>
    </ul>
    <div class="nav-right">
      <div id="auth-btns" style="display:flex;gap:8px">
        <button class="btn-nav btn-outline" onclick="openModal('loginModal')">Login</button>
        <button class="btn-nav btn-solid" onclick="go('register')">Register</button>
      </div>
      <div class="user-chip" id="user-chip">
        <div class="user-chip-trigger" onclick="toggleUserDropdown(event)" style="display:flex;align-items:center;gap:8px;cursor:pointer">
          <div class="avatar" id="nav-avatar" title="My Account"></div>
          <span id="nav-name" style="display:none"></span>
          <i class="fa-solid fa-chevron-down" style="font-size:.68rem;color:var(--muted)"></i>
        </div>
        <div class="user-dropdown-panel" id="user-dropdown-panel" onclick="event.stopPropagation()">
          <div class="udp-header">
            <div class="udp-avatar-wrap" onclick="triggerQuickPhotoChange()" title="Change profile picture">
              <div class="udp-avatar" id="udp-avatar">JD</div>
              <div class="udp-avatar-overlay"><i class="fa-solid fa-arrow-right"></i> Change</div>
            </div>
            <input type="file" id="udp-photo-input" accept="image/*" style="display:none" onchange="handleQuickPhotoUpload(event)">
            <h3 id="udp-name">Teacher Name</h3>
            <p id="udp-role">Teacher</p>
            <p id="udp-email">email@example.com</p>
          </div>
          <div class="udp-links">
            <a onclick="go('profile');closeUserDropdown()"><i class="fa-solid fa-id-badge"></i> My Profile</a>
            <a onclick="menuGoLearningProgress()"><i class="fa-solid fa-chart-line"></i> My Learning Progress</a>
            <a onclick="menuGoCertificates()"><i class="fa-solid fa-certificate"></i> My Certificates</a>
            <a onclick="menuGoNotifications()"><i class="fa-solid fa-bell"></i> Notifications</a>
            <a onclick="go('contact');closeUserDropdown()"><i class="fa-solid fa-circle-question"></i> Help &amp; Support</a>
          </div>
          <div class="udp-footer" style="justify-content:center">
            <button class="udp-logout-btn" onclick="logout()" style="width:100%;justify-content:center;display:flex;align-items:center;gap:8px"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
          </div>
        </div>
      </div>
      <button class="hamburger" id="hamburger-btn" onclick="toggleMobileMenu()"><span></span><span></span><span></span></button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu">
    <a onclick="go('home');closeMobileMenu()">Home</a>
    <a onclick="go('awareness');closeMobileMenu()">Awareness</a>
    <a onclick="go('assessment');closeMobileMenu()">Assessment</a>
    <a onclick="go('seminars');closeMobileMenu()">Seminars</a>
    <a onclick="go('events');closeMobileMenu()">Live Events</a>
    <a id="mob-dashboard" onclick="go('dashboard');closeMobileMenu()" style="display:none">Dashboard</a>
    <a id="mob-profile" onclick="go('profile');closeMobileMenu()" style="display:none">My Profile</a>
    <a onclick="go('about');closeMobileMenu()">About</a>
    <a onclick="go('contact');closeMobileMenu()">Contact</a>
    <div style="border-top:1px solid var(--border);margin-top:4px;padding-top:8px;display:flex;gap:8px" id="mob-auth-btns">
      <button class="btn-nav btn-outline" style="flex:1" onclick="openModal('loginModal');closeMobileMenu()">Login</button>
      <button class="btn-nav btn-solid" style="flex:1" onclick="go('register');closeMobileMenu()">Register</button>
    </div>
  </div>
</nav>
<!-- HOME PAGE -->
<div class="page active" id="page-home">
  <div class="hero">
    <div class="hero-badge"><i class="fa-solid fa-star"></i> Free Teacher Training Platform</div>
    <h1>A Web-Based Inclusive Education<br>Training System for Teachers:<br><span>Enhancing Skills in Teaching Learners with Special Needs</span></h1>
    <p>A complete training system — from awareness to certification — helping every Philippine teacher support every learner.</p>
    <div class="hero-btns">
      <button class="btn-hero-primary" onclick="go('awareness')"><i class="fa-solid fa-book-open"></i> Start with Awareness</button>
      <button class="btn-hero-ghost" onclick="go('seminars')"><i class="fa-solid fa-play-circle"></i> View Seminars</button>
    </div>
  </div>
  <div class="stats-bar">
    <div class="stats-inner">
      <div class="stat"><h3 class="counter" data-target="10000">0</h3><p>Teachers Trained</p></div>
      <div class="stat"><h3 class="counter" data-target="500">0</h3><p>Schools Reached</p></div>
      <div class="stat"><h3>20</h3><p>Training Tracks</p></div>
      <div class="stat"><h3>100%</h3><p>Free Access</p></div>
    </div>
  </div>
  <div class="hiw-section">
    <div class="hiw-inner">
      <div class="hiw-header">
        <div class="section-label">How It Works</div>
        <h2 class="section-title">Your Complete Training Journey</h2>
        <p>A structured 3-phase path — from awareness to certified inclusive teacher.</p>
      </div>
      <div class="hiw-info-banner">
        <i class="fa-solid fa-circle-info"></i>
        <p>Every teacher starts at Phase 1, regardless of experience. Each phase builds your skills progressively before you earn your certificate. All content is <strong>free</strong> and accessible anytime.</p>
      </div>
      <div class="hiw-phases">
        <div class="hiw-phase" style="border-color:#BFDBFE;cursor:pointer" onclick="go('awareness')">
          <div class="hiw-phase-num">Phase 1</div>
          <div class="hiw-phase-icon" style="background:#DBEAFE;color:var(--blue)"><i class="fa-solid fa-lightbulb"></i></div>
          <h3>Awareness</h3>
          <p>Before you train, understand the learners. Read the disability awareness guide for your chosen topic.</p>
          <span class="hiw-phase-badge" style="color:var(--blue);border-color:#BFDBFE;background:var(--blue-light)"><i class="fa-solid fa-clock"></i> ~5 min read</span>
          <ul class="hiw-phase-steps"><li>Choose a disability type to learn about</li><li>Read facts, classroom impact, and tips</li><li>Understand the learner before training begins</li></ul>
          <div style="margin-top:16px"><button onclick="event.stopPropagation();go('awareness')" style="background:var(--blue);color:#fff;padding:10px 20px;border-radius:10px;font-weight:700;font-size:.85rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;font-family:var(--font-b);box-shadow:0 4px 0 0 var(--blue-dark)"><i class="fa-solid fa-book-open"></i> Read Awareness Guides</button></div>
        </div>
        <div class="hiw-arrow"><i class="fa-solid fa-arrow-right"></i></div>
        <div class="hiw-phase" style="border-color:#DDD6FE;cursor:pointer" onclick="go('assessment')">
          <div class="hiw-phase-num">Phase 2</div>
          <div class="hiw-phase-icon" style="background:#EDE7F6;color:var(--purple)"><i class="fa-solid fa-clipboard-check"></i></div>
          <h3>Readiness Assessment</h3>
          <p>Take a quick self-check of your knowledge, experience, and confidence before you dive into training.</p>
          <span class="hiw-phase-badge" style="color:var(--purple);border-color:#DDD6FE;background:#EDE7F6"><i class="fa-solid fa-clock"></i> ~3 min survey</span>
          <ul class="hiw-phase-steps"><li>Answer 12 quick questions</li><li>Get your readiness score and band</li><li>See seminars recommended just for you</li></ul>
          <div style="margin-top:16px"><button onclick="event.stopPropagation();go('assessment')" style="background:var(--purple);color:#fff;padding:10px 20px;border-radius:10px;font-weight:700;font-size:.85rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;font-family:var(--font-b);box-shadow:0 4px 0 0 #5B21B6"><i class="fa-solid fa-clipboard-check"></i> Take the Assessment</button></div>
        </div>
        <div class="hiw-arrow"><i class="fa-solid fa-arrow-right"></i></div>
        <div class="hiw-phase" style="cursor:pointer" onclick="go('seminars')">
          <div class="hiw-phase-num">Phase 3</div>
          <div class="hiw-phase-icon" style="background:#D1FAE5;color:#065F46"><i class="fa-solid fa-chalkboard-teacher"></i></div>
          <h3>Seminar &amp; Modules</h3>
          <p>Enroll in a seminar. Complete all structured learning modules, training activities, and instructional videos at your own pace.</p>
          <span class="hiw-phase-badge" style="color:#065F46;border-color:#6EE7B7;background:#D1FAE5"><i class="fa-solid fa-graduation-cap"></i> 3–6 hours per seminar</span>
          <ul class="hiw-phase-steps"><li>Enroll in any of 20 available seminars</li><li>Complete step-by-step learning modules</li><li>Watch instructional videos and do activities</li><li>Track your progress on your dashboard</li></ul>
          <div style="margin-top:16px"><button onclick="event.stopPropagation();go('seminars')" style="background:var(--green);color:#fff;padding:10px 20px;border-radius:10px;font-weight:700;font-size:.85rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;font-family:var(--font-b);box-shadow:0 4px 0 0 #065F46"><i class="fa-solid fa-play-circle"></i> Browse Seminars</button></div>
        </div>
        <div class="hiw-arrow"><i class="fa-solid fa-arrow-right"></i></div>
        <div class="hiw-phase" style="cursor:pointer" onclick="currentUser?go('dashboard'):openModal('loginModal')">
          <div class="hiw-phase-num">Phase 4</div>
          <div class="hiw-phase-icon" style="background:#FEF3C7;color:#92400E"><i class="fa-solid fa-certificate"></i></div>
          <h3>Quiz &amp; Certificate</h3>
          <p>After completing all modules, take the final quiz. Score 80% or higher to unlock your downloadable certificate.</p>
          <span class="hiw-phase-badge" style="color:#92400E;border-color:#FDE68A;background:#FEF3C7"><i class="fa-solid fa-star"></i> Score 80%+ to pass</span>
          <ul class="hiw-phase-steps"><li>10-question quiz per seminar</li><li>Unlimited attempts — no pressure</li><li>Pass = downloadable certificate</li><li>Collect certificates for all 20 seminars</li></ul>
          <div style="margin-top:16px"><button onclick="event.stopPropagation();currentUser?go('dashboard'):openModal('loginModal')" style="background:var(--yellow);color:var(--blue-dark);padding:10px 20px;border-radius:10px;font-weight:700;font-size:.85rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;font-family:var(--font-b);box-shadow:0 4px 0 0 #92400E"><i class="fa-solid fa-award"></i> View My Certificates</button></div>
        </div>
      </div>
      <div class="hiw-divider"></div>
      <div class="hiw-reviews">
        <div class="hiw-reviews-head"><h3>What Teachers Say</h3><div class="avg"><span class="stars">★★★★★</span><span>4.9 / 5 average rating</span></div></div>
        <div class="hiw-review-grid">
          <div class="hiw-review-card"><div class="hiw-review-stars">★★★★★</div><p class="hiw-review-text">"The Braille seminar gave me real, practical steps I could use in my classroom the very next day."</p><div class="hiw-review-author"><div class="hiw-review-avatar" style="background:#1648A0">ML</div><div><div class="hiw-review-name">Ma. Lourdes T.</div><div class="hiw-review-role">Grade 5 Teacher · Batangas City</div></div></div></div>
          <div class="hiw-review-card"><div class="hiw-review-stars">★★★★★</div><p class="hiw-review-text">"I finally understand how to support my deaf student. The FSL module was clear and easy to follow."</p><div class="hiw-review-author"><div class="hiw-review-avatar" style="background:#388E3C">RD</div><div><div class="hiw-review-name">Ronald D.</div><div class="hiw-review-role">SPED Teacher · Cebu City</div></div></div></div>
          <div class="hiw-review-card"><div class="hiw-review-stars">★★★★★</div><p class="hiw-review-text">"The ADHD seminar completely changed how I manage my classroom. No fluff — just practical strategies."</p><div class="hiw-review-author"><div class="hiw-review-avatar" style="background:#7B1FA2">JA</div><div><div class="hiw-review-name">Jennifer A.</div><div class="hiw-review-role">School Principal · Davao del Sur</div></div></div></div>
          <div class="hiw-review-card"><div class="hiw-review-stars">★★★★☆</div><p class="hiw-review-text">"I enrolled in five seminars already. The Down Syndrome module gave me real confidence in inclusion."</p><div class="hiw-review-author"><div class="hiw-review-avatar" style="background:#E65100">MP</div><div><div class="hiw-review-name">Mario P.</div><div class="hiw-review-role">Grade 3 Teacher · Iloilo City</div></div></div></div>
        </div>
      </div>
    </div>
  </div>
  <div style="background:var(--bg);padding:70px 30px">
    <div style="max-width:1200px;margin:0 auto">
      <div style="text-align:center;margin-bottom:36px">
        <div class="section-label">Training Tracks</div>
        <h2 class="section-title" style="margin:10px 0 8px">20 Inclusive Education Topics</h2>
        <p style="color:var(--muted);font-size:.95rem">Each track has its own awareness guide, seminar, modules, and certificate.</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px" id="track-grid"></div>
    </div>
    <div style="text-align:center;margin-top:50px">
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
        <button onclick="go('awareness')" style="background:var(--blue);color:#fff;padding:13px 28px;border-radius:10px;font-weight:700;font-size:.95rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font-family:var(--font-b);box-shadow:0 4px 0 0 var(--blue-dark)"><i class="fa-solid fa-lightbulb"></i> Explore Awareness Guides</button>
        <button onclick="go('seminars')" style="background:var(--yellow);color:var(--blue-dark);padding:13px 28px;border-radius:10px;font-weight:700;font-size:.95rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font-family:var(--font-b);box-shadow:0 4px 0 0 #92400E"><i class="fa-solid fa-graduation-cap"></i> Browse Seminars</button>
      </div>
    </div>
  </div>
</div>
<!-- AWARENESS PAGE -->
<div class="page" id="page-awareness">
  <div class="about-hero-section">
    <div class="section-label" style="background:rgba(255,255,255,.15);color:#fff;margin-bottom:14px">Step 1 of 3</div>
    <h1>Disability Awareness</h1>
    <p style="opacity:.85;max-width:520px;margin:0 auto;font-size:.95rem">Before you train, understand the learners. Explore each disability type and learn how it affects students in the classroom.</p>
    <div style="margin-top:20px"><button onclick="go('seminars')" style="background:rgba(255,255,255,.15);border:2px solid rgba(255,255,255,.4);color:#fff;padding:10px 22px;border-radius:8px;font-weight:600;font-size:.88rem;cursor:pointer;font-family:var(--font-b);display:inline-flex;align-items:center;gap:8px"><i class="fa-solid fa-arrow-right"></i> Skip to Seminars</button></div>
  </div>
  <div style="max-width:1200px;margin:0 auto;padding:50px 30px">
    <p style="color:var(--muted);font-size:.9rem;margin-bottom:30px;text-align:center"><i class="fa-solid fa-circle-info" style="color:var(--blue)"></i> Click any card to read the full awareness guide</p>
    <div class="awareness-grid" style="padding:0;max-width:100%"></div>
  </div>
</div>

<!-- SEMINARS PAGE -->
<div class="page" id="page-seminars">
  <div class="about-hero-section">
    <h1>Training Seminars</h1>
    <p style="opacity:.85;max-width:560px;margin:0 auto;font-size:.95rem">Enroll in any seminar to unlock modules, videos, activities, and quizzes.</p>
    <div style="margin-top:20px"><button onclick="go('awareness')" style="background:rgba(255,255,255,.15);border:2px solid rgba(255,255,255,.4);color:#fff;padding:10px 22px;border-radius:8px;font-weight:600;font-size:.88rem;cursor:pointer;font-family:var(--font-b);display:inline-flex;align-items:center;gap:8px"><i class="fa-solid fa-lightbulb"></i> Read Awareness Guides First</button></div>
  </div>
  <div class="seminars-page">
    <div class="sem-page-intro">
      <div class="sem-page-intro-icon"><i class="fa-solid fa-chalkboard-teacher"></i></div>
      <div class="sem-page-intro-text">
        <h3>What You Will Learn in These Seminars</h3>
        <p>This Seminars page provides step-by-step training, classroom preparation strategies, and real-life teaching scenarios. It helps teachers handle inclusive classrooms across 20 disability categories. Each seminar includes structured modules, guided activities, instructional videos, and a certification quiz.</p>
      </div>
    </div>
    <div style="text-align:center;margin-bottom:20px">
      <div class="section-label">Available Trainings</div>
      <h2 class="section-title" style="margin:10px 0 6px">Enroll in a Seminar</h2>
      <p style="color:var(--muted);font-size:.88rem">Choose any seminar below to start your training journey.</p>
    </div>
    <div id="sem-grid" class="sem-grid"></div>
  </div>
</div>

<!-- DASHBOARD PAGE -->
<div class="page" id="page-dashboard">
  <div class="dash-page">
    <h1 style="font-family:var(--font-h);font-size:2.2rem;color:var(--blue-dark);margin-bottom:8px;letter-spacing:-1px">My Dashboard</h1>
    <p style="color:var(--muted);font-size:.88rem;margin-bottom:28px">Track your progress, access enrolled seminars, and download your certificates.</p>
    <div class="dash-grid">
      <div class="dash-left">
        <div class="dash-profile">
          <div class="dash-avatar" id="dash-avatar">JD</div>
          <h3 id="dash-name">Teacher Name</h3>
          <p id="dash-school" style="font-size:.8rem;color:var(--muted)">School Name</p>
          <p id="dash-role" style="font-size:.75rem;color:var(--blue);font-weight:600;margin-top:4px"></p>
          <div class="dash-stats-row">
            <div class="dash-stat-box"><h4 id="ds-enrolled">0</h4><p>Enrolled</p></div>
            <div class="dash-stat-box"><h4 id="ds-completed">0</h4><p>Completed</p></div>
            <div class="dash-stat-box"><h4 id="ds-certs">0</h4><p>Certificates</p></div>
            <div class="dash-stat-box"><h4 id="ds-quizpassed">0</h4><p>Quiz Passed</p></div>
          </div>
        </div>
        <div class="dash-section">
          <h2><i class="fa-solid fa-compass" style="color:var(--blue)"></i> Explore More Seminars</h2>
          <div id="upcoming-list"></div>
        </div>
      </div>
      <div class="dash-right">
        <div class="dash-section"><h2><i class="fa-solid fa-book-open" style="color:var(--blue)"></i> My Seminars</h2><div id="my-seminars-list"></div></div>
        <div class="dash-section" id="cert-section" style="display:none"><h2><i class="fa-solid fa-certificate" style="color:var(--yellow)"></i> My Certificates</h2><div id="my-certs-list"></div></div>
        <div class="dash-section"><h2><i class="fa-solid fa-video" style="color:var(--purple)"></i> My Live Events</h2><div id="my-events-list"></div></div>
        <div class="dash-section" id="event-cert-section" style="display:none"><h2><i class="fa-solid fa-award" style="color:var(--yellow)"></i> Event Certificates</h2><div id="my-event-certs-list"></div></div>
        <div class="dash-section"><h2><i class="fa-solid fa-clipboard-check" style="color:var(--green)"></i> Readiness Assessment</h2><div id="dash-assessment-summary"></div></div>
        <div class="dash-section"><h2><i class="fa-solid fa-chart-line" style="color:var(--blue)"></i> Recommended Next Steps</h2><div id="recommendations"></div></div>
      </div>
    </div>
  </div>
</div>

<!-- PROFILE PAGE -->
<div class="page" id="page-profile">
  <div class="dash-page" style="max-width:900px">
    <h1 style="font-family:var(--font-h);font-size:2.2rem;color:var(--blue-dark);margin-bottom:8px;letter-spacing:-1px">My Profile</h1>
    <p style="color:var(--muted);font-size:.88rem;margin-bottom:28px">View and manage your personal information and account settings.</p>

    <div class="dash-section" style="text-align:center">
      <div class="profile-avatar-lg" id="profile-avatar">JD</div>
      <h3 id="profile-name" style="font-family:var(--font-h);font-size:1.3rem;color:var(--blue-dark);margin-bottom:4px">Teacher Name</h3>
      <p id="profile-role" style="font-size:.85rem;color:var(--blue);font-weight:600;margin-bottom:22px"></p>
      <div style="max-width:440px;margin:0 auto;text-align:left">
        <div class="settings-row">
          <div><h4><i class="fa-solid fa-envelope" style="color:var(--muted);margin-right:6px"></i>Email Address</h4><p id="profile-email">—</p></div>
        </div>
        <div class="settings-row">
          <div><h4><i class="fa-solid fa-phone" style="color:var(--muted);margin-right:6px"></i>Contact Number</h4><p id="profile-contact">Not set</p></div>
        </div>
        <div class="settings-row">
          <div><h4><i class="fa-solid fa-school" style="color:var(--muted);margin-right:6px"></i>Institution / School</h4><p id="profile-school">—</p></div>
        </div>
        <div class="settings-row">
          <div><h4><i class="fa-solid fa-chalkboard-user" style="color:var(--muted);margin-right:6px"></i>Teaching Position</h4><p id="profile-position">Not set</p></div>
        </div>
      </div>
      <button onclick="openProfileEditModal()" style="margin-top:24px;background:var(--blue);color:#fff;padding:12px 28px;border-radius:10px;font-weight:700;font-size:.95rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 0 0 var(--blue-dark)"><i class="fa-solid fa-pen"></i> Edit Profile</button>
    </div>

    <div class="dash-section">
      <h2><i class="fa-solid fa-gear" style="color:var(--blue)"></i> Account Settings</h2>
      <div class="settings-row">
        <div><h4>Email Address</h4><p id="settings-email-view">—</p></div>
        <button onclick="openProfileEditModal()" style="background:var(--bg);color:var(--blue);padding:9px 18px;border-radius:9px;font-size:.85rem;font-weight:700;border:2px solid var(--border);cursor:pointer;white-space:nowrap">Update Email</button>
      </div>
      <div class="settings-row">
        <div><h4>Password</h4><p>Change your account password</p></div>
        <button onclick="openPasswordModal()" style="background:var(--bg);color:var(--blue);padding:9px 18px;border-radius:9px;font-size:.85rem;font-weight:700;border:2px solid var(--border);cursor:pointer;white-space:nowrap">Change Password</button>
      </div>
      <div class="settings-row">
        <div><h4>Email Notifications</h4><p>Receive updates about seminars, live events, and certificates</p></div>
        <label class="toggle-switch"><input type="checkbox" id="notif-toggle" onchange="toggleEmailNotifications(this.checked)"><span class="toggle-slider"></span></label>
      </div>
      <div class="settings-row">
        <div><h4>Log Out</h4><p>Sign out of your IncluEd account on this device</p></div>
        <button onclick="logout()" style="background:#FEE2E2;color:#B91C1C;padding:9px 18px;border-radius:9px;font-size:.85rem;font-weight:700;border:2px solid #FECACA;cursor:pointer;white-space:nowrap"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
      </div>
    </div>
  </div>
</div>

<!-- LIVE EVENTS PAGE -->
<div class="page" id="page-events">
  <div class="about-hero-section">
    <h1>Live Events</h1>
    <p style="opacity:.85;max-width:560px;margin:0 auto;font-size:.95rem">Join scheduled seminars, webinars, and workshops on inclusive education — live, from anywhere.</p>
  </div>
  <div class="seminars-page">
    <div class="sem-page-intro">
      <div class="sem-page-intro-icon" style="color:var(--purple);background:#EDE7F6"><i class="fa-solid fa-video"></i></div>
      <div class="sem-page-intro-text">
        <h3>Participate in Scheduled Training Sessions</h3>
        <p>Browse upcoming live events, register to reserve your slot, and join online via the provided meeting link. After the event, your attendance is recorded and a downloadable certificate of participation becomes available.</p>
      </div>
    </div>
    <div style="text-align:center;margin-bottom:20px">
      <div class="section-label">Upcoming Sessions</div>
      <h2 class="section-title" style="margin:10px 0 6px">Register for a Live Event</h2>
      <p style="color:var(--muted);font-size:.88rem">Login is required to register. Choose an event below to view full details.</p>
    </div>
    <div style="display:flex;gap:8px;justify-content:center;margin-bottom:24px">
      <button id="ev-tab-upcoming" class="tg-tab-btn tg-active" style="background:var(--blue);color:#fff" onclick="switchEventsTab('upcoming')"><i class="fa-solid fa-calendar-day"></i> Upcoming Events</button>
      <button id="ev-tab-past" class="tg-tab-btn" onclick="switchEventsTab('past')"><i class="fa-solid fa-clock-rotate-left"></i> Event History</button>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:24px;background:var(--white);border:2px solid var(--border);border-radius:14px;padding:16px 18px;box-shadow:0 3px 0 0 #CBD5E1">
      <div style="flex:1;min-width:200px;position:relative">
        <i class="fa-solid fa-magnifying-glass" style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:.85rem"></i>
        <input type="text" id="ev-search" placeholder="Search events by title or keyword..." oninput="renderEvents()" style="width:100%;padding:11px 14px 11px 36px;border:2px solid var(--border);border-radius:10px;font-family:var(--font-b);font-size:.9rem;outline:none">
      </div>
      <select id="ev-category" onchange="renderEvents()" style="padding:11px 14px;border:2px solid var(--border);border-radius:10px;font-family:var(--font-b);font-size:.88rem;color:var(--text);background:var(--bg)">
        <option value="all">All Categories</option>
        <option value="Seminar">Seminar</option>
        <option value="Workshop">Workshop</option>
        <option value="Webinar">Webinar</option>
      </select>
      <select id="ev-sort" onchange="renderEvents()" style="padding:11px 14px;border:2px solid var(--border);border-radius:10px;font-family:var(--font-b);font-size:.88rem;color:var(--text);background:var(--bg)">
        <option value="date-asc">Date: Soonest First</option>
        <option value="date-desc">Date: Latest First</option>
        <option value="title">Title: A–Z</option>
      </select>
    </div>
    <div id="events-grid" class="sem-grid"></div>
    <div id="events-empty" style="display:none;text-align:center;padding:60px 20px;color:var(--muted)"><i class="fa-solid fa-calendar-xmark" style="font-size:2.5rem;margin-bottom:12px;display:block;color:var(--border)"></i><p style="font-size:.95rem">No events match your search.</p></div>
  </div>
</div>

<!-- TEACHER READINESS ASSESSMENT PAGE -->
<div class="page" id="page-assessment">
  <div class="about-hero-section">
    <div class="section-label" style="background:rgba(255,255,255,.15);color:#fff;margin-bottom:14px">Pre-Training Check-In</div>
    <h1>Teacher Readiness Assessment</h1>
    <p style="opacity:.85;max-width:560px;margin:0 auto;font-size:.95rem">A quick self-check of your current knowledge, experience, and confidence in inclusive education — before you start training.</p>
  </div>
  <div class="seminars-page">
    <div class="sem-page-intro">
      <div class="sem-page-intro-icon" style="color:var(--green);background:#D1FAE5"><i class="fa-solid fa-clipboard-check"></i></div>
      <div class="sem-page-intro-text">
        <h3>Know Where You Stand Before You Train</h3>
        <p>This short assessment evaluates your readiness for inclusive education across three areas: knowledge, hands-on experience, and confidence. You'll get a readiness score, a plain-language breakdown, and a personalized list of seminars to start with. Retake it anytime to track your progress.</p>
      </div>
    </div>

    <div id="assessment-locked" style="display:none;background:#fff3cd;border:2px solid #ffc107;padding:24px;border-radius:14px;text-align:center;margin-bottom:30px">
      <i class="fa-solid fa-lock" style="font-size:2rem;color:#856404;margin-bottom:10px"></i>
      <h4 style="color:#856404;margin-bottom:8px">Login Required</h4>
      <p style="color:#856404;font-size:.9rem;margin-bottom:14px">Please log in to take the Teacher Readiness Assessment and save your results.</p>
      <button onclick="openModal('loginModal')" style="background:var(--blue);color:#fff;padding:10px 22px;border-radius:9px;font-weight:700;font-size:.9rem;border:none;cursor:pointer"><i class="fa-solid fa-right-to-bracket"></i> Login</button>
    </div>

    <div id="assessment-unlocked" style="display:none">
      <div id="assessment-latest-card" style="margin-bottom:30px"></div>
      <div style="text-align:center;margin-bottom:24px">
        <div class="section-label">Choose a Track</div>
        <h2 class="section-title" style="margin:10px 0 6px">Pick a Category to Assess</h2>
        <p style="color:var(--muted);font-size:.88rem">Each category has its own 15-question check: 10 Yes/No plus 5 confidence ratings.</p>
      </div>
      <div id="assessment-category-grid" class="sem-grid" style="margin-bottom:40px"></div>
      <div class="dash-section">
        <h2><i class="fa-solid fa-clock-rotate-left" style="color:var(--blue)"></i> Assessment History</h2>
        <div id="assessment-history-list"></div>
      </div>
    </div>
  </div>
</div>

<!-- REGISTER PAGE -->
<div class="page" id="page-register">
  <div class="about-hero-section"><h1>Create Your Account</h1><p style="opacity:.85;max-width:480px;margin:0 auto;font-size:.95rem">Join thousands of teachers on their inclusive education journey.</p></div>
  <div style="max-width:520px;margin:40px auto;padding:0 20px">
    <div style="background:var(--white);border-radius:var(--radius);border:2px solid var(--border);padding:36px 32px">
      <h2 style="font-family:var(--font-h);font-size:1.3rem;color:var(--blue-dark);margin-bottom:20px"><i class="fa-solid fa-graduation-cap" style="color:var(--blue)"></i> Teacher Registration</h2>
      <form class="auth-form" id="regForm" onsubmit="event.preventDefault(); doRegister();">
        <div class="form-row">
          <div class="form-group"><label for="r-fname">First Name</label><input type="text" id="r-fname" placeholder="Juan"></div>
          <div class="form-group"><label for="r-lname">Last Name</label><input type="text" id="r-lname" placeholder="dela Cruz"></div>
        </div>
        <div class="form-group"><label for="r-email">Email Address</label><input type="email" id="r-email" placeholder="juan@school.edu.ph"></div>
        <div class="form-group"><label for="r-pass">Password</label><input type="password" id="r-pass" placeholder="Create a password" autocomplete="new-password"></div>
        <div class="form-group"><label for="r-pass2">Confirm Password</label><input type="password" id="r-pass2" placeholder="Re-enter your password" autocomplete="new-password"></div>
        <div class="form-group"><label for="r-school">School Name</label><input type="text" id="r-school" placeholder="Your School Name"></div>
        <div class="form-group"><label for="r-role">Position / Role</label>
          <select id="r-role"><option value="">Select your role</option><option>Teacher</option><option>SPED Teacher</option><option>Principal</option><option>Guidance Counselor</option><option>Administrator</option><option>Student Teacher</option><option>Other</option></select>
        </div>
        <div id="reg-error" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:.85rem;color:#b91c1c"></div>
        <button class="btn-auth" type="button" onclick="doRegister()"><i class="fa-solid fa-user-plus"></i> Create Account</button>
        <p class="auth-switch">Already have an account? <a onclick="openModal('loginModal')">Login here</a></p>
      </form>
    </div>
  </div>
</div>

<!-- ABOUT PAGE -->
<div class="page" id="page-about">
  <div class="about-hero-section"><h1>About IncluEd</h1><p style="opacity:.85;max-width:520px;margin:0 auto;font-size:.95rem">A free online platform providing structured teacher training for inclusive education nationwide.</p></div>
  <div class="about-wrap">
    <div style="text-align:center;margin-bottom:40px">
      <div class="section-label">Our Mission</div>
      <h2 class="section-title" style="margin:10px 0">Bridging the Training Gap</h2>
      <p style="color:var(--muted);max-width:600px;margin:0 auto;font-size:.9rem">Inclusive education is mandated nationwide. Yet many teachers lack training to effectively support learners with disabilities. IncluEd bridges this gap with free, structured, and impactful training.</p>
    </div>
    <div class="obj-box"><h3><i class="fa-solid fa-bullseye" style="color:var(--blue)"></i> Main Objective</h3><p style="color:var(--muted);font-size:.9rem">To develop and deliver a comprehensive online teacher training system that prepares educators for inclusive classrooms through structured awareness, guided modules, interactive activities, and validated certification.</p></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:40px">
      <div class="obj-box"><h3><i class="fa-solid fa-map"></i> Scope</h3><p style="color:var(--muted);font-size:.88rem">Covers 20 disability categories including Visual, Hearing, Autism, Physical, Psychosocial, Chronic Illness, Intellectual Disability, Learning Disability, ADHD, Cerebral Palsy, Down Syndrome, Epilepsy, and more — each with modules, videos, quizzes, and certification.</p></div>
      <div class="obj-box"><h3><i class="fa-solid fa-circle-exclamation" style="color:var(--red)"></i> Limitations</h3><p style="color:var(--muted);font-size:.88rem">This system focuses on online-only training. It does not replace face-to-face workshops, medical diagnosis, or therapeutic interventions.</p></div>
    </div>
    <div class="section-label" style="display:block;text-align:center;margin-bottom:14px">Impact</div>
    <h2 class="section-title" style="text-align:center;margin-bottom:20px">Who Benefits</h2>
    <div class="sig-grid">
      <div class="sig-item"><i class="fa-solid fa-user-graduate"></i><h4>Teachers</h4><p>Gain confidence and skills to support all learners</p></div>
      <div class="sig-item"><i class="fa-solid fa-child"></i><h4>Students</h4><p>Receive equal educational opportunities</p></div>
      <div class="sig-item"><i class="fa-solid fa-school"></i><h4>Schools</h4><p>Build institutional capacity for inclusion</p></div>
      <div class="sig-item"><i class="fa-solid fa-heart"></i><h4>Community</h4><p>Promotes an inclusive, equitable society</p></div>
    </div>
    <div style="margin-top:50px">
      <h2 class="section-title" style="text-align:center;margin-bottom:20px">Our Team</h2>
      <div class="team-grid">
        <div class="team-card"><img src="memberpic/enrique.jpg" alt="Developer" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Ccircle cx=%2240%22 cy=%2240%22 r=%2240%22 fill=%22%23EEF4FF%22/%3E%3Cpath d=%22M40 38a12 12 0 1 0 0-24 12 12 0 0 0 0 24zm0 6c-13 0-24 6-24 14v6h48v-6c0-8-11-14-24-14z%22 fill=%22%231648A0%22/%3E%3C/svg%3E';" style="width:86px;height:86px;border-radius:50%;object-fit:cover;border:4px solid var(--blue-light);box-shadow:0 5px 0 0 var(--blue-dark);display:block;margin:0 auto 14px"><h4>Enrique Calayan</h4><p>Designer</p></div>
        <div class="team-card"><img src="memberpic/kaye.jpg" alt="Research Lead" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Ccircle cx=%2240%22 cy=%2240%22 r=%2240%22 fill=%22%23EEF4FF%22/%3E%3Cpath d=%22M40 38a12 12 0 1 0 0-24 12 12 0 0 0 0 24zm0 6c-13 0-24 6-24 14v6h48v-6c0-8-11-14-24-14z%22 fill=%22%231648A0%22/%3E%3C/svg%3E';" style="width:86px;height:86px;border-radius:50%;object-fit:cover;border:4px solid var(--blue-light);box-shadow:0 5px 0 0 var(--blue-dark);display:block;margin:0 auto 14px"><h4>Kaye N. Torres</h4><p>Research</p></div>
        <div class="team-card"><img src="memberpic/vincent.png" alt="Designer" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Ccircle cx=%2240%22 cy=%2240%22 r=%2240%22 fill=%22%23EEF4FF%22/%3E%3Cpath d=%22M40 38a12 12 0 1 0 0-24 12 12 0 0 0 0 24zm0 6c-13 0-24 6-24 14v6h48v-6c0-8-11-14-24-14z%22 fill=%22%231648A0%22/%3E%3C/svg%3E';" style="width:86px;height:86px;border-radius:50%;object-fit:cover;border:4px solid var(--blue-light);box-shadow:0 5px 0 0 var(--blue-dark);display:block;margin:0 auto 14px"><h4>Vincent I. Ignacio</h4><p>Designer</p></div>
        <div class="team-card"><img src="memberpic/francis.jpg" alt="Support" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Ccircle cx=%2240%22 cy=%2240%22 r=%2240%22 fill=%22%23EEF4FF%22/%3E%3Cpath d=%22M40 38a12 12 0 1 0 0-24 12 12 0 0 0 0 24zm0 6c-13 0-24 6-24 14v6h48v-6c0-8-11-14-24-14z%22 fill=%22%231648A0%22/%3E%3C/svg%3E';" style="width:86px;height:86px;border-radius:50%;object-fit:cover;border:4px solid var(--blue-light);box-shadow:0 5px 0 0 var(--blue-dark);display:block;margin:0 auto 14px"><h4>Francis M. Bendula</h4><p>Support</p></div>
      </div>
    </div>
  </div>
</div>

<!-- CONTACT PAGE -->
<div class="page" id="page-contact">
  <div class="about-hero-section"><h1>Contact Us</h1><p style="opacity:.85;font-size:.95rem">Questions? We're here to help.</p></div>
  <div class="contact-wrap">
    <div class="contact-info">
      <h2>Get in Touch</h2>
      <p>Whether you have questions about our training programs, need technical support, or want to give feedback — we'd love to hear from you.</p>
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-location-dot"></i></div><div><h4>Address</h4><p>DepEd Complex, Meralco Avenue<br>Pasig City, Philippines</p></div></div>
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-envelope"></i></div><div><h4>Email</h4><p>support@inclued.edu.ph</p></div></div>
      <div class="contact-item"><div class="contact-icon"><i class="fa-solid fa-phone"></i></div><div><h4>Phone</h4><p>(02) 8632-1361</p></div></div>
      <div style="margin-top:28px">
        <h4 style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);margin-bottom:14px">Follow Us</h4>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:14px;border:2.5px solid #1877F2;background:#EBF3FF;box-shadow:0 4px 0 0 #1250A8"><div style="width:42px;height:42px;border-radius:10px;background:#1877F2;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="fa-brands fa-facebook-f" style="color:#fff;font-size:1.2rem"></i></div><div><div style="font-weight:800;font-size:.92rem;color:#1250A8">Facebook</div><div style="font-size:.8rem;color:#1877F2">@IncluEdPH</div></div></div>
          <div style="display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:14px;border:2.5px solid #E1306C;background:#FFF0F5;box-shadow:0 4px 0 0 #A01040"><div style="width:42px;height:42px;border-radius:10px;background:linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="fa-brands fa-instagram" style="color:#fff;font-size:1.2rem"></i></div><div><div style="font-weight:800;font-size:.92rem;color:#A01040">Instagram</div><div style="font-size:.8rem;color:#E1306C">@IncluEdPH</div></div></div>
        </div>
      </div>
    </div>
    <div class="contact-form-box">
      <h2>Send a Message</h2>
      <div class="auth-form">
        <div class="form-group"><label for="c-name">Your Name</label><input type="text" id="c-name" placeholder="Juan dela Cruz"></div>
        <div class="form-group"><label for="c-email">Email</label><input type="email" id="c-email" placeholder="juan@email.com"></div>
        <div class="form-group"><label for="c-category">Inquiry Category</label>
          <select id="c-category">
            <option value="Training Inquiry">Training Inquiry</option>
            <option value="Seminar Registration">Seminar Registration</option>
            <option value="E-Learning Support">E-Learning Support</option>
            <option value="Certificate Concern">Certificate Concern</option>
            <option value="Technical Support">Technical Support</option>
            <option value="General Inquiry">General Inquiry</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group"><label for="c-subj">Subject</label><input type="text" id="c-subj" placeholder="How can we help?"></div>
        <div class="form-group"><label for="c-msg">Message</label><textarea id="c-msg" rows="5" placeholder="Your message..."></textarea></div>
        <div class="form-group" style="display:none" aria-hidden="true"><label for="c-website">Leave this field empty</label><input type="text" id="c-website" tabindex="-1" autocomplete="off"></div>
        <div id="c-status" style="display:none;font-size:.85rem;font-weight:600;padding:10px 12px;border-radius:8px;margin-bottom:4px"></div>
        <button class="btn-auth" id="c-send-btn" onclick="sendContact()"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
      </div>
    </div>
  </div>
  <div class="faq-section">
    <h2 class="faq-title">Frequently Asked Questions</h2>
    <div class="faq-list">
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>How can I register for a seminar?</span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="faq-answer">Open the <strong>Seminars</strong> section, choose a seminar card, and click <strong>Enroll Now</strong>. Complete the quick self-assessment, then confirm enrollment to start learning.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>How can I access E-Learning modules?</span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="faq-answer">After enrolling in a seminar, go to <strong>Continue Learning</strong> from your Dashboard or the seminar card. The Modules, Activities, Videos, and Quiz tabs contain your learning materials.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>How can I check my training progress?</span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="faq-answer">Your progress appears on the <strong>Dashboard</strong> under My Seminar, showing completed modules and quiz status. Each seminar card also displays a progress bar.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>How can I request my certificate?</span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="faq-answer">Certificates unlock after you complete all modules and pass the seminar quiz with at least 80%. Open the seminar and click <strong>Get Certificate</strong> to view and print it.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>What should I do if I experience technical problems?</span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="faq-answer">Send us a message using the form above and select <strong>Technical Support</strong> as the category. Include your email and a description of the issue so we can assist you quickly.</div>
      </div>
    </div>
  </div>
</div>
<!-- MODALS -->
<div class="overlay" id="loginModal" onclick="overlayClose(event,'loginModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2><i class="fa-solid fa-right-to-bracket"></i> Welcome Back</h2><button class="close-btn" onclick="closeModal('loginModal')">×</button></div>
    <div class="mbody">
      <form class="auth-form" id="loginForm" onsubmit="event.preventDefault(); doLogin();">
        <div class="form-group"><label for="l-email">Email Address</label><input type="email" id="l-email" placeholder="juan@school.edu.ph"></div>
        <div class="form-group"><label for="l-pass">Password</label><input type="password" id="l-pass" placeholder="Your password" autocomplete="current-password"></div>
        <div id="login-error" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:.85rem;color:#b91c1c"></div>
        <button class="btn-auth" type="button" onclick="doLogin()"><i class="fa-solid fa-right-to-bracket"></i> Login</button>
        <p class="auth-switch">No account? <a onclick="closeModal('loginModal');go('register')">Register here</a></p>
      </form>
    </div>
  </div>
</div>
<div class="overlay" id="semModal" onclick="overlayClose(event,'semModal')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="sem-modal-title"><i class="fa-solid fa-book"></i> Seminar</h2><button class="close-btn" onclick="closeModal('semModal')">×</button></div>
    <div class="mbody" id="sem-modal-body"></div>
  </div>
</div>
<div class="overlay" id="awModal" onclick="overlayClose(event,'awModal')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="aw-modal-title"><i class="fa-solid fa-lightbulb"></i> Awareness Guide</h2><button class="close-btn" onclick="closeModal('awModal')">×</button></div>
    <div class="mbody aw-content" id="aw-modal-body"></div>
  </div>
</div>
<div class="overlay" id="preModal" onclick="overlayClose(event,'preModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2><i class="fa-solid fa-clipboard-check"></i> Pre-Assessment</h2><button class="close-btn" onclick="closeModal('preModal')">×</button></div>
    <div class="mbody" id="pre-modal-body"></div>
  </div>
</div>
<div class="overlay" id="quizModal" onclick="overlayClose(event,'quizModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="quiz-title"><i class="fa-solid fa-pen-to-square"></i> Quiz</h2><button class="close-btn" onclick="closeModal('quizModal')">×</button></div>
    <div class="mbody" id="quiz-body"></div>
  </div>
</div>
<div class="overlay" id="eventModal" onclick="overlayClose(event,'eventModal')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="event-modal-title"><i class="fa-solid fa-video"></i> Live Event</h2><button class="close-btn" onclick="closeModal('eventModal')">×</button></div>
    <div class="mbody" id="event-modal-body"></div>
  </div>
</div>
<div class="overlay" id="eventRegModal" onclick="overlayClose(event,'eventRegModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="event-reg-title"><i class="fa-solid fa-user-plus"></i> Event Registration</h2><button class="close-btn" onclick="closeModal('eventRegModal')">×</button></div>
    <div class="mbody">
      <p id="event-reg-subtitle" style="font-size:.88rem;color:var(--muted);margin-bottom:20px"></p>
      <div class="auth-form">
        <div class="form-row">
          <div class="form-group"><label for="er-fname">First Name</label><input type="text" id="er-fname" placeholder="Juan"></div>
          <div class="form-group"><label for="er-lname">Last Name</label><input type="text" id="er-lname" placeholder="dela Cruz"></div>
        </div>
        <div class="form-group"><label for="er-email">Email Address</label><input type="email" id="er-email" placeholder="juan@school.edu.ph"></div>
        <div class="form-group"><label for="er-phone">Phone Number</label><input type="tel" id="er-phone" placeholder="09XX XXX XXXX"></div>
        <div id="er-error" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:.85rem;color:#b91c1c"></div>
        <button class="btn-auth" id="er-submit-btn" onclick="submitEventRegistration()"><i class="fa-solid fa-user-plus"></i> Register Now</button>
      </div>
    </div>
  </div>
</div>
<div class="overlay" id="assessModal" onclick="overlayClose(event,'assessModal')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div class="mhead"><h2 id="assess-modal-title"><i class="fa-solid fa-clipboard-check"></i> Teacher Readiness Assessment</h2><button class="close-btn" onclick="closeModal('assessModal')">×</button></div>
    <div class="mbody" id="assess-modal-body"></div>
  </div>
</div>
<div class="overlay" id="profileEditModal" onclick="overlayClose(event,'profileEditModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2><i class="fa-solid fa-user-pen"></i> Edit Profile</h2><button class="close-btn" onclick="closeModal('profileEditModal')">×</button></div>
    <div class="mbody">
      <div style="text-align:center;margin-bottom:20px">
        <div class="profile-avatar-lg" id="pe-avatar-preview" style="cursor:pointer" onclick="document.getElementById('pe-photo-input').click()">JD</div>
        <input type="file" id="pe-photo-input" accept="image/*" style="display:none" onchange="handlePhotoUpload(event)">
        <button onclick="document.getElementById('pe-photo-input').click()" style="background:var(--bg);color:var(--blue);padding:8px 16px;border-radius:8px;font-size:.82rem;font-weight:700;border:2px solid var(--border);cursor:pointer"><i class="fa-solid fa-camera"></i> Change Photo</button>
      </div>
      <div class="auth-form">
        <div class="form-group"><label for="pe-name">Full Name</label><input type="text" id="pe-name" placeholder="Juan dela Cruz"></div>
        <div class="form-group"><label for="pe-email">Email Address</label><input type="email" id="pe-email" placeholder="juan@school.edu.ph"></div>
        <div class="form-group"><label for="pe-contact">Contact Number</label><input type="tel" id="pe-contact" placeholder="09XX XXX XXXX"></div>
        <div class="form-group" style="margin-bottom:6px">
          <label>Institution / School</label>
          <p style="font-size:.85rem;color:var(--muted);padding:12px 16px;background:var(--bg);border-radius:10px;border:2px solid var(--border)" id="pe-school-view">—</p>
        </div>
        <div class="form-group">
          <label>Teaching Position</label>
          <p style="font-size:.85rem;color:var(--muted);padding:12px 16px;background:var(--bg);border-radius:10px;border:2px solid var(--border)" id="pe-role-view">Not set</p>
        </div>
        <div id="pe-error" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:.85rem;color:#b91c1c"></div>
        <button class="btn-auth" onclick="saveProfileEdits()"><i class="fa-solid fa-check"></i> Save Changes</button>
      </div>
    </div>
  </div>
</div>
<div class="overlay" id="passwordModal" onclick="overlayClose(event,'passwordModal')">
  <div class="modal-box sm" onclick="event.stopPropagation()">
    <div class="mhead"><h2><i class="fa-solid fa-lock"></i> Change Password</h2><button class="close-btn" onclick="closeModal('passwordModal')">×</button></div>
    <div class="mbody">
      <form class="auth-form" id="pwForm" onsubmit="event.preventDefault(); submitChangePassword();">
        <div class="form-group"><label for="pw-current">Current Password</label><input type="password" id="pw-current" placeholder="Enter current password" autocomplete="current-password"></div>
        <div class="form-group"><label for="pw-new">New Password</label><input type="password" id="pw-new" placeholder="At least 6 characters" autocomplete="new-password"></div>
        <div class="form-group"><label for="pw-confirm">Confirm New Password</label><input type="password" id="pw-confirm" placeholder="Re-enter new password" autocomplete="new-password"></div>
        <div id="pw-error" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:.85rem;color:#b91c1c"></div>
        <button class="btn-auth" type="button" onclick="submitChangePassword()"><i class="fa-solid fa-key"></i> Update Password</button>
      </form>
    </div>
  </div>
</div>
<div class="toast" id="toast"><i class="fa-solid fa-check-circle"></i> <span id="toast-msg"></span></div>
<footer>
  <div class="footer-inner">
    <div class="footer-brand"><div class="logo" style="color:#fff;font-size:1.2rem"><i class="fa-solid fa-graduation-cap" style="color:var(--yellow)"></i> IncluEd</div><p>Supporting teachers. Empowering all students. Building a truly inclusive Philippines.</p></div>
    <div><h4>Quick Links</h4><ul><li><a onclick="go('home')">Home</a></li><li><a onclick="go('awareness')">Awareness</a></li><li><a onclick="go('seminars')">Seminars</a></li><li><a onclick="go('events')">Live Events</a></li><li><a onclick="go('assessment')">Readiness Assessment</a></li><li><a onclick="go('about')">About Us</a></li></ul></div>
    <div><h4>Resources</h4><ul><li><a onclick="go('contact')">Contact Us</a></li><li><a onclick="go('register')">Register</a></li><li><a>DepEd Guidelines</a></li></ul></div>
    <div><h4>Contact</h4><p style="font-size:.82rem;opacity:.7"><i class="fa-solid fa-envelope"></i> support@inclued.edu.ph</p><p style="font-size:.82rem;opacity:.7;margin-top:6px"><i class="fa-solid fa-location-dot"></i> DepEd, Pasig City, Philippines</p><div style="display:flex;gap:10px;margin-top:16px"><div style="width:38px;height:38px;border-radius:10px;background:#1877F2;display:flex;align-items:center;justify-content:center"><i class="fa-brands fa-facebook-f" style="color:#fff;font-size:1rem"></i></div><div style="width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#f09433,#dc2743,#bc1888);display:flex;align-items:center;justify-content:center"><i class="fa-brands fa-instagram" style="color:#fff;font-size:1rem"></i></div></div></div>
  </div>
  <div class="footer-copy">© 2026 IncluEd. All rights reserved. Developed for Philippine Inclusive Education.</div>
</footer>
<script src="js/app.js"></script>
</body>
</html>
