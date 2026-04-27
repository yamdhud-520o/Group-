<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>FBC Toolkit | Advanced Messenger Suite</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            min-height: 100vh;
            color: #f1f5f9;
        }

        /* Glassmorphism container */
        .glass-card {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(12px);
            border-radius: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .login-container {
            max-width: 450px;
            margin: 10vh auto;
            padding: 2rem;
        }

        .dashboard-container {
            max-width: 1400px;
            margin: 2rem auto;
            padding: 0 1.5rem;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .logo h1 {
            font-size: 1.8rem;
            font-weight: 700;
            background: linear-gradient(135deg, #60a5fa, #a78bfa);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .logo p {
            font-size: 0.85rem;
            color: #94a3b8;
        }

        .logout-btn {
            background: rgba(239, 68, 68, 0.2);
            border: 1px solid rgba(239, 68, 68, 0.5);
            padding: 0.6rem 1.2rem;
            border-radius: 2rem;
            color: #f87171;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;
        }

        .logout-btn:hover {
            background: rgba(239, 68, 68, 0.4);
            border-color: #ef4444;
        }

        /* Tabs */
        .tabs {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding-bottom: 0.5rem;
            flex-wrap: wrap;
        }

        .tab-btn {
            background: transparent;
            border: none;
            color: #94a3b8;
            font-weight: 600;
            padding: 0.75rem 1.5rem;
            border-radius: 2rem;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.95rem;
        }

        .tab-btn i {
            margin-right: 0.5rem;
        }

        .tab-btn.active {
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: white;
            box-shadow: 0 4px 12px rgba(59,130,246,0.3);
        }

        .tab-pane {
            display: none;
            animation: fadeIn 0.3s ease;
        }

        .tab-pane.active {
            display: block;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px);}
            to { opacity: 1; transform: translateY(0);}
        }

        /* Cards & forms */
        .form-card {
            background: rgba(15, 23, 42, 0.8);
            border-radius: 1.5rem;
            padding: 1.8rem;
            margin-bottom: 2rem;
            border: 1px solid rgba(255,255,255,0.05);
        }

        .form-group {
            margin-bottom: 1.2rem;
        }

        label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: #cbd5e1;
            font-size: 0.85rem;
        }

        input, textarea, select {
            width: 100%;
            background: #0f172a;
            border: 1px solid #334155;
            border-radius: 1rem;
            padding: 0.75rem 1rem;
            color: #f1f5f9;
            font-family: monospace;
            font-size: 0.9rem;
            transition: all 0.2s;
        }

        input:focus, textarea:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59,130,246,0.2);
        }

        button {
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 2rem;
            font-weight: 600;
            color: white;
            cursor: pointer;
            transition: transform 0.1s, opacity 0.2s;
            font-size: 0.9rem;
        }

        button:active {
            transform: scale(0.97);
        }

        button.danger {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .tasks-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 1.2rem;
        }

        .task-card {
            background: rgba(15, 23, 42, 0.7);
            border-radius: 1.2rem;
            padding: 1.2rem;
            border-left: 4px solid #3b82f6;
            transition: all 0.2s;
        }

        .task-card.running {
            border-left-color: #10b981;
        }

        .task-card.stopped {
            border-left-color: #6b7280;
        }

        .task-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 0.8rem;
        }

        .task-uid {
            font-weight: 700;
            font-family: monospace;
            background: #1e293b;
            padding: 0.2rem 0.6rem;
            border-radius: 2rem;
            font-size: 0.7rem;
        }

        .status-badge {
            font-size: 0.7rem;
            padding: 0.2rem 0.6rem;
            border-radius: 2rem;
            background: rgba(0,0,0,0.5);
        }

        .status-running { color: #34d399; }
        .status-stopped { color: #9ca3af; }

        .task-info {
            font-size: 0.8rem;
            color: #cbd5e1;
            margin: 0.5rem 0;
            line-height: 1.4;
        }

        .stop-btn {
            background: #dc2626;
            margin-top: 0.6rem;
            width: 100%;
            padding: 0.5rem;
            font-size: 0.75rem;
        }

        .toast {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background: #1e293b;
            padding: 0.8rem 1.5rem;
            border-radius: 2rem;
            box-shadow: 0 10px 25px -5px black;
            border-left: 4px solid #3b82f6;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }

        .loading {
            opacity: 0.7;
            pointer-events: none;
        }

        hr {
            border-color: #334155;
            margin: 1rem 0;
        }
    </style>
</head>
<body>

<div id="loginPage">
    <div class="glass-card login-container">
        <div style="text-align: center; margin-bottom: 2rem;">
            <i class="fas fa-bolt" style="font-size: 3rem; background: linear-gradient(135deg,#60a5fa,#c084fc); -webkit-background-clip: text; background-clip: text; color: transparent;"></i>
            <h2 style="margin-top: 0.5rem;">FBC Toolkit</h2>
            <p style="color: #94a3b8;">Messenger automation suite</p>
        </div>
        <form id="loginForm">
            <div class="form-group">
                <label><i class="fas fa-user"></i> Username</label>
                <input type="text" id="loginUsername" placeholder="Enter username" autocomplete="off" required>
            </div>
            <div class="form-group">
                <label><i class="fas fa-lock"></i> Password</label>
                <input type="password" id="loginPassword" placeholder="Enter password" required>
            </div>
            <button type="submit" style="width: 100%;"><i class="fas fa-arrow-right-to-bracket"></i> Login</button>
        </form>
        <div id="loginError" style="color: #f87171; margin-top: 1rem; text-align: center; font-size: 0.85rem;"></div>
    </div>
</div>

<div id="dashboardPage" style="display: none;">
    <div class="dashboard-container">
        <div class="header">
            <div class="logo">
                <h1><i class="fas fa-comment-dots"></i> FBC Toolkit</h1>
                <p>Advanced messenger automation · Persistent sessions</p>
            </div>
            <button id="logoutBtnMain" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</button>
        </div>

        <div class="tabs">
            <button class="tab-btn active" data-tab="tasks"><i class="fas fa-tasks"></i> Active Tasks</button>
            <button class="tab-btn" data-tab="message"><i class="fas fa-paper-plane"></i> Message Sender</button>
            <button class="tab-btn" data-tab="group"><i class="fas fa-users"></i> Group Monitor</button>
        </div>

        <!-- Active Tasks Pane -->
        <div class="tab-pane active" id="tasksPane">
            <div class="form-card">
                <h3><i class="fas fa-list-ul"></i> Running & Stopped Tasks</h3>
                <div id="tasksContainer" class="tasks-grid" style="margin-top: 1.5rem;">
                    <div style="text-align: center; padding: 2rem; color:#64748b;">Loading tasks...</div>
                </div>
            </div>
        </div>

        <!-- Message Sender Pane -->
        <div class="tab-pane" id="messagePane">
            <div class="form-card">
                <h3><i class="fas fa-cookie-bite"></i> 1. Login with Cookies</h3>
                <div class="form-group">
                    <label>Facebook Cookies (format: c_user=xxx; xs=xxx; ...)</label>
                    <textarea id="msgCookies" rows="3" placeholder="c_user=123456789; xs=abcdef; fr=0..."></textarea>
                </div>
                <button id="msgLoginBtn"><i class="fas fa-sign-in-alt"></i> Login & Get UID</button>
                <div id="msgLoginResult" style="margin-top: 1rem; font-size:0.8rem;"></div>
            </div>

            <div class="form-card">
                <h3><i class="fas fa-play-circle"></i> 2. Start Message Task</h3>
                <div class="form-group">
                    <label>Hater's Name (prefix)</label>
                    <input type="text" id="hatersName" placeholder="e.g., Devil">
                </div>
                <div class="form-group">
                    <label>Target UID (User or Group ID)</label>
                    <input type="text" id="targetUid" placeholder="1000xxxxxx">
                </div>
                <div class="form-group">
                    <label>Delay (seconds between messages)</label>
                    <input type="number" id="msgDelay" value="5">
                </div>
                <div class="form-group">
                    <label>Messages File (.txt) — one message per line</label>
                    <input type="file" id="messagesFile" accept=".txt">
                </div>
                <button id="startMsgTaskBtn"><i class="fas fa-rocket"></i> Start Sending</button>
            </div>
        </div>

        <!-- Group Monitor Pane -->
        <div class="tab-pane" id="groupPane">
            <div class="form-card">
                <h3><i class="fas fa-shield-alt"></i> Group Name Lock</h3>
                <div class="form-group">
                    <label>Facebook Cookies</label>
                    <textarea id="groupCookies" rows="3" placeholder="c_user=...; xs=..."></textarea>
                </div>
                <div class="form-group">
                    <label>Group ID (thread id)</label>
                    <input type="text" id="groupId" placeholder="1234567890">
                </div>
                <div class="form-group">
                    <label>Desired locked group name</label>
                    <input type="text" id="desiredGroupName" placeholder="Locked by FBC">
                </div>
                <button id="startGroupBtn"><i class="fas fa-lock"></i> Start Monitoring</button>
                <p style="font-size:0.7rem; margin-top:1rem; color:#94a3b8;"><i class="fas fa-info-circle"></i> Monitors every 5s & auto-fixes name + sends warning message.</p>
            </div>
        </div>
    </div>
</div>

<script>
    // --- Auth ---
    const VALID_USER = "YAMDHUD";
    const VALID_PASS = "YAMDHUD";

    // DOM elements
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const logoutBtn = document.getElementById('logoutBtnMain');
    
    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');
    
    // Message sender
    const msgLoginBtn = document.getElementById('msgLoginBtn');
    const msgCookies = document.getElementById('msgCookies');
    const msgLoginResult = document.getElementById('msgLoginResult');
    const startMsgTaskBtn = document.getElementById('startMsgTaskBtn');
    
    // Group monitor
    const startGroupBtn = document.getElementById('startGroupBtn');
    
    let currentUidCache = null;

    // Helper to show toast
    function showToast(message, isError = false) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-triangle' : 'fa-check-circle'}"></i> ${message}`;
        toast.style.borderLeftColor = isError ? '#ef4444' : '#10b981';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    // Load tasks from API
    async function refreshTasks() {
        try {
            const res = await fetch('/api/tasks');
            const data = await res.json();
            const tasks = data.tasks || [];
            const container = document.getElementById('tasksContainer');
            if (tasks.length === 0) {
                container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:2rem; background:#1e293b80; border-radius:1rem;">✨ No active tasks. Start one from Message Sender or Group Monitor.</div>`;
                return;
            }
            container.innerHTML = tasks.map(task => `
                <div class="task-card ${task.status}">
                    <div class="task-header">
                        <span class="task-uid"><i class="fas fa-id-card"></i> ${task.uid.slice(0,12)}...</span>
                        <span class="status-badge ${task.status === 'running' ? 'status-running' : 'status-stopped'}">
                            ${task.status === 'running' ? '<i class="fas fa-play"></i> Running' : '<i class="fas fa-stop"></i> Stopped'}
                        </span>
                    </div>
                    <div class="task-info">
                        <div><i class="fas fa-tag"></i> Type: ${task.type === 'group' ? 'Group Monitor' : 'Message Spam'}</div>
                        <div><i class="fas fa-bullseye"></i> Target: ${task.targetUid || task.groupId || 'N/A'}</div>
                        ${task.hatersName ? `<div><i class="fas fa-user-tag"></i> Prefix: ${task.hatersName}</div>` : ''}
                        ${task.desiredGroupName ? `<div><i class="fas fa-signature"></i> Desired Name: ${task.desiredGroupName}</div>` : ''}
                        <div><i class="fas fa-hourglass-half"></i> Delay: ${task.delay || '5s'}</div>
                        <div><i class="fas fa-chart-line"></i> Uptime: ${task.uptime || '0s'}</div>
                        <div><i class="fas fa-cookie"></i> Cookie: ${task.cookieStatus === 'valid' ? '✅ Valid' : '⚠️ Expired'}</div>
                        <div><i class="fas fa-step-forward"></i> Progress: Msg #${task.currentIndex || 0}</div>
                    </div>
                    <button class="stop-btn" data-uid="${task.uid}"><i class="fas fa-ban"></i> Stop Task</button>
                </div>
            `).join('');
            
            // attach stop handlers
            document.querySelectorAll('.stop-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const uid = btn.getAttribute('data-uid');
                    const res = await fetch('/api/stop', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ uid })
                    });
                    const result = await res.json();
                    showToast(result.message, !result.success);
                    refreshTasks();
                });
            });
        } catch (err) {
            console.error(err);
        }
    }

    // Login handler
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        loginError.innerText = '';
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem('fbc_auth', 'true');
                loginPage.style.display = 'none';
                dashboardPage.style.display = 'block';
                refreshTasks();
                setInterval(refreshTasks, 5000);
                showToast(`Welcome, ${username}!`, false);
            } else {
                loginError.innerText = 'Invalid username or password.';
            }
        } catch (err) {
            loginError.innerText = 'Server error.';
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('fbc_auth');
        loginPage.style.display = 'block';
        dashboardPage.style.display = 'none';
        showToast('Logged out successfully');
    });

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            panes.forEach(pane => pane.classList.remove('active'));
            if (tabId === 'tasks') document.getElementById('tasksPane').classList.add('active');
            if (tabId === 'message') document.getElementById('messagePane').classList.add('active');
            if (tabId === 'group') document.getElementById('groupPane').classList.add('active');
        });
    });

    // ----- Message Sender Login (cookies) -----
    msgLoginBtn.addEventListener('click', async () => {
        const cookies = msgCookies.value.trim();
        if (!cookies) {
            showToast('Please paste Facebook cookies', true);
            return;
        }
        msgLoginBtn.classList.add('loading');
        msgLoginBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Logging...';
        try {
            const res = await fetch('/api/message-sender/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cookies })
            });
            const data = await res.json();
            if (data.success) {
                currentUidCache = data.uid;
                msgLoginResult.innerHTML = `<span style="color:#34d399;">✅ Login successful! UID: ${data.uid}</span>`;
                showToast(`Logged as ${data.uid}`);
            } else {
                msgLoginResult.innerHTML = `<span style="color:#f87171;">❌ Login failed: ${data.error || 'invalid cookies'}</span>`;
                showToast('Cookie login failed', true);
            }
        } catch (err) {
            msgLoginResult.innerHTML = `<span style="color:#f87171;">❌ Server error</span>`;
        } finally {
            msgLoginBtn.classList.remove('loading');
            msgLoginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login & Get UID';
        }
    });

    // Start message task
    startMsgTaskBtn.addEventListener('click', async () => {
        const hatersName = document.getElementById('hatersName').value.trim();
        const targetUid = document.getElementById('targetUid').value.trim();
        const delay = document.getElementById('msgDelay').value;
        const fileInput = document.getElementById('messagesFile');
        
        if (!hatersName || !targetUid || !delay || !fileInput.files.length) {
            showToast('Please fill all fields and select a messages file', true);
            return;
        }
        const formData = new FormData();
        formData.append('hatersName', hatersName);
        formData.append('targetUid', targetUid);
        formData.append('delay', delay);
        formData.append('messages', fileInput.files[0]);
        
        startMsgTaskBtn.classList.add('loading');
        startMsgTaskBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Starting...';
        try {
            const res = await fetch('/api/message-sender/start', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                showToast('Message task started!');
                refreshTasks();
                document.querySelector('.tab-btn[data-tab="tasks"]').click();
            } else {
                showToast(data.error || 'Failed to start', true);
            }
        } catch (err) {
            showToast('Server error', true);
        } finally {
            startMsgTaskBtn.classList.remove('loading');
            startMsgTaskBtn.innerHTML = '<i class="fas fa-rocket"></i> Start Sending';
        }
    });

    // Group monitor start
    startGroupBtn.addEventListener('click', async () => {
        const cookies = document.getElementById('groupCookies').value.trim();
        const groupId = document.getElementById('groupId').value.trim();
        const desiredGroupName = document.getElementById('desiredGroupName').value.trim();
        if (!cookies || !groupId || !desiredGroupName) {
            showToast('Cookies, Group ID, and Desired Name are required', true);
            return;
        }
        startGroupBtn.classList.add('loading');
        startGroupBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Starting monitor...';
        try {
            const res = await fetch('/api/group-monitor/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cookies, groupId, desiredGroupName })
            });
            const data = await res.json();
            if (data.success) {
                showToast(`Group monitor started! UID: ${data.uid}`);
                refreshTasks();
                document.querySelector('.tab-btn[data-tab="tasks"]').click();
            } else {
                showToast(data.error || 'Failed to start', true);
            }
        } catch (err) {
            showToast('Server error', true);
        } finally {
            startGroupBtn.classList.remove('loading');
            startGroupBtn.innerHTML = '<i class="fas fa-lock"></i> Start Monitoring';
        }
    });

    // Auto-check auth on load
    if (localStorage.getItem('fbc_auth') === 'true') {
        // verify with server quickly by hitting /api/tasks, but we just show dashboard then tasks fetch may fail if session expired but login credentials are hardcoded so it's fine.
        loginPage.style.display = 'none';
        dashboardPage.style.display = 'block';
        refreshTasks();
        setInterval(refreshTasks, 6000);
    } else {
        loginPage.style.display = 'block';
        dashboardPage.style.display = 'none';
    }
</script>
</body>
</html>
