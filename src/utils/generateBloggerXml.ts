import { SiteSettings } from '../types';

function escapeXml(unsafe: string = ''): string {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateBloggerXml(settings: SiteSettings): string {
  const titleParts = (settings.siteTitle || 'Desi movie').trim().split(' ');
  const firstWord = escapeXml(titleParts[0] || 'Desi');
  const restWords = escapeXml(titleParts.slice(1).join(' ') || 'movie');
  const ad1 = settings.adLink1 || settings.defaultAdUrl || 'https://www.google.com';
  const ad2 = settings.adLink2 || 'https://www.bing.com';
  const ad3 = settings.adLink3 || 'https://www.youtube.com';
  const thumbnailPlayAd = settings.thumbnailPlayAdLink || ad1;
  const nativeBannerTitle = escapeXml(settings.nativeBannerAdTitle || '🔥 Premium HD Player Sponsor (Native Banner)');
  const nativeBannerDesc = escapeXml(settings.nativeBannerAdDesc || 'এখানে ক্লিক করে স্পন্সর সাইটে ভিজিট করুন!');
  const nativeBannerImage = escapeXml(settings.nativeBannerAdImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop');
  const nativeBannerLink = settings.nativeBannerAdLink || ad1;
  const popunderAd = settings.popunderAdLink || ad1;
  const socialBarAd = settings.socialBarAdLink || ad2;

  const tagline = escapeXml(settings.tagline || 'TRENDING VIRAL MOVIES');
  const marqueeText = escapeXml(settings.marqueeText || '১ পয়সা দিবেন না, ধন্যবাদ..!');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:version='2' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
  <meta charset='utf-8'/>
  <meta content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no' name='viewport'/>
  <title><data:blog.pageTitle/></title>
  <b:include data='blog' name='all-head-content'/>

  <!-- Font Awesome Icons & Google Fonts -->
  <link href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' rel='stylesheet'/>
  <link href='https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&amp;display=swap' rel='stylesheet'/>

  <b:skin><![CDATA[
    /* ------------------------------------------------------------------------
       DESI MOVIE ALL-IN-ONE BLOGGER THEME (WITH EMBEDDED ADMIN PANEL)
    ------------------------------------------------------------------------ */
    :root {
      --bg-dark: #0a0a0c;
      --card-bg: #121318;
      --primary-red: #ff0033;
      --primary-green: #10b981;
      --text-white: #ffffff;
      --text-muted: #9ca3af;
      --border-color: #27272a;
      --accent-clock: #d8b4fe;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Poppins', sans-serif;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      background-color: var(--bg-dark);
      color: var(--text-white);
      line-height: 1.5;
      padding-bottom: 80px;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    .top-clock-bar {
      background-color: #000000;
      color: var(--accent-clock);
      text-align: center;
      padding: 6px 10px;
      font-size: 13px;
      font-weight: 700;
      border-bottom: 1px solid #1f1f23;
    }

    .main-header {
      background: #0d0d10;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #1e1e24;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .brand-title {
      color: #ffffff;
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      line-height: 1.1;
    }

    .brand-title span {
      color: var(--primary-red);
    }

    .brand-tagline {
      color: var(--primary-red);
      font-size: 11px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .btn-admin-trigger {
      background: linear-gradient(135deg, #ff0033, #dc2626);
      color: #ffffff;
      border: none;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 2px 10px rgba(255, 0, 51, 0.4);
    }

    .marquee-container {
      margin: 12px 14px;
      border: 1.5px solid var(--primary-red);
      border-radius: 10px;
      padding: 8px 12px;
      background: rgba(255, 0, 51, 0.05);
      overflow: hidden;
      display: flex;
      align-items: center;
    }

    .marquee-text {
      color: #ffffff;
      font-weight: 600;
      font-size: 14px;
      white-space: nowrap;
      animation: marquee 12s linear infinite;
    }

    @keyframes marquee {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }

    .section-title-box {
      padding: 10px 14px 4px 14px;
    }

    .section-main-heading {
      font-size: 20px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 8px;
    }

    .section-header-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #141418;
      border-left: 3px solid var(--primary-red);
      border-radius: 4px;
      padding: 6px 12px;
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 12px;
      width: 100%;
      border: 1px solid #23232a;
      border-left: 3px solid var(--primary-red);
    }

    .video-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      padding: 0 14px;
    }

    .video-item-card {
      background: var(--card-bg);
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #22232a;
      display: flex;
      flex-direction: column;
      cursor: pointer;
    }

    .thumbnail-box {
      position: relative;
      width: 100%;
      aspect-ratio: 9 / 12;
      background: #1a1a20;
      overflow: hidden;
      display: block;
    }

    .thumbnail-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .play-overlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 44px;
      height: 44px;
      background: rgba(0, 0, 0, 0.7);
      border: 2px solid #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 18px;
    }

    .card-footer-info {
      padding: 8px 10px 10px 10px;
      background: #101115;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .video-card-title {
      font-size: 11px;
      font-weight: 700;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .btn-download-watch {
      background: var(--primary-red);
      color: #ffffff;
      text-align: center;
      padding: 8px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: none;
      cursor: pointer;
      width: 100%;
    }

    /* Single Post Detail View */
    .video-detail-container {
      padding: 14px;
      max-width: 600px;
      margin: 0 auto;
    }

    .player-frame-wrapper {
      position: relative;
      width: 100%;
      aspect-ratio: 9 / 12;
      background: #000;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid #282830;
      margin-bottom: 16px;
      cursor: pointer;
    }

    .big-red-download-btn {
      background: linear-gradient(135deg, #ff0033 0%, #dc2626 100%);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 14px;
      border-radius: 25px;
      font-size: 15px;
      font-weight: 800;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(255, 0, 51, 0.4);
      margin-bottom: 12px;
    }

    .green-video-btn-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .green-video-btn {
      background: #10b981;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 12px 18px;
      border-radius: 25px;
      font-size: 14px;
      font-weight: 700;
      border: none;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(16, 185, 129, 0.3);
    }

    /* Embedded Admin Modal Overlay */
    .modal-backdrop {
      display: none;
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(5px);
      z-index: 9999;
      justify-content: center;
      align-items: center;
      padding: 15px;
    }

    .modal-box {
      background: #111218;
      border: 1px solid #2a2b38;
      border-radius: 16px;
      width: 100%;
      max-width: 520px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 20px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.8);
      position: relative;
    }

    .close-modal-btn {
      position: absolute;
      top: 15px; right: 15px;
      background: #232430; color: #fff;
      border: none; width: 30px; height: 30px;
      border-radius: 50%; font-weight: bold;
      cursor: pointer;
    }

    .admin-form-group {
      margin-bottom: 14px;
    }

    .admin-form-group label {
      display: block; font-size: 12px; font-weight: bold;
      color: #ccc; margin-bottom: 6px;
    }

    .admin-form-group input, .admin-form-group select {
      width: 100%; background: #08090c; border: 1px solid #2d2e3e;
      border-radius: 10px; padding: 10px; color: #fff; font-size: 13px;
      outline: none;
    }

    .admin-btn-primary {
      width: 100%; background: #10b981; color: #fff; border: none;
      padding: 12px; border-radius: 12px; font-weight: bold; font-size: 14px;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
    }

    .admin-nav-tabs {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 16px;
    }

    .admin-tab-btn {
      background: #181924; border: 1px solid #282938; color: #999;
      padding: 8px 4px; border-radius: 8px; font-size: 11px; font-weight: bold;
      cursor: pointer; text-align: center;
    }

    .admin-tab-btn.active {
      background: #ff0033; color: #fff; border-color: #ff3355;
    }
  ]]></b:skin>
</head>
<body>

  <!-- Live Clock Bar -->
  <div class='top-clock-bar' id='live-clock'>
    Realtime Date &amp; Time
  </div>

  <!-- Main Header with integrated Admin Trigger -->
  <header class='main-header'>
    <div class='brand-logo'>
      <a href='/' onclick='showHomePage(); return false;'>
        <div class='brand-title' id='site-title-disp'>${firstWord} <span>${restWords}</span></div>
        <div class='brand-tagline' id='site-tagline-disp'><i class='fa-solid fa-fire'></i> ${tagline} <i class='fa-solid fa-fire'></i></div>
      </a>
    </div>

    <!-- Admin Panel Trigger Button -->
    <button class='btn-admin-trigger' onclick='openAdminModal()' type='button'>
      <i class='fa-solid fa-user-shield'></i> <span>এডমিন প্যানেল</span>
    </button>
  </header>

  <!-- Marquee Announcement -->
  <div class='marquee-container'>
    <div class='marquee-text' id='site-marquee-disp'>
      ${marqueeText}
    </div>
  </div>

  <!-- Main Feed Container -->
  <main id='public-main-content'>
    <div class='section-title-box'>
      <h1 class='section-main-heading'>Trending videos</h1>
      <div class='section-header-pill'>
        <i class='fa-solid fa-fire' style='color: #ff0033;'></i> Trending Videos
      </div>
    </div>

    <!-- Dynamic Video Grid (Shows videos uploaded from Admin) -->
    <div class='video-grid' id='dynamic-video-grid'>
      <!-- Default initial items or dynamically populated -->
    </div>
  </main>

  <!-- Detail Video Modal / View -->
  <div id='video-detail-view' style='display: none;'>
    <div class='video-detail-container'>
      <button onclick='showHomePage()' style='background:#222330; color:#fff; border:none; padding:6px 14px; border-radius:15px; font-size:12px; font-weight:bold; margin-bottom:12px; cursor:pointer;'>
        <i class='fa-solid fa-arrow-left'></i> হোমে ফিরে যান
      </button>

      <div class='player-frame-wrapper' id='player-box' onclick='handleThumbnailPlayClick()'>
        <img id='detail-cover-img' src='https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&amp;w=800' style='width:100%; height:100%; object-fit:cover;' alt='Video Cover'/>
        <div class='play-overlay' style='width:60px; height:60px; font-size:24px;'>
          <i class='fa-solid fa-play'></i>
        </div>
      </div>

      <h3 id='detail-title' style='color:#fff; font-size:16px; margin-bottom:14px; font-weight:800;'></h3>

      <!-- Main Red Download Button -->
      <button class='big-red-download-btn' onclick='handleMediaClick()' type='button'>
        <i class='fa-solid fa-cloud-arrow-down'></i> Download Video
      </button>

      <!-- 3 Green Video Buttons -->
      <div class='green-video-btn-stack'>
        <button class='green-video-btn' onclick='handleRealVideoClick(1)' type='button'><span><i class='fa-solid fa-circle-play'></i> Video 1</span></button>
        <button class='green-video-btn' onclick='handleRealVideoClick(2)' type='button'><span><i class='fa-solid fa-circle-play'></i> Video 2</span></button>
        <button class='green-video-btn' onclick='handleRealVideoClick(3)' type='button'><span><i class='fa-solid fa-circle-play'></i> Video 3</span></button>
      </div>

      <!-- Native Banner Ad -->
      <div onclick='handleNativeBannerClick()' style='background: #13141f; border: 1px solid #f59e0b; border-radius: 14px; padding: 12px; margin-top: 16px; cursor: pointer;'>
        <div style='display: flex; justify-content: space-between; font-size: 10px; color: #f59e0b; margin-bottom: 8px; font-weight: 800;'>
          <span style='background: rgba(245, 158, 11, 0.2); padding: 2px 8px; border-radius: 4px;'>🔥 Native Banner Ad (Sponsor)</span>
          <span style='color: #888;'>Ad &#x2197;</span>
        </div>
        <div style='display: flex; gap: 10px; align-items: center;'>
          <img src='${nativeBannerImage}' style='width: 70px; height: 70px; object-fit: cover; border-radius: 10px; flex-shrink: 0;' alt='Native Ad'/>
          <div>
            <h4 style='font-size: 12px; color: #ffffff; margin: 0 0 4px 0; font-weight: 800;'>${nativeBannerTitle}</h4>
            <p style='font-size: 11px; color: #cccccc; margin: 0; line-height: 1.3;'>${nativeBannerDesc}</p>
            <span style='display: inline-block; margin-top: 6px; font-size: 10px; background: #f59e0b; color: #000000; font-weight: 800; padding: 2px 8px; border-radius: 10px;'>Visit Sponsor Link</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- EMBEDDED SECURE ADMIN PANEL MODAL -->
  <div class='modal-backdrop' id='adminModal'>
    <div class='modal-box'>
      <button class='close-modal-btn' onclick='closeAdminModal()'>&times;</button>

      <!-- AUTH FORM (IF NOT LOGGED IN) -->
      <div id='adminAuthSec'>
        <div style='text-align:center; margin-bottom:15px;'>
          <div style='width:46px; height:46px; background:rgba(255,0,51,0.15); color:#ff0033; border:1px solid #ff0033; border-radius:12px; display:inline-flex; align-items:center; justify-content:center; font-size:20px; margin-bottom:8px;'>
            <i class='fa-solid fa-lock'></i>
          </div>
          <h2 id='authTitleText' style='color:#fff; font-size:16px;'>এডমিন প্যানেল লগইন</h2>
          <p id='authSubText' style='color:#888; font-size:11px; margin-top:4px;'>আপনার নিজস্ব জিমেইল ও পাসওয়ার্ড প্রদান করুন:</p>
        </div>

        <form onsubmit='handleAdminAuth(event)'>
          <div class='admin-form-group'>
            <label><i class='fa-solid fa-envelope'></i> এডমিন জিমেইল (Gmail)</label>
            <input type='email' id='modalEmailInput' placeholder='যেমন: admin@gmail.com' required='required'/>
          </div>
          <div class='admin-form-group'>
            <label><i class='fa-solid fa-key'></i> এডমিন পাসওয়ার্ড (Password)</label>
            <input type='password' id='modalPassInput' placeholder='আপনার গোপন পাসওয়ার্ড' required='required'/>
          </div>
          <div id='authError' style='color:#ff0033; font-size:11px; font-weight:bold; margin-bottom:10px; display:none;'></div>
          <button type='submit' id='authSubmitBtn' class='admin-btn-primary' style='background:#ff0033;'>
            <i class='fa-solid fa-shield-halved'></i> <span id='authBtnText'>লগইন করুন</span>
          </button>
        </form>
      </div>

      <!-- LOGGED IN ADMIN DASHBOARD -->
      <div id='adminDashboardSec' style='display:none;'>
        <div style='display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;'>
          <span style='font-size:11px; background:rgba(16,185,129,0.2); color:#10b981; border:1px solid #10b981; padding:2px 8px; border-radius:10px; font-weight:bold;' id='activeAdminEmail'></span>
          <button onclick='handleAdminLogout()' style='background:#dc2626; color:#fff; border:none; padding:3px 8px; border-radius:6px; font-size:10px; font-weight:bold; cursor:pointer;'>লগআউট</button>
        </div>

        <div class='admin-nav-tabs'>
          <button class='admin-tab-btn active' id='atab-upload' onclick='switchAdminTab("upload")'>ভিডিও আপলোড</button>
          <button class='admin-tab-btn' id='atab-ads' onclick='switchAdminTab("ads")'>৩টি এড লিংক</button>
          <button class='admin-tab-btn' id='atab-settings' onclick='switchAdminTab("settings")'>সাইট ইনফো</button>
          <button class='admin-tab-btn' id='atab-list' onclick='switchAdminTab("list")'>ভিডিও তালিকা</button>
        </div>

        <!-- TAB 1: UPLOAD VIDEO -->
        <div id='asec-upload'>
          <h4 style='color:#fff; font-size:13px; margin-bottom:12px;'><i class='fa-solid fa-plus-circle' style='color:#10b981;'></i> নতুন ভিডিও প্রকাশ করুন</h4>
          <form onsubmit='createVideoPost(event)'>
            <div class='admin-form-group'>
              <label>ভিডিও টাইটেল</label>
              <input type='text' id='postTitleInput' placeholder='যেমন: Viral Video 2026' required='required'/>
            </div>
            <div class='admin-form-group'>
              <label>কভার ছবির URL</label>
              <input type='text' id='postImgInput' placeholder='https://...' required='required'/>
            </div>
            <div class='admin-form-group'>
              <label>MP4 ভিডিও URL</label>
              <input type='text' id='postVideoInput' placeholder='https://...' required='required'/>
            </div>
            <div class='admin-form-group'>
              <label>কোন বাটনে আসল ভিডিও থাকবে?</label>
              <select id='postRealServer'>
                <option value='0'>Video 1</option>
                <option value='1'>Video 2</option>
                <option value='2'>Video 3</option>
              </select>
            </div>
            <button type='submit' class='admin-btn-primary'><i class='fa-solid fa-paper-plane'></i> লাইভ ওয়েবসাইটে প্রকাশ করুন</button>
          </form>
        </div>

        <!-- TAB 2: ADS -->
        <div id='asec-ads' style='display:none;'>
          <h4 style='color:#fff; font-size:13px; margin-bottom:12px;'><i class='fa-solid fa-link' style='color:#f59e0b;'></i> ৩টি এড লিংক সেটিং</h4>
          <form onsubmit='saveAdSettings(event)'>
            <div class='admin-form-group'>
              <label>১ম ক্লিক এড (1st Click Ad)</label>
              <input type='text' id='ad1Input' value='${ad1}'/>
            </div>
            <div class='admin-form-group'>
              <label>২য় ক্লিক এড (2nd Click Ad)</label>
              <input type='text' id='ad2Input' value='${ad2}'/>
            </div>
            <div class='admin-form-group'>
              <label>৩য় ক্লিক এড (3rd Click Ad)</label>
              <input type='text' id='ad3Input' value='${ad3}'/>
            </div>
            <button type='submit' class='admin-btn-primary' style='background:#f59e0b; color:#000;'>সেভ করুন</button>
          </form>
        </div>

        <!-- TAB 3: SETTINGS -->
        <div id='asec-settings' style='display:none;'>
          <h4 style='color:#fff; font-size:13px; margin-bottom:12px;'><i class='fa-solid fa-sliders'></i> ওয়েবসাইট টেক্সট</h4>
          <form onsubmit='saveSiteInfo(event)'>
            <div class='admin-form-group'>
              <label>সাইট টাইটেল</label>
              <input type='text' id='siteTitleInput' value='${firstWord} ${restWords}'/>
            </div>
            <div class='admin-form-group'>
              <label>ট্যাগলাইন</label>
              <input type='text' id='siteTaglineInput' value='${tagline}'/>
            </div>
            <div class='admin-form-group'>
              <label>নোটিশ টেক্সট (Marquee)</label>
              <input type='text' id='siteMarqueeInput' value='${marqueeText}'/>
            </div>
            <button type='submit' class='admin-btn-primary' style='background:#3b82f6;'>সেভ করুন</button>
          </form>
        </div>

        <!-- TAB 4: LIST -->
        <div id='asec-list' style='display:none;'>
          <h4 style='color:#fff; font-size:13px; margin-bottom:12px;'><i class='fa-solid fa-film'></i> ভিডিও তালিকা</h4>
          <div id='adminPostsList' style='display:flex; flex-direction:column; gap:8px;'>
            <p style='color:#888; font-size:12px;'>কোনো ভিডিও পাওয়া যায়নি।</p>
          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- SCRIPT ENGINE -->
  <script type='text/javascript'>
    //<![CDATA[
    var clickCounter = 0;
    var currentPost = null;

    var ad1 = localStorage.getItem('desi_ad1') || "${ad1}";
    var ad2 = localStorage.getItem('desi_ad2') || "${ad2}";
    var ad3 = localStorage.getItem('desi_ad3') || "${ad3}";
    var thumbnailPlayAd = "${thumbnailPlayAd}";
    var nativeBannerLink = "${nativeBannerLink}";
    var socialBarAd = "${socialBarAd}";

    function updateClock() {
      var now = new Date();
      var clockEl = document.getElementById('live-clock');
      if (clockEl) {
        clockEl.innerText = now.toLocaleString('en-US');
      }
    }
    setInterval(updateClock, 1000);
    updateClock();

    function renderPublicVideos() {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      var grid = document.getElementById('dynamic-video-grid');
      if (!grid) return;

      if (posts.length === 0) {
        // Fallback default sample post if empty
        posts = [{
          id: 'sample-1',
          title: 'Special Viral Clip 2026',
          thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          realVideoIndex: 0
        }];
      }

      var html = '';
      posts.forEach(function(p, idx) {
        html += '<div class="video-item-card" onclick="openVideoDetail(' + idx + ')">';
        html += '<div class="thumbnail-box">';
        html += '<img src="' + (p.thumbnail || 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800') + '" alt="Cover"/>';
        html += '<div class="play-overlay"><i class="fa-solid fa-play"></i></div>';
        html += '</div>';
        html += '<div class="card-footer-info">';
        html += '<div class="video-card-title">' + (p.title || 'Viral Video') + '</div>';
        html += '<button class="btn-download-watch" type="button"><i class="fa-solid fa-play"></i> DOWNLOAD / WATCH</button>';
        html += '</div></div>';
      });

      grid.innerHTML = html;
    }

    function openVideoDetail(index) {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      if (posts.length === 0) {
        posts = [{
          id: 'sample-1',
          title: 'Special Viral Clip 2026',
          thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          realVideoIndex: 0
        }];
      }
      currentPost = posts[index] || posts[0];
      clickCounter = 0;

      document.getElementById('detail-cover-img').src = currentPost.thumbnail;
      document.getElementById('detail-title').innerText = currentPost.title;

      document.getElementById('public-main-content').style.display = 'none';
      document.getElementById('video-detail-view').style.display = 'block';
      window.scrollTo(0,0);
    }

    function showHomePage() {
      document.getElementById('video-detail-view').style.display = 'none';
      document.getElementById('public-main-content').style.display = 'block';
    }

    function openAdminModal() {
      var modal = document.getElementById('adminModal');
      modal.style.display = 'flex';

      var savedEmail = localStorage.getItem('desi_admin_email');
      var savedPass = localStorage.getItem('desi_admin_pass');

      if (!savedEmail || !savedPass) {
        document.getElementById('authTitleText').innerText = "এডমিন অ্যাকাউন্ট সেটআপ";
        document.getElementById('authSubText').innerText = "আপনার একটি গোপন জিমেইল ও পাসওয়ার্ড সেট করুন:";
        document.getElementById('authBtnText').innerText = "অ্যাকাউন্ট তৈরি করুন";
      } else if (sessionStorage.getItem('desi_logged') === 'true') {
        showAdminDashboard();
      } else {
        document.getElementById('authTitleText').innerText = "এডমিন প্যানেল লগইন";
        document.getElementById('authSubText').innerText = "আপনার জিমেইল ও পাসওয়ার্ড প্রদান করুন:";
        document.getElementById('authBtnText').innerText = "লগইন করুন";
      }
    }

    function closeAdminModal() {
      document.getElementById('adminModal').style.display = 'none';
    }

    function handleAdminAuth(e) {
      e.preventDefault();
      var em = document.getElementById('modalEmailInput').value.trim();
      var pw = document.getElementById('modalPassInput').value.trim();
      var savedEmail = localStorage.getItem('desi_admin_email');
      var savedPass = localStorage.getItem('desi_admin_pass');

      if (!savedEmail || !savedPass) {
        localStorage.setItem('desi_admin_email', em);
        localStorage.setItem('desi_admin_pass', pw);
        sessionStorage.setItem('desi_logged', 'true');
        showAdminDashboard();
      } else if (em === savedEmail && pw === savedPass) {
        sessionStorage.setItem('desi_logged', 'true');
        showAdminDashboard();
      } else {
        var err = document.getElementById('authError');
        err.innerText = "❌ ভুল জিমেইল বা পাসওয়ার্ড!";
        err.style.display = "block";
      }
    }

    function showAdminDashboard() {
      document.getElementById('adminAuthSec').style.display = 'none';
      document.getElementById('adminDashboardSec').style.display = 'block';
      document.getElementById('activeAdminEmail').innerText = localStorage.getItem('desi_admin_email');
      renderAdminPostsList();
    }

    function handleAdminLogout() {
      sessionStorage.removeItem('desi_logged');
      document.getElementById('adminDashboardSec').style.display = 'none';
      document.getElementById('adminAuthSec').style.display = 'block';
    }

    function switchAdminTab(name) {
      ['upload','ads','settings','list'].forEach(function(t){
        document.getElementById('asec-' + t).style.display = (t === name) ? 'block' : 'none';
        document.getElementById('atab-' + t).classList.toggle('active', t === name);
      });
    }

    function createVideoPost(e) {
      e.preventDefault();
      var title = document.getElementById('postTitleInput').value;
      var img = document.getElementById('postImgInput').value;
      var video = document.getElementById('postVideoInput').value;
      var realIdx = parseInt(document.getElementById('postRealServer').value);

      var newPost = {
        id: 'post-' + Date.now(),
        title: title,
        thumbnail: img,
        videoUrl: video,
        realVideoIndex: realIdx
      };

      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      posts.unshift(newPost);
      localStorage.setItem('desi_posts', JSON.stringify(posts));

      alert('✅ নতুন ভিডিও প্রকাশ করা হয়েছে!');
      document.getElementById('postTitleInput').value = '';
      document.getElementById('postImgInput').value = '';
      document.getElementById('postVideoInput').value = '';

      renderPublicVideos();
      renderAdminPostsList();
      closeAdminModal();
    }

    function saveAdSettings(e) {
      e.preventDefault();
      ad1 = document.getElementById('ad1Input').value;
      ad2 = document.getElementById('ad2Input').value;
      ad3 = document.getElementById('ad3Input').value;

      localStorage.setItem('desi_ad1', ad1);
      localStorage.setItem('desi_ad2', ad2);
      localStorage.setItem('desi_ad3', ad3);

      alert('✅ এড সেটিংস আপডেট হয়েছে!');
      closeAdminModal();
    }

    function saveSiteInfo(e) {
      e.preventDefault();
      var title = document.getElementById('siteTitleInput').value;
      var tag = document.getElementById('siteTaglineInput').value;
      var marq = document.getElementById('siteMarqueeInput').value;

      document.getElementById('site-title-disp').innerText = title;
      document.getElementById('site-tagline-disp').innerText = tag;
      document.getElementById('site-marquee-disp').innerText = marq;

      alert('✅ সাইট তথ্য আপডেট হয়েছে!');
      closeAdminModal();
    }

    function renderAdminPostsList() {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      var container = document.getElementById('adminPostsList');
      if (posts.length === 0) {
        container.innerHTML = '<p style="color:#888; font-size:12px;">কোনো ভিডিও নেই।</p>';
        return;
      }

      var html = '';
      posts.forEach(function(p, i) {
        html += '<div style="background:#08090c; padding:8px 10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center; font-size:12px; border:1px solid #222;">';
        html += '<span style="color:#fff;"><b>' + p.title + '</b></span>';
        html += '<button onclick="deleteVideoPost(' + i + ')" style="background:#dc2626; color:#fff; border:none; padding:2px 8px; border-radius:4px; font-size:10px; cursor:pointer;">মুছুন</button>';
        html += '</div>';
      });
      container.innerHTML = html;
    }

    function deleteVideoPost(index) {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      posts.splice(index, 1);
      localStorage.setItem('desi_posts', JSON.stringify(posts));
      renderAdminPostsList();
      renderPublicVideos();
    }

    function getAdUrlForClick(counter) {
      if (counter === 0) return ad1;
      if (counter === 1) return ad2;
      return ad3;
    }

    function handleThumbnailPlayClick() {
      if (clickCounter < 3) {
        var targetAd = getAdUrlForClick(clickCounter);
        clickCounter++;
        window.open(targetAd, '_blank');
        alert("📢 এডের পেজ চালিত হয়েছে (" + clickCounter + "/৩)। আসল ভিডিও দেখতে আরও " + (3 - clickCounter) + " বার চাপুন!");
      } else {
        alert("▶️ আসল ভিডিও লোড হচ্ছে...");
        if (currentPost && currentPost.videoUrl) {
          window.open(currentPost.videoUrl, '_blank');
        }
      }
    }

    function handleRealVideoClick(btnNum) {
      if (clickCounter < 3) {
        var targetAd = getAdUrlForClick(clickCounter);
        clickCounter++;
        window.open(targetAd, '_blank');
        alert("📢 এডের পেজ চালিত হয়েছে (" + clickCounter + "/৩)। আসল ভিডিও দেখতে আরও " + (3 - clickCounter) + " বার চাপুন!");
      } else {
        var realIndex = (currentPost && currentPost.realVideoIndex !== undefined) ? currentPost.realVideoIndex + 1 : 1;
        if (btnNum === realIndex) {
          alert("▶️ আসল ভিডিও লোড হচ্ছে!");
          if (currentPost && currentPost.videoUrl) {
            window.open(currentPost.videoUrl, '_blank');
          }
        } else {
          window.open(getAdUrlForClick(0), '_blank');
          alert("❌ ভুল ভিডিও সার্ভার! এটি এড বোতাম।");
        }
      }
    }

    function handleMediaClick() {
      handleRealVideoClick(1);
    }

    function handleNativeBannerClick() {
      window.open(nativeBannerLink, '_blank');
    }

    // Initial boot
    renderPublicVideos();
    //]]>
  </script>

</body>
</html>`;
}


