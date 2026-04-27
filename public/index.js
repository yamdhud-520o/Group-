<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
  <title>Nexus Automata | Facebook Suite</title>
  <!-- Google Fonts + Font Awesome -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <!-- Chart.js CDN for smooth visuals (lightweight) -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: radial-gradient(circle at 10% 20%, #0a0f1e, #03060c);
      font-family: 'Inter', sans-serif;
      color: #eef5ff;
      padding: 2rem 1.5rem;
      min-height: 100vh;
    }

    /* neomorphic glass container */
    .glass-panel {
      background: rgba(12, 20, 30, 0.55);
      backdrop-filter: blur(14px);
      border-radius: 2rem;
      border: 1px solid rgba(72, 187, 255, 0.25);
      box-shadow: 0 20px 35px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.05);
      transition: all 0.2s ease;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
    }

    /* header area */
    .logo-area {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }
    h1 {
      font-weight: 700;
      font-size: 1.9rem;
      background: linear-gradient(135deg, #c0f2ff, #3b9eff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      letter-spacing: -0.3px;
    }
    .badge {
      background: #1e2a3e80;
      backdrop-filter: blur(4px);
      border-radius: 60px;
      padding: 0.4rem 1rem;
      font-size: 0.8rem;
      font-weight: 500;
      border: 1px solid #2d4a77;
    }

    /* tabs */
    .tabs {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    .tab-btn {
      background: rgba(20, 30, 45, 0.7);
      border: none;
      padding: 0.75rem 1.6rem;
      border-radius: 2rem;
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s;
      color: #b9d0f0;
      backdrop-filter: blur(8px);
      font-family: 'Inter', monospace;
      letter-spacing: 0.2px;
    }
    .tab-btn i {
      margin-right: 8px;
    }
    .tab-btn.active {
      background: #1f6392cc;
      color: white;
      box-shadow: 0 4px 12px rgba(0,160,255,0.2);
      border: 1px solid #3f9eff;
    }
    .tab-pane {
      display: none;
      animation: fade 0.25s ease;
    }
    .tab-pane.active-pane {
      display: block;
    }
    @keyframes fade {
      from { opacity: 0; transform: translateY(5px);}
      to { opacity: 1; transform: translateY(0);}
    }

    /* cards & forms */
    .grid-2col {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
      gap: 1.8rem;
    }
    .card {
      background: rgba(8, 14, 23, 0.7);
      backdrop-filter: blur(8px);
      border-radius: 1.6rem;
      padding: 1.4rem 1.8rem;
      border: 1px solid rgba(59, 130, 246, 0.3);
      transition: transform 0.1s ease;
    }
    .card-title {
      font-weight: 600;
      font-size: 1.25rem;
      margin-bottom: 1.4rem;
      border-left: 4px solid #2b9eff;
      padding-left: 0.9rem;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    label {
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #98b1e6;
      display: block;
      margin-bottom: 0.4rem;
    }
    input, textarea, select {
      width: 100%;
      background: #0f172ad9;
      border: 1px solid #2d3e62;
      border-radius: 1rem;
      padding: 0.75rem 1rem;
      color: white;
      font-family: 'Inter', monospace;
      font-size: 0.85rem;
      transition: 0.2s;
      margin-bottom: 1rem;
    }
    input:focus, textarea:focus {
      outline: none;
      border-color: #3b9eff;
      box-shadow: 0 0 0 2px #3b9eff33;
    }
    button {
      background: linear-gradient(95deg, #1266b0, #0e4b82);
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 2rem;
      font-weight: 600;
      color: white;
      cursor: pointer;
      transition: all 0.2s;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
    }
    button:hover {
      background: linear-gradient(95deg, #1e7bc9, #13609b);
      transform: scale(0.98);
      box-shadow: 0 6px 14px rgba(0,160,255,0.2);
    }
    .danger-btn {
      background: linear-gradient(95deg, #a13333, #6e2323);
    }
    .danger-btn:hover {
      background: linear-gradient(95deg, #bf4040, #8f2f2f);
    }
    .status-badge {
      display: inline-block;
      padding: 0.2rem 0.65rem;
      border-radius: 50px;
      font-size: 0.7rem;
      font-weight: 600;
      background: #1f3a4b;
    }
    .running {
      background: #0f7b3ecc;
      color: #c0ffd0;
    }
    .stopped {
      background: #5a2e2ecc;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.8rem;
    }
    th, td {
      padding: 0.9rem 0.5rem;
      border-bottom: 1px solid #2c405e;
      text-align: left;
    }
    th {
      color: #9bb9f0;
      font-weight: 500;
    }
    .task-actions button {
      padding: 0.3rem 0.8rem;
      font-size: 0.7rem;
      background: #2c3952;
    }
    .scroll-table {
      overflow-x: auto;
    }
    hr {
      border-color: #2a405e;
      margin: 1rem 0;
    }
    .footer-stats {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      margin-top: 1.5rem;
      color: #8199c7;
    }
    .toast-msg {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #0a1424dd;
      backdrop-filter: blur(12px);
      border-left: 5px solid #2b9eff;
      border-radius: 1rem;
      padding: 0.8rem 1.5rem;
      z-index: 999;
      font-size: 0.85rem;
      font-weight: 500;
      transition: 0.2s;
    }
    @media (max-width: 700px) {
      body { padding: 1rem; }
      .card { padding: 1rem; }
    }
    i.fa, i.far, i.fas {
      font-size: 0.9rem;
    }
  </style>
</head>
<body>
<div class="container">
  <div class="logo-area">
    <div>
      <h1><i class="fas fa-robot"></i> Nexus Automata</h1>
      <div style="font-size:0.8rem; opacity:0.7;">facebook messenger suite | persistent tasks</div>
    </div>
    <div class="badge"><i class="fas fa-database"></i> auto-recovery active</div>
  </div>

  <!-- Tabs navigation -->
  <div class="tabs">
    <button class="tab-btn active" data-tab="tab-dashboard"><i class="fas fa-chart-line"></i> Dashboard</button>
    <button class="tab-btn" data-tab="tab-message"><i class="fas fa-paper-plane"></i> Message Sender</button>
    <button class="tab-btn" data-tab="tab-group"><i class="fas fa-users"></i> Group Name Lock</button>
    <button class="tab-btn" data-tab="tab-login"><i class="fas fa-key"></i> Admin Auth</button>
  </div>

  <!-- DASHBOARD PANE (tasks list) -->
  <div id="tab-dashboard" class="tab-pane active-pane">
    <div class="glass-panel" style="padding: 1.5rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap:wrap;">
        <h3><i class="fas fa-tasks"></i> Active & Recovered Tasks</h3>
        <button id="refreshTasksBtn" style="background:#1f4970;"><i class="fas fa-sync-alt"></i> Refresh</button>
      </div>
      <div class="scroll-table" style="margin-top: 1rem;">
        <table id="taskTable">
          <thead>
            <tr><th>UID</th><th>Type</th><th>Target / Group</th><th>Delay(s)</th><th>Status</th><th>Uptime</th><th>Cookie</th><th>Action</th></tr>
          </thead>
          <tbody id="taskTableBody">
            <tr><td colspan="8" style="text-align:center;">Loading tasks...</td></tr>
          </tbody>
        </table>
      </div>
      <div class="footer-stats">
        <span><i class="fas fa-power-off"></i> Tasks auto-resume on boot</span>
        <span><i class="fas fa-shield-alt"></i> cookie validation + auto expiry</span>
      </div>
    </div>
  </div>

  <!-- MESSAGE SENDER PANE -->
  <div id="tab-message" class="tab-pane">
    <div class="grid-2col">
      <!-- login card (cookies) -->
      <div class="card">
        <div class="card-title"><i class="fas fa-sign-in-alt"></i> Step 1: FB Cookie Login</div>
        <label><i class="fas fa-cookie-bite"></i> Facebook cookies (string format: key=value; key2=value2)</label>
        <textarea id="msgCookies" rows="3" placeholder="Example: c_user=123456; xs=xxxx; fr=xxxx;"></textarea>
        <button id="msgLoginBtn"><i class="fas fa-unlock-alt"></i> Authenticate & Load UID</button>
        <div id="msgLoginResult" style="margin-top: 10px; font-size:0.8rem;"></div>
      </div>

      <!-- start task card -->
      <div class="card">
        <div class="card-title"><i class="fas fa-rocket"></i> Step 2: Start Message Spam</div>
        <label>Target UID / User ID</label>
        <input type="text" id="targetUid" placeholder="e.g., 1000123456789">
        <label>Hater's name (prefix)</label>
        <input type="text" id="hatersName" placeholder="Example: ToxicBot">
        <label>Delay between messages (seconds)</label>
        <input type="number" id="msgDelay" value="5" step="1">
        <label>Upload messages file (.txt, new line each message)</label>
        <input type="file" id="msgFile" accept=".txt">
        <button id="startMsgTaskBtn"><i class="fas fa-play"></i> Start Bulk Messaging</button>
        <div id="msgTaskStatus" style="margin-top:8px; font-size:0.75rem;"></div>
      </div>
    </div>
  </div>

  <!-- GROUP MONITOR PANE -->
  <div id="tab-group" class="tab-pane">
    <div class="grid-2col">
      <div class="card">
        <div class="card-title"><i class="fas fa-lock"></i> Group Lock Controller</div>
        <label>Cookies (same format: c_user=...; xs=...)</label>
        <textarea id="groupCookies" rows="3" placeholder="Paste Facebook cookies"></textarea>
        <label>Group ID (conversation id)</label>
        <input type="text" id="groupId" placeholder="Group thread ID">
        <label>Desired locked group name</label>
        <input type="text" id="desiredGroupName" placeholder="Locked Name by Nexus">
        <button id="startGroupMonitorBtn"><i class="fas fa-chalkboard"></i> Start Group Name Guardian</button>
        <div id="groupMonitorResult" style="margin-top: 12px;"></div>
      </div>
      <div class="card">
        <div class="card-title"><i class="fas fa-info-circle"></i> How it works</div>
        <p style="font-size:0.85rem; line-height:1.5;">Every 5 seconds the bot will fetch group name, if changed it automatically reverts to desired name and sends a warning message. Works with multiple accounts. Cookie auto-recovery ensures tasks survive server restart.</p>
        <hr>
        <i class="fas fa-shield-alt"></i> <strong>Note:</strong> For group lock, tasks resume automatically. Use dashboard to stop any running task.
      </div>
    </div>
  </div>

  <!-- ADMIN AUTH PANE (simple login required before any API action) -->
  <div id="tab-login" class="tab-pane">
    <div class="glass-panel" style="max-width: 500px; margin: 0 auto; padding: 2rem;">
      <div style="text-align:center;"><i class="fas fa-user-shield" style="font-size:2rem;"></i></div>
      <h3 style="text-align:center;">Admin Authentication</h3>
      <label>Username</label>
      <input type="text" id="adminUsername" placeholder="Prince" autocomplete="off">
      <label>Password</label>
      <input type="password" id="adminPassword" placeholder="••••••">
      <button id="adminLoginBtn"><i class="fas fa-sign-in-alt"></i> Access Dashboard</button>
      <div id="authMsg" style="margin-top: 12px; text-align:center;"></div>
      <div style="font-size:0.7rem; margin-top: 15px; text-align:center;">default: Prince / Prince (as per backend)</div>
    </div>
  </div>
</div>

<script>
  // ---------- GLOBALS ----------
  let authToken = false;     // simple session (will be stored in memory)
  let currentTasks = [];

  // Helper: check auth before any request (except login)
  async function apiRequest(url, options = {}) {
    if (!authToken && !url.includes('/login')) {
      showToast("⚠️ Please login first (Admin tab)", "warning");
      throw new Error("not authenticated");
    }
    const res = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
    });
    if (res.status === 401) {
      authToken = false;
      showToast("Session expired, re-login required", "error");
      throw new Error("auth fail");
    }
    return res.json();
  }

  // show toast notifications
  function showToast(msg, type = "info") {
    let toastDiv = document.querySelector('.toast-msg');
    if (!toastDiv) {
      toastDiv = document.createElement('div');
      toastDiv.className = 'toast-msg';
      document.body.appendChild(toastDiv);
    }
    toastDiv.innerHTML = `<i class="fas ${type === 'error' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i> ${msg}`;
    toastDiv.style.opacity = '1';
    setTimeout(() => { toastDiv.style.opacity = '0'; setTimeout(() => toastDiv.remove(), 800); }, 3000);
  }

  // Load tasks from /api/tasks
  async function fetchTasks() {
    if (!authToken) return;
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      if (data.tasks) {
        currentTasks = data.tasks;
        renderTaskTable(data.tasks);
      }
    } catch (err) {
      console.warn(err);
    }
  }

  function renderTaskTable(tasks) {
    const tbody = document.getElementById('taskTableBody');
    if (!tasks.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">✨ No tasks active. Start one! ✨</td></tr>';
      return;
    }
    let html = '';
    tasks.forEach(task => {
      const targetInfo = task.type === 'message' ? `👤 ${task.targetUid || 'N/A'}` : `👥 ${task.groupId || 'N/A'} <br> <span style="font-size:0.7rem;">🔒 ${task.desiredGroupName}</span>`;
      const cookieStatus = task.cookieStatus === 'valid' ? '<span style="color:#6fcf97;">✔️ valid</span>' : '<span style="color:#e67e22;">⚠️ expired</span>';
      html += `<tr>
        <td><code>${task.uid.slice(0,10)}..</code></td>
        <td>${task.type === 'message' ? '<i class="fas fa-envelope"></i> Msg' : '<i class="fas fa-users"></i> Group'}</td>
        <td>${targetInfo}</td>
        <td>${task.delay || '-'}</td>
        <td><span class="status-badge ${task.status === 'running' ? 'running' : 'stopped'}">${task.status}</span></td>
        <td>${task.uptime || '0s'}</td>
        <td>${cookieStatus}</td>
        <td class="task-actions"><button class="stop-task-btn" data-uid="${task.uid}" style="background:#942828;"><i class="fas fa-stop"></i> Stop</button></td>
      </tr>`;
    });
    tbody.innerHTML = html;
    // attach stop handlers
    document.querySelectorAll('.stop-task-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const uid = btn.getAttribute('data-uid');
        if (!uid) return;
        try {
          const res = await apiRequest('/api/stop', { method: 'POST', body: JSON.stringify({ uid }) });
          if (res.success) {
            showToast(`✅ Stopped ${uid}`, "info");
            fetchTasks();
          } else showToast(res.message || "Failed", "error");
        } catch(e) { showToast("Stop error", "error"); }
      });
    });
  }

  // Admin login
  document.getElementById('adminLoginBtn')?.addEventListener('click', async () => {
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value.trim();
    if (!username || !password) {
      showToast("Enter credentials", "error");
      return;
    }
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        authToken = true;
        showToast(`Welcome ${username}`, "info");
        document.getElementById('authMsg').innerHTML = '<span style="color:#6fcf97;">✅ Authenticated! You can use all features now.</span>';
        await fetchTasks();
        // Auto refresh tasks every 8 sec
        if (window.taskInterval) clearInterval(window.taskInterval);
        window.taskInterval = setInterval(() => { if(authToken) fetchTasks(); }, 8000);
        // switch to dashboard tab
        document.querySelector('.tab-btn[data-tab="tab-dashboard"]').click();
      } else {
        showToast("Invalid username/password", "error");
        document.getElementById('authMsg').innerHTML = '<span style="color:#f4976e;">❌ Login failed</span>';
      }
    } catch(e) { showToast("Server error", "error"); }
  });

  // ----------------- MESSAGE SENDER LOGIN -----------------
  document.getElementById('msgLoginBtn')?.addEventListener('click', async () => {
    if (!authToken) { showToast("Please login as admin first", "error"); return; }
    const cookiesRaw = document.getElementById('msgCookies').value.trim();
    if (!cookiesRaw) { showToast("Paste cookies", "error"); return; }
    const btn = document.getElementById('msgLoginBtn');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Logging...';
    try {
      const res = await fetch('/api/message-sender/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cookies: cookiesRaw })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`✅ Authenticated! UID: ${data.uid}`, "info");
        document.getElementById('msgLoginResult').innerHTML = `<span style="color:#b0ffb0;">✔️ Login success, UID: ${data.uid}</span>`;
      } else {
        showToast(data.error || "Login failed", "error");
        document.getElementById('msgLoginResult').innerHTML = `<span style="color:#ffb4a2;">❌ ${data.error}</span>`;
      }
    } catch(e) { showToast("Request error", "error"); }
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-unlock-alt"></i> Authenticate & Load UID';
  });

  // start MESSAGE task
  document.getElementById('startMsgTaskBtn')?.addEventListener('click', async () => {
    if (!authToken) { showToast("Admin login required", "error"); return; }
    const targetUid = document.getElementById('targetUid').value.trim();
    const hatersName = document.getElementById('hatersName').value.trim();
    const delay = document.getElementById('msgDelay').value;
    const fileInput = document.getElementById('msgFile');
    if (!targetUid || !hatersName || !delay || !fileInput.files.length) {
      showToast("Fill all fields and select .txt file", "error");
      return;
    }
    const formData = new FormData();
    formData.append('targetUid', targetUid);
    formData.append('hatersName', hatersName);
    formData.append('delay', delay);
    formData.append('messages', fileInput.files[0]);
    const btn = document.getElementById('startMsgTaskBtn');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Starting...';
    try {
      const res = await fetch('/api/message-sender/start', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, "info");
        document.getElementById('msgTaskStatus').innerHTML = `<span style="color:#98fb98;">✅ ${data.message}</span>`;
        fetchTasks();
      } else {
        showToast(data.error || "start failed", "error");
      }
    } catch(e) { showToast("Network error", "error"); }
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-play"></i> Start Bulk Messaging';
  });

  // GROUP MONITOR start
  document.getElementById('startGroupMonitorBtn')?.addEventListener('click', async () => {
    if (!authToken) { showToast("Admin login required", "error"); return; }
    const cookies = document.getElementById('groupCookies').value.trim();
    const groupId = document.getElementById('groupId').value.trim();
    const desiredGroupName = document.getElementById('desiredGroupName').value.trim();
    if (!cookies || !groupId || !desiredGroupName) {
      showToast("Cookies, Group ID and Desired name required", "error");
      return;
    }
    const btn = document.getElementById('startGroupMonitorBtn');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner"></i> Activating...';
    try {
      const res = await fetch('/api/group-monitor/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cookies, groupId, desiredGroupName })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`✅ Group guardian started: ${data.uid}`, "info");
        document.getElementById('groupMonitorResult').innerHTML = `<span style="color:#b3ffcf;">🔒 Active | UID: ${data.uid}</span>`;
        fetchTasks();
      } else {
        showToast(data.error || "Failed to start", "error");
        document.getElementById('groupMonitorResult').innerHTML = `<span style="color:#ffae9e;">❌ ${data.error}</span>`;
      }
    } catch(e) { showToast("Error", "error"); }
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-chalkboard"></i> Start Group Name Guardian';
  });

  // refresh tasks button
  document.getElementById('refreshTasksBtn')?.addEventListener('click', () => { if(authToken) fetchTasks(); else showToast("Login first","error"); });

  // ------ TAB SWITCHING preserve auth------
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      panes.forEach(pane => pane.classList.remove('active-pane'));
      document.getElementById(targetId).classList.add('active-pane');
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (targetId === 'tab-dashboard' && authToken) fetchTasks();
    });
  });

  // On load if no auth, still allow login tab. After login, we auto refresh tasks.
  console.log("Neo UI ready | Backend original logic intact");
</script>
</body>
</html>
