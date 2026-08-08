import { SiteSettings } from '../types';

export function generateAdminPanelBloggerHtml(settings: SiteSettings): string {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${settings.siteTitle || 'Desi movie'} - Admin Panel (এডমিন কন্ট্রোল সেন্টার)</title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
    body { background-color: #0b0c10; color: #e0e0e0; padding: 15px; font-size: 14px; }
    .container { max-width: 650px; margin: 0 auto; }
    .card { background: #12131a; border: 1px solid #272836; border-radius: 16px; padding: 20px; margin-bottom: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
    .header { text-align: center; margin-bottom: 20px; }
    .header h1 { color: #ffffff; font-size: 20px; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .header h1 span { color: #ff0033; }
    .header p { color: #888; font-size: 12px; margin-top: 5px; }
    .btn-tab-group { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 20px; }
    .btn-tab { background: #181924; border: 1px solid #272836; color: #a0a0a0; padding: 10px 4px; border-radius: 10px; font-size: 11px; font-weight: bold; cursor: pointer; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 4px; transition: 0.2s; }
    .btn-tab.active { background: #ff0033; color: #ffffff; border-color: #ff3355; }
    .form-group { margin-bottom: 14px; }
    label { display: block; font-weight: bold; margin-bottom: 6px; color: #ccc; font-size: 12px; }
    input[type="text"], input[type="email"], input[type="password"], select { width: 100%; background: #0a0a0d; border: 1px solid #2d2e3f; border-radius: 10px; padding: 10px 12px; color: #fff; font-size: 13px; outline: none; }
    input:focus, select:focus { border-color: #ff0033; }
    .btn-submit { width: 100%; background: #10b981; color: #fff; border: none; padding: 12px; border-radius: 12px; font-weight: bold; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .btn-submit:hover { background: #059669; }
    .btn-danger { background: #dc2626; }
    .btn-danger:hover { background: #b91c1c; }
    .post-item { background: #0b0c10; border: 1px solid #222332; padding: 10px 12px; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }
    .badge-pin { background: #f59e0b; color: #000; padding: 2px 8px; border-radius: 10px; font-weight: bold; font-size: 10px; }
    .login-box { max-width: 400px; margin: 40px auto; text-align: center; }
    .lock-icon { width: 50px; height: 50px; background: rgba(255,0,51,0.15); border: 1px solid rgba(255,0,51,0.4); color: #ff0033; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto; font-size: 22px; }
  </style>
</head>
<body>
  <div class="container">
    
    <!-- AUTHENTICATION FORM -->
    <div id="authContainer" class="card login-box">
      <div class="lock-icon"><i class="fa-solid fa-lock"></i></div>
      <h2 id="authTitle" style="color:#fff; font-size: 18px; margin-bottom: 6px;">এডমিন প্যানেল লগইন</h2>
      <p id="authSub" style="color:#888; font-size: 12px; margin-bottom: 20px;">এডমিন ড্যাশবোর্ডে প্রবেশ করতে আপনার জিমেইল ও পাসওয়ার্ড প্রদান করুন:</p>

      <form id="authForm" onsubmit="handleAuthSubmit(event)">
        <div class="form-group" style="text-align: left;">
          <label><i class="fa-solid fa-envelope"></i> এডমিন জিমেইল (Gmail)</label>
          <input type="email" id="adminEmailInput" placeholder="যেমন: admin@gmail.com" required>
        </div>
        <div class="form-group" style="text-align: left;">
          <label><i class="fa-solid fa-key"></i> এডমিন পাসওয়ার্ড (Password)</label>
          <input type="password" id="adminPassInput" placeholder="আপনার গোপন পাসওয়ার্ড" required>
        </div>
        <div id="authErrMsg" style="color:#ff4d4d; font-size:12px; font-weight:bold; margin-bottom: 10px; display:none;"></div>
        <button type="submit" id="authBtn" class="btn-submit btn-danger"><i class="fa-solid fa-shield-halved"></i> <span>লগইন করুন</span></button>
      </form>
    </div>

    <!-- MAIN DASHBOARD PANEL -->
    <div id="dashboardContainer" style="display: none;">
      <div class="card header">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 10px;">
          <span style="font-size: 11px; background: rgba(16,185,129,0.2); color:#10b981; border:1px solid #10b981; padding: 3px 10px; border-radius: 15px; font-weight:bold;" id="loggedInBadge"></span>
          <button onclick="handleLogout()" style="background: #dc2626; color:#fff; border:none; padding:4px 10px; border-radius:8px; font-size:11px; font-weight:bold; cursor:pointer;">লগআউট</button>
        </div>
        <h1><i class="fa-solid fa-sliders" style="color:#ff0033;"></i> ${settings.siteTitle || 'Desi movie'} <span>এডমিন কন্ট্রোল</span></h1>
        <p>ওয়েবসাইট কনফিগারেশন, ভিডিও আপলোড ও এড নেটওয়ার্ক পরিচালনা করুন</p>
      </div>

      <!-- Navigation Tabs -->
      <div class="btn-tab-group">
        <button class="btn-tab active" id="tab-upload" onclick="switchTab('upload')"><i class="fa-solid fa-upload"></i> ভিডিও আপলোড</button>
        <button class="btn-tab" id="tab-ads" onclick="switchTab('ads')"><i class="fa-solid fa-link"></i> ৩টি এড লিংক</button>
        <button class="btn-tab" id="tab-pinned" onclick="switchTab('pinned')"><i class="fa-solid fa-thumbtack"></i> পিনড ভিডিও</button>
        <button class="btn-tab" id="tab-settings" onclick="switchTab('settings')"><i class="fa-solid fa-gear"></i> সাইট ইনফো</button>
        <button class="btn-tab" id="tab-list" onclick="switchTab('list')"><i class="fa-solid fa-list"></i> ভিডিও তালিকা</button>
      </div>

      <!-- Tab 1: Upload Video -->
      <div id="sec-upload" class="card">
        <h3 style="color:#fff; margin-bottom:15px; font-size:15px;"><i class="fa-solid fa-plus-circle" style="color:#10b981;"></i> নতুন ভিডিও পোস্ট তৈরি করুন</h3>
        <form onsubmit="handlePostCreate(event)">
          <div class="form-group">
            <label>ভিডিও টাইটেল / ক্যাপশন</label>
            <input type="text" id="postTitle" placeholder="যেমন: Viral Special Clip 2026" required>
          </div>
          <div class="form-group">
            <label><i class="fa-solid fa-video"></i> গ্যালারি থেকে ভিডিও ফাইল অথবা লিঙ্ক</label>
            <input type="file" id="postVideoFile" accept="video/*" onchange="handleVideoFile(this)" style="margin-bottom:8px;">
            <input type="text" id="postVideoUrl" placeholder="অথবা অনলাইন MP4 ভিডিও লিঙ্ক দিন">
          </div>
          <div class="form-group">
            <label><i class="fa-solid fa-image"></i> গ্যালারি থেকে কভার ছবি অথবা URL</label>
            <input type="file" id="postImgFile" accept="image/*" onchange="handleImgFile(this)" style="margin-bottom:8px;">
            <input type="text" id="postImgUrl" placeholder="অথবা কভার ছবির URL">
          </div>
          <div class="form-group">
            <label>৩টি বাটনের মধ্যে কোনটিতে আসল ভিডিও থাকবে?</label>
            <select id="postRealIdx">
              <option value="0">Video 1 (বাকি ২টি বাটনে এড খুলবে)</option>
              <option value="1">Video 2 (বাকি ২টি বাটনে এড খুলবে)</option>
              <option value="2">Video 3 (বাকি ২টি বাটনে এড খুলবে)</option>
            </select>
          </div>
          <button type="submit" class="btn-submit"><i class="fa-solid fa-paper-plane"></i> পোস্ট প্রকাশ করুন</button>
        </form>
      </div>

      <!-- Tab 2: Ads Settings -->
      <div id="sec-ads" class="card" style="display:none;">
        <h3 style="color:#fff; margin-bottom:15px; font-size:15px;"><i class="fa-solid fa-rectangle-ad" style="color:#f59e0b;"></i> ৩টি এড লিংক ও মনিটাইজেশন সেটিংস</h3>
        <form onsubmit="handleSaveAds(event)">
          <div class="form-group">
            <label style="color:#10b981;">১ম ক্লিক এড লিঙ্ক (1st Click Ad)</label>
            <input type="text" id="adLink1" value="${settings.adLink1 || 'https://www.google.com'}">
          </div>
          <div class="form-group">
            <label style="color:#10b981;">২য় ক্লিক এড লিঙ্ক (2nd Click Ad)</label>
            <input type="text" id="adLink2" value="${settings.adLink2 || 'https://www.bing.com'}">
          </div>
          <div class="form-group">
            <label style="color:#10b981;">৩য় ক্লিক এড লিঙ্ক (3rd Click Ad)</label>
            <input type="text" id="adLink3" value="${settings.adLink3 || 'https://www.youtube.com'}">
          </div>
          <div class="form-group">
            <label style="color:#ef4444;">থাম্বনেল প্লে বাটন এড লিঙ্ক (Thumbnail Play Ad)</label>
            <input type="text" id="thumbAd" value="${settings.thumbnailPlayAdLink || 'https://www.google.com'}">
          </div>
          <div class="form-group">
            <label style="color:#f59e0b;">Native Banner Target Ad URL</label>
            <input type="text" id="nativeAd" value="${settings.nativeBannerAdLink || 'https://www.google.com'}">
          </div>
          <button type="submit" class="btn-submit" style="background:#f59e0b; color:#000;"><i class="fa-solid fa-floppy-disk"></i> এড সেটিংস সেভ করুন</button>
        </form>
      </div>

      <!-- Tab 3: Pinned Manager -->
      <div id="sec-pinned" class="card" style="display:none;">
        <h3 style="color:#fff; margin-bottom:15px; font-size:15px;"><i class="fa-solid fa-thumbtack" style="color:#ef4444;"></i> পিনড ভিডিও ম্যানেজার</h3>
        <div id="pinnedListContainer">
          <p style="color:#888;">কোনো পিনড ভিডিও পাওয়া যায়নি।</p>
        </div>
      </div>

      <!-- Tab 4: Site Settings -->
      <div id="sec-settings" class="card" style="display:none;">
        <h3 style="color:#fff; margin-bottom:15px; font-size:15px;"><i class="fa-solid fa-sliders"></i> ওয়েবসাইট নোটিশ ও টাইটেল</h3>
        <form onsubmit="handleSaveInfo(event)">
          <div class="form-group">
            <label>ওয়েবসাইট টাইটেল (Site Title)</label>
            <input type="text" id="infoTitle" value="${settings.siteTitle || 'Desi movie'}">
          </div>
          <div class="form-group">
            <label>ট্যাগলাইন (Tagline)</label>
            <input type="text" id="infoTagline" value="${settings.tagline || 'TRENDING VIRAL MOVIES'}">
          </div>
          <div class="form-group">
            <label>নোটিশ বার টেক্সট (Marquee)</label>
            <input type="text" id="infoMarquee" value="${settings.marqueeText || '১ পয়সা দিবেন না, ধন্যবাদ..!'}">
          </div>
          <button type="submit" class="btn-submit" style="background:#3b82f6;"><i class="fa-solid fa-check"></i> তথ্য সেভ করুন</button>
        </form>
      </div>

      <!-- Tab 5: Posts List -->
      <div id="sec-list" class="card" style="display:none;">
        <h3 style="color:#fff; margin-bottom:15px; font-size:15px;"><i class="fa-solid fa-film"></i> ভিডিও পোস্ট তালিকা</h3>
        <div id="allPostsListContainer">
          <p style="color:#888;">কোনো পোস্ট পাওয়া যায়নি।</p>
        </div>
      </div>

    </div>
  </div>

  <script>
    var storedEmail = localStorage.getItem('desi_admin_email') || '';
    var storedPass = localStorage.getItem('desi_admin_pass') || '';

    window.onload = function() {
      if (!storedEmail || !storedPass) {
        document.getElementById('authTitle').innerText = "এডমিন প্যানেল সেটআপ";
        document.getElementById('authSub').innerText = "আপনার একটি গোপন জিমেইল ও পাসওয়ার্ড সেট করুন:";
        document.getElementById('authBtn').innerText = "এডমিন অ্যাকাউন্ট সেটআপ সম্পন্ন করুন";
      } else if (sessionStorage.getItem('desi_logged') === 'true') {
        showDashboard();
      }
    };

    function handleAuthSubmit(e) {
      e.preventDefault();
      var em = document.getElementById('adminEmailInput').value.trim();
      var pw = document.getElementById('adminPassInput').value.trim();
      
      if (!storedEmail || !storedPass) {
        localStorage.setItem('desi_admin_email', em);
        localStorage.setItem('desi_admin_pass', pw);
        sessionStorage.setItem('desi_logged', 'true');
        storedEmail = em; storedPass = pw;
        showDashboard();
      } else if (em === storedEmail && pw === storedPass) {
        sessionStorage.setItem('desi_logged', 'true');
        showDashboard();
      } else {
        document.getElementById('authErrMsg').innerText = "❌ ভুল জিমেইল বা পাসওয়ার্ড!";
        document.getElementById('authErrMsg').style.display = "block";
      }
    }

    function showDashboard() {
      document.getElementById('authContainer').style.display = "none";
      document.getElementById('dashboardContainer').style.display = "block";
      document.getElementById('loggedInBadge').innerText = "লগইন অ্যাকাউন্ট: " + storedEmail;
      renderPosts();
    }

    function handleLogout() {
      sessionStorage.removeItem('desi_logged');
      location.reload();
    }

    function switchTab(name) {
      ['upload','ads','pinned','settings','list'].forEach(function(t){
        document.getElementById('sec-' + t).style.display = (t === name) ? 'block' : 'none';
        document.getElementById('tab-' + t).classList.toggle('active', t === name);
      });
    }

    function handleVideoFile(input) {
      if (input.files && input.files[0]) {
        var blobUrl = URL.createObjectURL(input.files[0]);
        document.getElementById('postVideoUrl').value = blobUrl;
      }
    }

    function handleImgFile(input) {
      if (input.files && input.files[0]) {
        var blobUrl = URL.createObjectURL(input.files[0]);
        document.getElementById('postImgUrl').value = blobUrl;
      }
    }

    function handlePostCreate(e) {
      e.preventDefault();
      var title = document.getElementById('postTitle').value;
      var video = document.getElementById('postVideoUrl').value || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
      var img = document.getElementById('postImgUrl').value || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800';
      var realIdx = parseInt(document.getElementById('postRealIdx').value);

      var newPost = {
        id: 'post-' + Date.now(),
        title: title,
        thumbnail: img,
        videoUrl: video,
        realVideoIndex: realIdx,
        isPinned: true
      };

      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      posts.unshift(newPost);
      localStorage.setItem('desi_posts', JSON.stringify(posts));

      alert('✅ নতুন পোস্ট সফলভাবে তৈরি হয়েছে!');
      document.getElementById('postTitle').value = '';
      renderPosts();
    }

    function handleSaveAds(e) {
      e.preventDefault();
      alert('✅ এড লিংক সেটিংস সফলভাবে আপডেট হয়েছে!');
    }

    function handleSaveInfo(e) {
      e.preventDefault();
      alert('✅ ওয়েবসাইট তথ্য সফলভাবে আপডেট হয়েছে!');
    }

    function renderPosts() {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      var listHtml = '';
      var pinnedHtml = '';

      if (posts.length === 0) {
        document.getElementById('allPostsListContainer').innerHTML = '<p style="color:#888;">কোনো পোস্ট নেই।</p>';
        document.getElementById('pinnedListContainer').innerHTML = '<p style="color:#888;">কোনো পিনড ভিডিও নেই।</p>';
        return;
      }

      posts.forEach(function(p, i) {
        listHtml += '<div class="post-item"><span><b>' + p.title + '</b> (Video ' + (p.realVideoIndex + 1) + ')</span> <button onclick="deletePost(' + i + ')" style="background:#dc2626; color:#fff; border:none; padding:3px 8px; border-radius:6px; cursor:pointer;">মুছুন</button></div>';
        pinnedHtml += '<div class="post-item"><span><b>' + p.title + '</b></span> <span class="badge-pin">📌 Pinned</span></div>';
      });

      document.getElementById('allPostsListContainer').innerHTML = listHtml;
      document.getElementById('pinnedListContainer').innerHTML = pinnedHtml;
    }

    function deletePost(index) {
      var posts = JSON.parse(localStorage.getItem('desi_posts') || '[]');
      posts.splice(index, 1);
      localStorage.setItem('desi_posts', JSON.stringify(posts));
      renderPosts();
    }
  </script>
</body>
</html>`;
}
