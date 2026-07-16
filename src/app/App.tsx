import { useEffect, useRef } from "react";

const HTML_APP = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Family Document Manager</title>
  <meta name="description" content="Professional Family Document Management System — store all documents locally and securely.">
  <meta name="theme-color" content="#0f0c29">
  <link rel="manifest" id="pwa-manifest">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-body: #080818;
      --bg-glass: rgba(255,255,255,0.05);
      --bg-glass-hover: rgba(255,255,255,0.09);
      --bg-modal: rgba(12,10,34,0.97);
      --border: rgba(255,255,255,0.10);
      --border-accent: rgba(139,92,246,0.35);
      --text-1: #f1f0ff;
      --text-2: rgba(241,240,255,0.65);
      --text-3: rgba(241,240,255,0.35);
      --purple: #7c3aed;
      --purple-light: #a78bfa;
      --blue: #2563eb;
      --blue-light: #60a5fa;
      --green: #059669;
      --green-light: #34d399;
      --orange: #d97706;
      --orange-light: #fbbf24;
      --red: #dc2626;
      --red-light: #f87171;
      --grad-main: linear-gradient(135deg,#0a0820 0%,#130f35 40%,#0e1a3a 100%);
      --grad-accent: linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);
      --grad-btn: linear-gradient(135deg,#7c3aed 0%,#4f46e5 100%);
      --grad-card: linear-gradient(135deg,rgba(124,58,237,.08),rgba(79,70,229,.03));
      --shadow: 0 8px 32px rgba(0,0,0,.5);
      --shadow-btn: 0 4px 20px rgba(124,58,237,.45);
      --shadow-card: 0 4px 24px rgba(0,0,0,.35);
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-xl: 26px;
      --radius-pill: 9999px;
      --sidebar-w: 268px;
      --ease: all .28s cubic-bezier(.4,0,.2,1);
      --font: 'Inter', sans-serif;
    }
    [data-theme="light"] {
      --bg-body: #eef0ff;
      --bg-glass: rgba(255,255,255,.72);
      --bg-glass-hover: rgba(255,255,255,.90);
      --bg-modal: rgba(238,240,255,.98);
      --border: rgba(100,80,200,.13);
      --border-accent: rgba(124,58,237,.25);
      --text-1: #1a1635;
      --text-2: rgba(26,22,53,.65);
      --text-3: rgba(26,22,53,.38);
      --grad-main: linear-gradient(135deg,#dde0ff,#e8e0ff,#daeeff);
      --shadow: 0 8px 32px rgba(100,80,200,.15);
      --shadow-card: 0 4px 20px rgba(0,0,0,.08);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }
    body {
      font-family: var(--font);
      background: var(--grad-main);
      color: var(--text-1);
      overflow-x: hidden;
      min-height: 100vh;
    }
    [data-theme="light"] body { background: var(--grad-main); }
    a { color: inherit; text-decoration: none; }
    button { font-family: var(--font); cursor: pointer; }
    input, select, textarea { font-family: var(--font); }
    img { display: block; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(124,58,237,.35); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(124,58,237,.55); }

    /* LOADER */
    #loader {
      position: fixed; inset: 0; z-index: 9999;
      background: #080818;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      transition: opacity .6s ease, visibility .6s ease;
    }
    #loader.gone { opacity: 0; visibility: hidden; }
    .loader-icon {
      width: 84px; height: 84px; border-radius: 26px;
      background: var(--grad-accent);
      display: flex; align-items: center; justify-content: center;
      font-size: 38px; color: #fff;
      box-shadow: 0 0 60px rgba(124,58,237,.6);
      animation: loadPulse 1.8s ease-in-out infinite;
      margin-bottom: 26px;
    }
    @keyframes loadPulse {
      0%,100% { transform: scale(1); box-shadow: 0 0 40px rgba(124,58,237,.5); }
      50% { transform: scale(1.06); box-shadow: 0 0 80px rgba(124,58,237,.8); }
    }
    .loader-title { font-size: 24px; font-weight: 800; color: #f1f0ff; margin-bottom: 6px; }
    .loader-sub { font-size: 13px; color: rgba(241,240,255,.45); margin-bottom: 36px; }
    .loader-bar { width: 210px; height: 4px; background: rgba(255,255,255,.08); border-radius: 4px; overflow: hidden; }
    .loader-prog { height: 100%; background: var(--grad-accent); border-radius: 4px; animation: loadProg 2.2s ease-in-out forwards; }
    @keyframes loadProg { 0% { width: 0; } 100% { width: 100%; } }

    /* LAYOUT */
    #app { display: flex; min-height: 100vh; }

    /* SIDEBAR */
    #sidebar {
      width: var(--sidebar-w); flex-shrink: 0;
      position: fixed; left: 0; top: 0; bottom: 0; z-index: 200;
      background: var(--bg-glass);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      border-right: 1px solid var(--border);
      display: flex; flex-direction: column;
      transition: transform .3s cubic-bezier(.4,0,.2,1);
    }
    #sidebar.hide { transform: translateX(-100%); }
    .sidebar-top {
      padding: 22px 18px 18px;
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; gap: 12px;
    }
    .logo-box {
      width: 46px; height: 46px; border-radius: 16px; flex-shrink: 0;
      background: var(--grad-accent);
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; color: #fff; box-shadow: var(--shadow-btn);
    }
    .logo-label h1 { font-size: 14px; font-weight: 800; color: var(--text-1); line-height: 1.2; }
    .logo-label p { font-size: 11px; color: var(--text-3); margin-top: 1px; }
    .sidebar-nav { flex: 1; overflow-y: auto; padding: 14px 10px; }
    .nav-label {
      font-size: 10px; font-weight: 700; color: var(--text-3);
      text-transform: uppercase; letter-spacing: 1.2px; padding: 10px 10px 5px;
    }
    .nav-btn {
      display: flex; align-items: center; gap: 12px;
      width: 100%; padding: 11px 12px; border-radius: var(--radius-md);
      background: transparent; border: none;
      color: var(--text-2); font-size: 14px; font-weight: 500;
      transition: var(--ease); margin-bottom: 2px; text-align: left;
    }
    .nav-btn i { width: 20px; text-align: center; font-size: 15px; }
    .nav-btn:hover { background: var(--bg-glass-hover); color: var(--text-1); }
    .nav-btn.active { background: rgba(124,58,237,.18); color: var(--purple-light); border: 1px solid rgba(124,58,237,.2); }
    .nav-btn.active i { color: var(--purple); }
    .sidebar-footer { padding: 14px 10px; border-top: 1px solid var(--border); }
    .theme-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 12px;
      background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-md);
    }
    .theme-row-label { font-size: 13px; color: var(--text-2); display: flex; align-items: center; gap: 8px; }
    .sw { position: relative; width: 44px; height: 24px; }
    .sw input { opacity: 0; width: 0; height: 0; }
    .sw-track { position: absolute; inset: 0; background: rgba(255,255,255,.1); border-radius: 24px; transition: .3s; border: 1px solid var(--border); }
    .sw-track::before { content: ''; position: absolute; width: 18px; height: 18px; background: #fff; border-radius: 50%; top: 2px; left: 2px; transition: .3s; }
    .sw input:checked + .sw-track { background: var(--purple); border-color: var(--purple); }
    .sw input:checked + .sw-track::before { transform: translateX(20px); }
    .shortcut-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 8px 10px; }
    .shortcut-item { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--text-3); }
    .kbd { display: inline-flex; align-items: center; justify-content: center; padding: 1px 6px; border-radius: 4px; background: var(--bg-glass); border: 1px solid var(--border); font-size: 10px; font-family: monospace; color: var(--text-2); white-space: nowrap; }
    #sb-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.55); z-index: 199; display: none; backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); }
    #sb-overlay.show { display: block; }

    /* MAIN */
    #main { flex: 1; margin-left: var(--sidebar-w); min-height: 100vh; transition: margin-left .3s cubic-bezier(.4,0,.2,1); }
    #main.full { margin-left: 0; }

    /* TOPBAR */
    .topbar {
      position: sticky; top: 0; z-index: 100;
      background: var(--bg-glass);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px; display: flex; align-items: center; gap: 14px;
    }
    .menu-btn {
      width: 38px; height: 38px; border-radius: var(--radius-sm);
      background: var(--bg-glass); border: 1px solid var(--border);
      color: var(--text-2); display: none;
      align-items: center; justify-content: center; font-size: 16px; transition: var(--ease);
    }
    .menu-btn:hover { background: var(--bg-glass-hover); color: var(--text-1); }
    .search-wrap { flex: 1; max-width: 480px; position: relative; }
    .search-wrap i { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-3); font-size: 13px; }
    .search-wrap input { width: 100%; padding: 10px 14px 10px 40px; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-pill); color: var(--text-1); font-size: 14px; outline: none; transition: var(--ease); }
    .search-wrap input:focus { border-color: var(--purple); box-shadow: 0 0 0 3px rgba(124,58,237,.15); background: var(--bg-glass-hover); }
    .search-wrap input::placeholder { color: var(--text-3); }
    .topbar-right { margin-left: auto; display: flex; align-items: center; gap: 10px; }

    /* BUTTONS */
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 22px; border-radius: var(--radius-pill); font-size: 14px; font-weight: 600; border: none; cursor: pointer; transition: var(--ease); white-space: nowrap; }
    .btn-primary { background: var(--grad-btn); color: #fff; box-shadow: var(--shadow-btn); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(124,58,237,.55); }
    .btn-secondary { background: var(--bg-glass); color: var(--text-2); border: 1px solid var(--border); }
    .btn-secondary:hover { background: var(--bg-glass-hover); color: var(--text-1); border-color: var(--border-accent); }
    .btn-danger { background: linear-gradient(135deg,#dc2626,#b91c1c); color: #fff; box-shadow: 0 4px 16px rgba(220,38,38,.4); }
    .btn-danger:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(220,38,38,.5); }
    .btn-sm { padding: 7px 16px; font-size: 12px; }

    /* VIEWS */
    .view { display: none; animation: vFadeUp .38s cubic-bezier(.4,0,.2,1); }
    .view.active { display: block; }
    @keyframes vFadeUp { from { opacity:0; transform: translateY(18px); } to { opacity:1; transform: translateY(0); } }
    .view-sl { animation: vSlideL .35s cubic-bezier(.4,0,.2,1); }
    .view-sr { animation: vSlideR .35s cubic-bezier(.4,0,.2,1); }
    @keyframes vSlideL { from { opacity:0; transform: translateX(36px); } to { opacity:1; transform: translateX(0); } }
    @keyframes vSlideR { from { opacity:0; transform: translateX(-36px); } to { opacity:1; transform: translateX(0); } }

    /* DASHBOARD */
    .dash-body { padding: 28px 24px; }
    .page-hd { margin-bottom: 26px; }
    .page-hd h2 { font-size: 28px; font-weight: 900; color: var(--text-1); margin-bottom: 4px; }
    .page-hd p { font-size: 14px; color: var(--text-3); }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px,1fr)); gap: 14px; margin-bottom: 30px; }
    .stat-card { background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px; display: flex; align-items: center; gap: 16px; transition: var(--ease); position: relative; overflow: hidden; }
    .stat-card::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--grad-accent); opacity: 0; transition: var(--ease); }
    .stat-card:hover { border-color: var(--border-accent); transform: translateY(-4px); box-shadow: var(--shadow); }
    .stat-card:hover::after { opacity: 1; }
    .stat-ico { width: 54px; height: 54px; border-radius: var(--radius-md); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 22px; }
    .stat-ico.pu { background: rgba(124,58,237,.14); color: var(--purple-light); }
    .stat-ico.bl { background: rgba(37,99,235,.14); color: var(--blue-light); }
    .stat-ico.gr { background: rgba(5,150,105,.14); color: var(--green-light); }
    .stat-ico.or { background: rgba(217,119,6,.14); color: var(--orange-light); }
    .stat-val { font-size: 28px; font-weight: 900; color: var(--text-1); line-height: 1; margin-bottom: 4px; }
    .stat-lbl { font-size: 12px; color: var(--text-3); font-weight: 500; }
    .sec-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
    .sec-hd h3 { font-size: 18px; font-weight: 800; color: var(--text-1); display: flex; align-items: center; gap: 10px; }
    .badge { background: rgba(124,58,237,.2); color: var(--purple-light); padding: 2px 10px; border-radius: var(--radius-pill); font-size: 12px; font-weight: 700; }
    .members-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px,1fr)); gap: 18px; }

    /* MEMBER CARD */
    .member-card { background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 28px 20px; text-align: center; transition: var(--ease); position: relative; overflow: hidden; animation: cardPop .4s cubic-bezier(.34,1.56,.64,1); }
    @keyframes cardPop { from { opacity:0; transform: scale(.85) translateY(20px); } to { opacity:1; transform: scale(1) translateY(0); } }
    .member-card::before { content: ''; position: absolute; inset: 0; background: var(--grad-card); opacity: 0; transition: var(--ease); pointer-events: none; }
    .member-card:hover { border-color: var(--border-accent); transform: translateY(-6px); box-shadow: 0 20px 44px rgba(0,0,0,.35), 0 0 0 1px rgba(124,58,237,.15); }
    .member-card:hover::before { opacity: 1; }
    .card-menu { position: absolute; top: 10px; right: 10px; z-index: 2; opacity: 0; transition: var(--ease); }
    .member-card:hover .card-menu { opacity: 1; }
    .card-menu-btn { width: 30px; height: 30px; border-radius: 8px; background: var(--bg-glass); border: 1px solid var(--border); color: var(--text-2); display: flex; align-items: center; justify-content: center; font-size: 12px; transition: var(--ease); }
    .card-menu-btn:hover { background: var(--red); color: #fff; border-color: var(--red); }
    .member-avatar { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; margin: 0 auto 16px; border: 3px solid rgba(124,58,237,.3); box-shadow: 0 0 24px rgba(124,58,237,.22); position: relative; z-index: 1; }
    .member-avatar-ph { width: 92px; height: 92px; border-radius: 50%; background: var(--grad-accent); display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 800; color: #fff; margin: 0 auto 16px; border: 3px solid rgba(124,58,237,.3); box-shadow: 0 0 24px rgba(124,58,237,.22); position: relative; z-index: 1; }
    .member-name { font-size: 16px; font-weight: 700; color: var(--text-1); margin-bottom: 4px; position: relative; z-index:1; }
    .member-doc-sub { font-size: 12px; color: var(--text-3); margin-bottom: 16px; position: relative; z-index:1; }
    .access-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: var(--radius-pill); background: var(--grad-btn); color: #fff; font-size: 13px; font-weight: 700; border: none; cursor: pointer; box-shadow: var(--shadow-btn); transition: var(--ease); position: relative; z-index: 1; font-family: var(--font); }
    .access-btn:hover { transform: scale(1.06); box-shadow: 0 8px 28px rgba(124,58,237,.55); }
    .access-label { font-size: 11px; color: var(--text-3); margin-top: 10px; position: relative; z-index:1; }
    .empty { text-align: center; padding: 64px 20px; color: var(--text-3); grid-column: 1/-1; }
    .empty-ico { font-size: 58px; margin-bottom: 18px; opacity: .25; }
    .empty h3 { font-size: 20px; font-weight: 700; color: var(--text-2); margin-bottom: 8px; }
    .empty p { font-size: 14px; margin-bottom: 24px; }

    /* MEMBER DOCS VIEW */
    .member-topbar { background: var(--bg-glass); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border-bottom: 1px solid var(--border); padding: 18px 24px; display: flex; align-items: center; gap: 14px; }
    .member-ava-sm { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(124,58,237,.35); flex-shrink: 0; }
    .member-ava-ph-sm { width: 52px; height: 52px; border-radius: 50%; background: var(--grad-accent); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: #fff; flex-shrink: 0; }
    .member-topbar-info h2 { font-size: 18px; font-weight: 800; color: var(--text-1); }
    .member-topbar-info p { font-size: 13px; color: var(--text-3); }
    .member-topbar-right { margin-left: auto; display: flex; gap: 10px; }
    .doc-body { padding: 22px 24px; }
    .doc-search { position: relative; margin-bottom: 22px; }
    .doc-search i { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--text-3); }
    .doc-search input { width: 100%; padding: 12px 16px 12px 44px; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text-1); font-size: 14px; outline: none; transition: var(--ease); }
    .doc-search input:focus { border-color: var(--purple); box-shadow: 0 0 0 3px rgba(124,58,237,.15); }
    .doc-search input::placeholder { color: var(--text-3); }
    .docs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px,1fr)); gap: 16px; }

    /* DOC CARD */
    .doc-card { background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 18px; transition: var(--ease); animation: cardPop .3s ease; position: relative; }
    .doc-card::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--grad-accent); border-radius: 3px 0 0 3px; opacity: 0; transition: var(--ease); }
    .doc-card:hover { border-color: var(--border-accent); transform: translateY(-3px); box-shadow: var(--shadow-card); }
    .doc-card:hover::before { opacity: 1; }
    .doc-card-top { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 14px; }
    .doc-file-ico { width: 48px; height: 48px; border-radius: var(--radius-sm); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 20px; }
    .fi-pdf { background: rgba(220,38,38,.14); color: var(--red-light); }
    .fi-img { background: rgba(5,150,105,.14); color: var(--green-light); }
    .fi-doc { background: rgba(37,99,235,.14); color: var(--blue-light); }
    .fi-txt { background: rgba(217,119,6,.14); color: var(--orange-light); }
    .fi-zip { background: rgba(124,58,237,.14); color: var(--purple-light); }
    .fi-other { background: rgba(156,163,175,.14); color: #9ca3af; }
    .doc-info { flex: 1; min-width: 0; }
    .doc-title { font-size: 15px; font-weight: 700; color: var(--text-1); margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .doc-meta { font-size: 11px; color: var(--text-3); display: flex; gap: 10px; flex-wrap: wrap; }
    .doc-meta span { display: flex; align-items: center; gap: 4px; }
    .doc-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .da-btn { flex: 1; min-width: 60px; padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; transition: var(--ease); font-family: var(--font); }
    .da-prev { background: rgba(79,70,229,.14); color: #818cf8; border: 1px solid rgba(79,70,229,.2); }
    .da-prev:hover { background: rgba(79,70,229,.3); color: #fff; }
    .da-dl { background: rgba(5,150,105,.14); color: var(--green-light); border: 1px solid rgba(5,150,105,.2); }
    .da-dl:hover { background: rgba(5,150,105,.3); color: #fff; }
    .da-ren { background: rgba(217,119,6,.14); color: var(--orange-light); border: 1px solid rgba(217,119,6,.2); }
    .da-ren:hover { background: rgba(217,119,6,.3); color: #fff; }
    .da-del { background: rgba(220,38,38,.14); color: var(--red-light); border: 1px solid rgba(220,38,38,.2); }
    .da-del:hover { background: rgba(220,38,38,.3); color: #fff; }

    /* SETTINGS */
    .settings-body { padding: 28px 24px; max-width: 720px; }
    .settings-section { background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px; margin-bottom: 18px; }
    .settings-section h3 { font-size: 15px; font-weight: 800; color: var(--text-1); display: flex; align-items: center; gap: 10px; padding-bottom: 14px; border-bottom: 1px solid var(--border); margin-bottom: 16px; }
    .settings-section h3 i { color: var(--purple); }
    .settings-row { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--border); }
    .settings-row:last-child { border-bottom: none; padding-bottom: 0; }
    .sr-info h4 { font-size: 14px; font-weight: 600; color: var(--text-1); margin-bottom: 2px; }
    .sr-info p { font-size: 12px; color: var(--text-3); }

    /* MODALS */
    .overlay { position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.72); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; padding: 20px; opacity: 0; visibility: hidden; transition: opacity .3s ease, visibility .3s ease; }
    .overlay.open { opacity: 1; visibility: visible; }
    .modal { background: var(--bg-modal); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 30px; width: 100%; max-width: 480px; max-height: 92vh; overflow-y: auto; transform: scale(.9) translateY(18px); transition: transform .32s cubic-bezier(.34,1.56,.64,1); }
    .overlay.open .modal { transform: scale(1) translateY(0); }
    .modal-lg { max-width: 620px; }
    .modal-xl { max-width: 92vw; width: 900px; }
    .modal-sm { max-width: 400px; }
    .modal-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
    .modal-ttl { font-size: 19px; font-weight: 800; color: var(--text-1); display: flex; align-items: center; gap: 10px; }
    .modal-ttl i { color: var(--purple); }
    .modal-close { width: 36px; height: 36px; border-radius: var(--radius-sm); background: var(--bg-glass); border: 1px solid var(--border); color: var(--text-2); display: flex; align-items: center; justify-content: center; font-size: 15px; transition: var(--ease); }
    .modal-close:hover { background: var(--red); color: #fff; border-color: var(--red); }
    .modal-footer { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border); }
    .form-g { margin-bottom: 18px; }
    .form-lbl { display: block; font-size: 11px; font-weight: 700; color: var(--text-2); text-transform: uppercase; letter-spacing: .6px; margin-bottom: 8px; }
    .form-inp { width: 100%; padding: 12px 14px; background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text-1); font-size: 14px; outline: none; transition: var(--ease); }
    .form-inp:focus { border-color: var(--purple); box-shadow: 0 0 0 3px rgba(124,58,237,.15); background: var(--bg-glass-hover); }
    .form-inp::placeholder { color: var(--text-3); }
    .photo-drop { border: 2px dashed var(--border); border-radius: var(--radius-lg); padding: 28px; text-align: center; cursor: pointer; transition: var(--ease); position: relative; }
    .photo-drop:hover { border-color: var(--purple); background: rgba(124,58,237,.05); }
    .photo-drop input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
    .photo-drop-ico { font-size: 36px; color: var(--text-3); margin-bottom: 10px; }
    .photo-drop-txt { font-size: 14px; color: var(--text-2); margin-bottom: 3px; }
    .photo-drop-hint { font-size: 12px; color: var(--text-3); }
    .photo-prev { width: 78px; height: 78px; border-radius: 50%; object-fit: cover; margin: 0 auto 10px; display: none; border: 3px solid rgba(124,58,237,.3); }
    .file-drop { border: 2px dashed var(--border); border-radius: var(--radius-lg); padding: 36px; text-align: center; cursor: pointer; transition: var(--ease); position: relative; }
    .file-drop:hover, .file-drop.dragover { border-color: var(--purple); background: rgba(124,58,237,.06); }
    .file-drop input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
    .file-drop-ico { font-size: 46px; color: var(--purple); opacity: .6; margin-bottom: 14px; }
    .file-drop-txt { font-size: 16px; font-weight: 600; color: var(--text-1); margin-bottom: 6px; }
    .file-drop-hint { font-size: 13px; color: var(--text-3); }
    .file-info-row { display: none; align-items: center; gap: 12px; padding: 12px; background: rgba(124,58,237,.1); border: 1px solid rgba(124,58,237,.2); border-radius: var(--radius-md); margin-top: 12px; }
    .file-info-row.show { display: flex; }
    .file-info-row i { font-size: 24px; color: var(--purple); }
    .file-info-name { font-size: 13px; font-weight: 600; color: var(--text-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .file-info-size { font-size: 11px; color: var(--text-3); }
    .file-info-clear { background: none; border: none; color: var(--text-3); font-size: 16px; margin-left: auto; }
    .file-info-clear:hover { color: var(--red-light); }
    .chip-wrap { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
    .chip { padding: 5px 13px; border-radius: var(--radius-pill); background: var(--bg-glass); border: 1px solid var(--border); font-size: 12px; color: var(--text-2); cursor: pointer; transition: var(--ease); }
    .chip:hover { background: rgba(124,58,237,.16); border-color: var(--border-accent); color: var(--purple-light); }
    .upload-bar { height: 4px; background: rgba(255,255,255,.08); border-radius: 4px; overflow: hidden; margin-top: 14px; display: none; }
    .upload-bar.show { display: block; }
    .upload-prog { height: 100%; background: var(--grad-accent); border-radius: 4px; width: 0; transition: width .25s ease; }
    .confirm-ico { width: 60px; height: 60px; border-radius: 50%; background: rgba(220,38,38,.1); display: flex; align-items: center; justify-content: center; font-size: 24px; color: var(--red-light); margin: 0 auto 18px; }
    .confirm-txt { text-align: center; }
    .confirm-txt h3 { font-size: 18px; font-weight: 800; color: var(--text-1); margin-bottom: 8px; }
    .confirm-txt p { font-size: 14px; color: var(--text-3); }
    .preview-box { background: rgba(0,0,0,.3); border-radius: var(--radius-md); overflow: hidden; display: flex; align-items: center; justify-content: center; min-height: 380px; max-height: 72vh; }
    .preview-box img { max-width: 100%; max-height: 72vh; object-fit: contain; }
    .preview-box iframe { width: 100%; height: 72vh; border: none; }
    .preview-box pre { padding: 20px; color: var(--text-1); font-size: 13px; line-height: 1.7; white-space: pre-wrap; word-wrap: break-word; max-height: 72vh; overflow: auto; width: 100%; }
    .preview-unsupported { text-align: center; padding: 40px; color: var(--text-3); width: 100%; }
    .preview-unsupported i { font-size: 72px; opacity: .25; display: block; margin-bottom: 16px; }
    .preview-unsupported h3 { font-size: 17px; color: var(--text-2); margin-bottom: 8px; }
    .preview-unsupported p { font-size: 13px; margin-bottom: 20px; }

    /* TOAST */
    #toasts { position: fixed; bottom: 24px; right: 24px; z-index: 9000; display: flex; flex-direction: column; gap: 10px; pointer-events: none; }
    .toast { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--bg-glass); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow); min-width: 270px; max-width: 370px; pointer-events: all; animation: toastIn .38s cubic-bezier(.34,1.56,.64,1); }
    .toast.out { animation: toastOut .3s ease forwards; }
    @keyframes toastIn { from { opacity:0; transform: translateX(90px) scale(.85); } to { opacity:1; transform: translateX(0) scale(1); } }
    @keyframes toastOut { from { opacity:1; transform: translateX(0) scale(1); } to { opacity:0; transform: translateX(90px) scale(.85); } }
    .toast-ico { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }
    .toast.success .toast-ico { background: rgba(5,150,105,.2); color: var(--green-light); }
    .toast.error   .toast-ico { background: rgba(220,38,38,.2); color: var(--red-light); }
    .toast.info    .toast-ico { background: rgba(37,99,235,.2); color: var(--blue-light); }
    .toast.warning .toast-ico { background: rgba(217,119,6,.2); color: var(--orange-light); }
    .toast-body { flex: 1; }
    .toast-ttl { font-size: 14px; font-weight: 700; color: var(--text-1); }
    .toast-msg { font-size: 12px; color: var(--text-3); }
    .toast-x { background: none; border: none; color: var(--text-3); font-size: 12px; border-radius: 4px; padding: 2px 4px; }
    .toast-x:hover { background: var(--bg-glass); color: var(--text-1); }

    /* FAB */
    .fab { position: fixed; bottom: 28px; right: 28px; z-index: 300; width: 58px; height: 58px; border-radius: 50%; border: none; background: var(--grad-btn); color: #fff; font-size: 22px; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-btn); transition: var(--ease); }
    .fab:hover { transform: scale(1.12) rotate(45deg); box-shadow: 0 10px 36px rgba(124,58,237,.65); }

    /* RESPONSIVE */
    @media (max-width: 780px) {
      #sidebar { transform: translateX(-100%); }
      #sidebar.mobile-open { transform: translateX(0); }
      #main { margin-left: 0 !important; }
      .menu-btn { display: flex !important; }
      .members-grid { grid-template-columns: repeat(auto-fill, minmax(160px,1fr)); gap: 12px; }
      .docs-grid { grid-template-columns: 1fr; }
      .stats-grid { grid-template-columns: repeat(2,1fr); }
      .topbar { padding: 12px 16px; }
      .dash-body { padding: 18px 16px; }
      .doc-body { padding: 16px; }
      #toasts { right: 12px; bottom: 80px; }
    }
    @media (max-width: 480px) {
      .stats-grid { grid-template-columns: 1fr; }
      .members-grid { grid-template-columns: repeat(2,1fr); gap: 10px; }
      .member-card { padding: 20px 14px; }
      .member-avatar, .member-avatar-ph { width: 72px; height: 72px; font-size: 24px; }
      .modal { padding: 22px 16px; }
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
</head>
<body>

<!-- LOADER -->
<div id="loader">
  <div class="loader-icon"><i class="fas fa-folder-open"></i></div>
  <div class="loader-title">Family Document Manager</div>
  <div class="loader-sub">Initializing your secure local vault…</div>
  <div class="loader-bar"><div class="loader-prog"></div></div>
</div>

<!-- APP -->
<div id="app">
  <div id="sb-overlay" onclick="closeMobileSb()"></div>

  <!-- SIDEBAR -->
  <aside id="sidebar">
    <div class="sidebar-top">
      <div class="logo-box"><i class="fas fa-folder-open"></i></div>
      <div class="logo-label">
        <h1>Family Docs</h1>
        <p>Document Manager</p>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-label">Navigation</div>
      <button class="nav-btn active" id="nav-dash" onclick="showView('dash')"><i class="fas fa-home"></i> Dashboard</button>
      <button class="nav-btn" id="nav-settings" onclick="showView('settings')"><i class="fas fa-cog"></i> Settings</button>
      <div class="nav-label" style="margin-top:14px">Quick Actions</div>
      <button class="nav-btn" onclick="openAddMember()"><i class="fas fa-user-plus"></i> Add Member</button>
      <button class="nav-btn" id="sb-upload" style="display:none" onclick="openUploadModal()"><i class="fas fa-upload"></i> Upload Document</button>
      <div class="nav-label" style="margin-top:14px">Data</div>
      <button class="nav-btn" onclick="exportData()"><i class="fas fa-file-export"></i> Export Backup</button>
      <button class="nav-btn" onclick="triggerImport()"><i class="fas fa-file-import"></i> Import Backup</button>
      <input type="file" id="import-inp" accept=".json" style="display:none" onchange="importData(event)">
      <div class="nav-label" style="margin-top:14px">Shortcuts</div>
      <div class="shortcut-grid">
        <div class="shortcut-item"><span class="kbd">Ctrl+N</span><span>New Member</span></div>
        <div class="shortcut-item"><span class="kbd">Ctrl+U</span><span>Upload</span></div>
        <div class="shortcut-item"><span class="kbd">Ctrl+F</span><span>Search</span></div>
        <div class="shortcut-item"><span class="kbd">Ctrl+E</span><span>Export</span></div>
        <div class="shortcut-item"><span class="kbd">Esc</span><span>Close</span></div>
        <div class="shortcut-item"><span class="kbd">Alt+&#8592;</span><span>Back</span></div>
      </div>
    </nav>
    <div class="sidebar-footer">
      <div class="theme-row">
        <div class="theme-row-label"><i class="fas fa-moon"></i> Dark Mode</div>
        <label class="sw"><input type="checkbox" id="theme-sw" onchange="toggleTheme(this.checked)"><span class="sw-track"></span></label>
      </div>
    </div>
  </aside>

  <!-- MAIN -->
  <main id="main">

    <!-- DASHBOARD VIEW -->
    <div class="view active" id="view-dash">
      <div class="topbar">
        <button class="menu-btn" style="display:none" onclick="toggleMobileSb()"><i class="fas fa-bars"></i></button>
        <div class="search-wrap"><i class="fas fa-search"></i><input type="text" id="member-search" placeholder="Search family members…" oninput="filterMembers(this.value)"></div>
        <div class="topbar-right"><button class="btn btn-primary" onclick="openAddMember()"><i class="fas fa-user-plus"></i><span>Add Member</span></button></div>
      </div>
      <div class="dash-body">
        <div class="page-hd"><h2>Family Dashboard</h2><p>Manage your family's important documents — secure, local, private</p></div>
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-ico pu"><i class="fas fa-users"></i></div><div><div class="stat-val" id="s-members">0</div><div class="stat-lbl">Family Members</div></div></div>
          <div class="stat-card"><div class="stat-ico bl"><i class="fas fa-file-alt"></i></div><div><div class="stat-val" id="s-docs">0</div><div class="stat-lbl">Total Documents</div></div></div>
          <div class="stat-card"><div class="stat-ico gr"><i class="fas fa-hdd"></i></div><div><div class="stat-val" id="s-storage">0 B</div><div class="stat-lbl">Storage Used</div></div></div>
          <div class="stat-card"><div class="stat-ico or"><i class="fas fa-shield-alt"></i></div><div><div class="stat-val">Local</div><div class="stat-lbl">Private &amp; Secure</div></div></div>
        </div>
        <div class="sec-hd"><h3><i class="fas fa-users" style="color:var(--purple)"></i>Family Members<span class="badge" id="member-badge">0</span></h3></div>
        <div class="members-grid" id="members-grid">
          <div class="empty" id="members-empty">
            <div class="empty-ico"><i class="fas fa-users"></i></div>
            <h3>No Family Members Yet</h3><p>Add your first family member to get started</p>
            <button class="btn btn-primary" onclick="openAddMember()"><i class="fas fa-user-plus"></i> Add First Member</button>
          </div>
        </div>
      </div>
    </div>

    <!-- MEMBER DOCS VIEW -->
    <div class="view" id="view-member">
      <div class="member-topbar">
        <button class="btn btn-secondary btn-sm" onclick="goBack()"><i class="fas fa-arrow-left"></i> Back</button>
        <div id="m-ava-wrap"></div>
        <div class="member-topbar-info"><h2 id="m-name">Member</h2><p id="m-count">0 documents</p></div>
        <div class="member-topbar-right"><button class="btn btn-primary" onclick="openUploadModal()"><i class="fas fa-upload"></i><span>Upload</span></button></div>
      </div>
      <div class="doc-body">
        <div class="doc-search"><i class="fas fa-search"></i><input type="text" id="doc-search" placeholder="Search documents by title…" oninput="filterDocs(this.value)"></div>
        <div class="docs-grid" id="docs-grid"></div>
        <div class="empty" id="docs-empty" style="display:none">
          <div class="empty-ico"><i class="fas fa-file-upload"></i></div>
          <h3>No Documents Yet</h3><p>Upload the first document for this member</p>
          <button class="btn btn-primary" onclick="openUploadModal()"><i class="fas fa-upload"></i> Upload Document</button>
        </div>
      </div>
    </div>

    <!-- SETTINGS VIEW -->
    <div class="view" id="view-settings">
      <div class="topbar">
        <button class="menu-btn" style="display:none" onclick="toggleMobileSb()"><i class="fas fa-bars"></i></button>
        <span style="font-size:18px;font-weight:800;color:var(--text-1)">Settings</span>
      </div>
      <div class="settings-body">
        <div class="page-hd" style="padding-top:8px"><h2>Settings</h2><p>Preferences, data management, and statistics</p></div>
        <div class="settings-section">
          <h3><i class="fas fa-palette"></i> Appearance</h3>
          <div class="settings-row">
            <div class="sr-info"><h4>Theme Mode</h4><p>Switch between dark and light mode</p></div>
            <label class="sw"><input type="checkbox" id="theme-sw-s" onchange="toggleTheme(this.checked)"><span class="sw-track"></span></label>
          </div>
        </div>
        <div class="settings-section">
          <h3><i class="fas fa-database"></i> Data Management</h3>
          <div class="settings-row"><div class="sr-info"><h4>Export Backup</h4><p>Download all data as a JSON file</p></div><button class="btn btn-secondary btn-sm" onclick="exportData()"><i class="fas fa-download"></i> Export</button></div>
          <div class="settings-row"><div class="sr-info"><h4>Import Backup</h4><p>Restore from a previously exported JSON</p></div><button class="btn btn-secondary btn-sm" onclick="triggerImport()"><i class="fas fa-upload"></i> Import</button></div>
          <div class="settings-row"><div class="sr-info"><h4>Clear All Data</h4><p>Permanently delete all members and documents</p></div><button class="btn btn-danger btn-sm" onclick="clearAll()"><i class="fas fa-trash"></i> Clear</button></div>
        </div>
        <div class="settings-section">
          <h3><i class="fas fa-chart-pie"></i> Statistics</h3>
          <div class="settings-row"><div class="sr-info"><h4>Total Members</h4></div><strong id="ss-members" style="color:var(--text-1)">0</strong></div>
          <div class="settings-row"><div class="sr-info"><h4>Total Documents</h4></div><strong id="ss-docs" style="color:var(--text-1)">0</strong></div>
          <div class="settings-row"><div class="sr-info"><h4>Storage Used</h4></div><strong id="ss-storage" style="color:var(--text-1)">0 B</strong></div>
        </div>
        <div class="settings-section">
          <h3><i class="fas fa-info-circle"></i> About</h3>
          <div class="settings-row"><div class="sr-info"><h4>Family Document Manager</h4><p>Version 1.0.0 — Production ready, single file</p></div><span style="color:var(--text-3);font-size:13px">v1.0.0</span></div>
          <div class="settings-row"><div class="sr-info"><h4>Storage Engine</h4><p>IndexedDB — no cloud, fully private, works offline</p></div><span style="color:var(--green-light);font-size:13px"><i class="fas fa-lock"></i> Private</span></div>
          <div class="settings-row"><div class="sr-info"><h4>Keyboard Shortcuts</h4><p>Ctrl+N: Add Member · Ctrl+U: Upload · Ctrl+F: Search · Ctrl+E: Export · Esc: Close · Alt+&#8592;: Back</p></div></div>
        </div>
      </div>
    </div>
  </main>
</div>

<!-- FAB -->
<button class="fab" id="fab" onclick="fabClick()" title="Add Member (Ctrl+N)"><i class="fas fa-plus"></i></button>

<!-- MODALS -->
<!-- Add Member -->
<div class="overlay" id="m-add-member">
  <div class="modal">
    <div class="modal-hd">
      <div class="modal-ttl"><i class="fas fa-user-plus"></i> Add Family Member</div>
      <button class="modal-close" onclick="closeModal('m-add-member')"><i class="fas fa-times"></i></button>
    </div>
    <div class="form-g">
      <label class="form-lbl">Profile Photo (optional)</label>
      <div class="photo-drop" id="photo-drop">
        <input type="file" id="photo-inp" accept="image/*" onchange="onPhotoSelect(event)">
        <img id="photo-prev" class="photo-prev" alt="">
        <div id="photo-ph"><div class="photo-drop-ico"><i class="fas fa-camera"></i></div><div class="photo-drop-txt">Click to upload a photo</div><div class="photo-drop-hint">JPG, PNG, WEBP supported</div></div>
      </div>
    </div>
    <div class="form-g">
      <label class="form-lbl">Member Name <span style="color:var(--red-light)">*</span></label>
      <input type="text" class="form-inp" id="member-name-inp" placeholder="e.g. Father, Mother, Sister…" maxlength="60">
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal('m-add-member')">Cancel</button>
      <button class="btn btn-primary" onclick="saveMember()"><i class="fas fa-save"></i> Save Member</button>
    </div>
  </div>
</div>

<!-- Upload Document -->
<div class="overlay" id="m-upload">
  <div class="modal modal-lg">
    <div class="modal-hd">
      <div class="modal-ttl"><i class="fas fa-upload"></i> Upload Document</div>
      <button class="modal-close" onclick="closeModal('m-upload')"><i class="fas fa-times"></i></button>
    </div>
    <div class="form-g">
      <label class="form-lbl">Select File <span style="color:var(--red-light)">*</span></label>
      <div class="file-drop" id="file-drop">
        <input type="file" id="file-inp" accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.7z,.mp4,.mp3,.svg,.bmp" onchange="onFileSelect(event)">
        <div class="file-drop-ico"><i class="fas fa-cloud-upload-alt"></i></div>
        <div class="file-drop-txt">Drop file here or click to browse</div>
        <div class="file-drop-hint">PDF, Images, Word, Excel, PowerPoint, ZIP, TXT and more</div>
      </div>
      <div class="file-info-row" id="file-info-row">
        <i class="fas fa-file" id="file-info-ico"></i>
        <div style="flex:1;min-width:0"><div class="file-info-name" id="file-info-name">file.pdf</div><div class="file-info-size" id="file-info-size">0 KB</div></div>
        <button class="file-info-clear" onclick="clearFile()"><i class="fas fa-times"></i></button>
      </div>
    </div>
    <div class="form-g">
      <label class="form-lbl">Document Title <span style="color:var(--red-light)">*</span></label>
      <input type="text" class="form-inp" id="doc-title-inp" placeholder="e.g. Aadhaar Card, PAN Card…">
      <div class="chip-wrap">
        <span class="chip" onclick="setTitle('Aadhaar Card')">Aadhaar Card</span>
        <span class="chip" onclick="setTitle('PAN Card')">PAN Card</span>
        <span class="chip" onclick="setTitle('Passport')">Passport</span>
        <span class="chip" onclick="setTitle('Driving License')">Driving License</span>
        <span class="chip" onclick="setTitle('Voter ID')">Voter ID</span>
        <span class="chip" onclick="setTitle('Birth Certificate')">Birth Certificate</span>
        <span class="chip" onclick="setTitle('10th Marksheet')">10th Marksheet</span>
        <span class="chip" onclick="setTitle('12th Marksheet')">12th Marksheet</span>
        <span class="chip" onclick="setTitle('Graduation Certificate')">Graduation Certificate</span>
        <span class="chip" onclick="setTitle('Bank Passbook')">Bank Passbook</span>
        <span class="chip" onclick="setTitle('Electricity Bill')">Electricity Bill</span>
        <span class="chip" onclick="setTitle('Medical Report')">Medical Report</span>
        <span class="chip" onclick="setTitle('Income Certificate')">Income Certificate</span>
        <span class="chip" onclick="setTitle('Domicile Certificate')">Domicile Certificate</span>
        <span class="chip" onclick="setTitle('Ration Card')">Ration Card</span>
        <span class="chip" onclick="setTitle('Insurance Paper')">Insurance Paper</span>
        <span class="chip" onclick="setTitle('Property Paper')">Property Paper</span>
        <span class="chip" onclick="setTitle('Marriage Certificate')">Marriage Certificate</span>
        <span class="chip" onclick="setTitle('Caste Certificate')">Caste Certificate</span>
        <span class="chip" onclick="setTitle('NOC Letter')">NOC Letter</span>
      </div>
    </div>
    <div class="upload-bar" id="upload-bar"><div class="upload-prog" id="upload-prog"></div></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal('m-upload')">Cancel</button>
      <button class="btn btn-primary" id="upload-btn" onclick="uploadDoc()"><i class="fas fa-upload"></i> Upload Document</button>
    </div>
  </div>
</div>

<!-- Rename -->
<div class="overlay" id="m-rename">
  <div class="modal modal-sm">
    <div class="modal-hd">
      <div class="modal-ttl"><i class="fas fa-edit"></i> Rename Document</div>
      <button class="modal-close" onclick="closeModal('m-rename')"><i class="fas fa-times"></i></button>
    </div>
    <div class="form-g">
      <label class="form-lbl">New Title</label>
      <input type="text" class="form-inp" id="rename-inp" placeholder="Enter new document title" onkeydown="if(event.key==='Enter')confirmRename()">
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal('m-rename')">Cancel</button>
      <button class="btn btn-primary" onclick="confirmRename()"><i class="fas fa-check"></i> Rename</button>
    </div>
  </div>
</div>

<!-- Confirm -->
<div class="overlay" id="m-confirm">
  <div class="modal modal-sm">
    <div class="confirm-ico"><i class="fas fa-trash-alt"></i></div>
    <div class="confirm-txt"><h3 id="conf-title">Confirm</h3><p id="conf-msg">Are you sure?</p></div>
    <div class="modal-footer" style="justify-content:center">
      <button class="btn btn-secondary" onclick="closeModal('m-confirm')">Cancel</button>
      <button class="btn btn-danger" onclick="execConfirm()"><i class="fas fa-trash"></i> Delete</button>
    </div>
  </div>
</div>

<!-- Preview -->
<div class="overlay" id="m-preview">
  <div class="modal modal-xl">
    <div class="modal-hd">
      <div class="modal-ttl"><i class="fas fa-eye"></i> <span id="prev-title">Preview</span></div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-secondary btn-sm" onclick="dlPreview()"><i class="fas fa-download"></i> Download</button>
        <button class="modal-close" onclick="closeModal('m-preview')"><i class="fas fa-times"></i></button>
      </div>
    </div>
    <div class="preview-box" id="prev-box"></div>
  </div>
</div>

<div id="toasts"></div>

<script>
'use strict';

/* ============ INDEXEDDB ============ */
const DB_NAME = 'FamilyDocManager', DB_VER = 1;
let db = null;

function openDB() {
  return new Promise((res, rej) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = e => {
      const d = e.target.result;
      if (!d.objectStoreNames.contains('members')) {
        d.createObjectStore('members', { keyPath: 'id', autoIncrement: true }).createIndex('createdAt','createdAt');
      }
      if (!d.objectStoreNames.contains('documents')) {
        const ds = d.createObjectStore('documents', { keyPath: 'id', autoIncrement: true });
        ds.createIndex('memberId','memberId');
        ds.createIndex('uploadedAt','uploadedAt');
      }
    };
    req.onsuccess = e => { db = e.target.result; res(db); };
    req.onerror   = () => rej(req.error);
  });
}

const idb = {
  tx: (store, mode='readonly') => db.transaction(store, mode).objectStore(store),
  all: store => new Promise((r,j) => { const q = idb.tx(store).getAll(); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }),
  get: (store, id) => new Promise((r,j) => { const q = idb.tx(store).get(id); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }),
  byIdx: (store, idx, val) => new Promise((r,j) => { const q = idb.tx(store).index(idx).getAll(val); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }),
  add: (store, data) => new Promise((r,j) => { const q = idb.tx(store,'readwrite').add(data); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }),
  put: (store, data) => new Promise((r,j) => { const q = idb.tx(store,'readwrite').put(data); q.onsuccess=()=>r(q.result); q.onerror=()=>j(q.error); }),
  del: (store, id) => new Promise((r,j) => { const q = idb.tx(store,'readwrite').delete(id); q.onsuccess=()=>r(); q.onerror=()=>j(q.error); }),
  clear: store => new Promise((r,j) => { const q = idb.tx(store,'readwrite').clear(); q.onsuccess=()=>r(); q.onerror=()=>j(q.error); }),
};

/* ============ STATE ============ */
let members=[], documents=[], curView='dash', curMemberId=null, curMember=null;
let selPhoto=null, selFile=null, renameId=null, prevDocData=null, confirmCb=null;

/* ============ INIT ============ */
async function init() {
  try {
    await openDB();
    await loadDashboard();
    setupPWA();
    setupKeys();
    loadTheme();
    setTimeout(() => document.getElementById('loader').classList.add('gone'), 2100);
  } catch(err) {
    console.error(err);
    toast('error','Database Error','Could not open local database.');
    setTimeout(() => document.getElementById('loader').classList.add('gone'), 1500);
  }
}

/* ============ VIEWS ============ */
function showView(name, anim) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active','view-sl','view-sr'));
  const el = document.getElementById('view-' + name);
  if (!el) return;
  el.classList.add('active');
  if (anim==='l') el.classList.add('view-sl');
  else if (anim==='r') el.classList.add('view-sr');
  curView = name;
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + name);
  if (nb) nb.classList.add('active');
  const fab = document.getElementById('fab');
  const sbUp = document.getElementById('sb-upload');
  if (name === 'member') {
    fab.innerHTML = '<i class="fas fa-upload"></i>';
    fab.title = 'Upload Document (Ctrl+U)';
    sbUp.style.display = 'flex';
  } else {
    fab.innerHTML = '<i class="fas fa-plus"></i>';
    fab.title = 'Add Member (Ctrl+N)';
    sbUp.style.display = 'none';
  }
  if (name==='settings') updateSettingsStats();
  closeMobileSb();
}

function goBack() { showView('dash','r'); loadDashboard(); }
function fabClick() { curView==='member' ? openUploadModal() : openAddMember(); }

/* ============ DASHBOARD ============ */
async function loadDashboard() {
  members   = await idb.all('members');
  documents = await idb.all('documents');
  renderMembers(members);
  updateStats();
}

function renderMembers(list) {
  const grid  = document.getElementById('members-grid');
  const empty = document.getElementById('members-empty');
  const badge = document.getElementById('member-badge');
  badge.textContent = list.length;
  grid.querySelectorAll('.member-card').forEach(c => c.remove());
  if (!list.length) { empty.style.display='block'; return; }
  empty.style.display = 'none';
  list.forEach(m => {
    const cnt = documents.filter(d => d.memberId===m.id).length;
    grid.appendChild(buildMemberCard(m, cnt));
  });
}

function buildMemberCard(m, cnt) {
  const div = document.createElement('div');
  div.className = 'member-card';
  div.dataset.mid = m.id;
  const initials = m.name.split(' ').map(w=>w[0]||'').join('').toUpperCase().slice(0,2)||'?';
  const ava = m.photo
    ? '<img src="'+m.photo+'" class="member-avatar" alt="'+esc(m.name)+'">'
    : '<div class="member-avatar-ph">'+initials+'</div>';
  div.innerHTML = '<div class="card-menu"><button class="card-menu-btn" onclick="deleteMember(event,'+m.id+')" title="Delete member"><i class="fas fa-trash"></i></button></div>'+ava+'<div class="member-name">'+esc(m.name)+'</div><div class="member-doc-sub">'+cnt+' document'+(cnt!==1?'s':'')+'</div><button class="access-btn" onclick="openMemberDocs('+m.id+')"><i class="fas fa-folder-open"></i> Access Documents</button><div class="access-label">All Documents Access</div>';
  return div;
}

function filterMembers(q) {
  q = q.toLowerCase().trim();
  renderMembers(q ? members.filter(m=>m.name.toLowerCase().includes(q)) : members);
}

function updateStats() {
  const storage = documents.reduce((s,d)=>s+(d.size||0),0);
  document.getElementById('s-members').textContent = members.length;
  document.getElementById('s-docs').textContent    = documents.length;
  document.getElementById('s-storage').textContent = fmtSize(storage);
}

function updateSettingsStats() {
  const storage = documents.reduce((s,d)=>s+(d.size||0),0);
  document.getElementById('ss-members').textContent = members.length;
  document.getElementById('ss-docs').textContent    = documents.length;
  document.getElementById('ss-storage').textContent = fmtSize(storage);
}

/* ============ MEMBER MANAGEMENT ============ */
function openAddMember() {
  selPhoto = null;
  document.getElementById('member-name-inp').value = '';
  document.getElementById('photo-inp').value = '';
  document.getElementById('photo-prev').style.display = 'none';
  document.getElementById('photo-ph').style.display   = 'block';
  openModal('m-add-member');
  setTimeout(()=>document.getElementById('member-name-inp').focus(),300);
}

function onPhotoSelect(e) {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith('image/')) { toast('warning','Invalid File','Please select an image file.'); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    selPhoto = ev.target.result;
    const p = document.getElementById('photo-prev');
    p.src = selPhoto; p.style.display = 'block';
    document.getElementById('photo-ph').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

async function saveMember() {
  const name = document.getElementById('member-name-inp').value.trim();
  if (!name) { toast('warning','Required','Please enter a member name.'); document.getElementById('member-name-inp').focus(); return; }
  try {
    const member = { name, photo: selPhoto||null, createdAt: new Date().toISOString() };
    const id = await idb.add('members', member);
    member.id = id;
    members.push(member);
    closeModal('m-add-member');
    document.getElementById('members-empty').style.display = 'none';
    document.getElementById('members-grid').appendChild(buildMemberCard(member,0));
    document.getElementById('member-badge').textContent = members.length;
    updateStats();
    toast('success','Member Added', name+' has been added.');
  } catch(err) { console.error(err); toast('error','Error','Failed to save member.'); }
}

function deleteMember(e, id) {
  e.stopPropagation();
  const m = members.find(x=>x.id===id);
  if (!m) return;
  const cnt = documents.filter(d=>d.memberId===id).length;
  showConfirm('Delete Member','Delete "'+m.name+'"? This also removes '+cnt+' associated document'+(cnt!==1?'s':'')+'.', async () => {
    try {
      for (const doc of documents.filter(d=>d.memberId===id)) await idb.del('documents',doc.id);
      await idb.del('members',id);
      members   = members.filter(x=>x.id!==id);
      documents = documents.filter(d=>d.memberId!==id);
      const card = document.querySelector('.member-card[data-mid="'+id+'"]');
      if (card) { card.style.transition='all .3s ease'; card.style.opacity='0'; card.style.transform='scale(.8)'; setTimeout(()=>{ card.remove(); if(!members.length) document.getElementById('members-empty').style.display='block'; },300); }
      document.getElementById('member-badge').textContent = members.length;
      updateStats();
      toast('success','Deleted',m.name+' removed.');
    } catch { toast('error','Error','Failed to delete member.'); }
  });
}

/* ============ MEMBER DOCUMENTS ============ */
async function openMemberDocs(id) {
  curMemberId = id;
  curMember   = members.find(m=>m.id===id);
  if (!curMember) return;
  document.getElementById('m-name').textContent = curMember.name;
  document.getElementById('doc-search').value   = '';
  const wrap = document.getElementById('m-ava-wrap');
  const ini  = curMember.name.split(' ').map(w=>w[0]||'').join('').toUpperCase().slice(0,2)||'?';
  wrap.innerHTML = curMember.photo ? '<img src="'+curMember.photo+'" class="member-ava-sm" alt="'+esc(curMember.name)+'">' : '<div class="member-ava-ph-sm">'+ini+'</div>';
  showView('member','l');
  await loadMemberDocs();
}

async function loadMemberDocs() {
  let docs = await idb.byIdx('documents','memberId',curMemberId);
  docs     = docs.sort((a,b)=>new Date(b.uploadedAt)-new Date(a.uploadedAt));
  documents = await idb.all('documents');
  renderDocs(docs);
  document.getElementById('m-count').textContent = docs.length+' document'+(docs.length!==1?'s':'');
}

function renderDocs(list) {
  const grid  = document.getElementById('docs-grid');
  const empty = document.getElementById('docs-empty');
  grid.innerHTML = '';
  if (!list.length) { empty.style.display='block'; return; }
  empty.style.display = 'none';
  list.forEach(d => grid.appendChild(buildDocCard(d)));
}

function buildDocCard(doc) {
  const div = document.createElement('div');
  div.className = 'doc-card'; div.dataset.did = doc.id;
  const ext  = getExt(doc.fileName);
  const ico  = fileIcon(ext);
  const date = new Date(doc.uploadedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  div.innerHTML = '<div class="doc-card-top"><div class="doc-file-ico '+ico.cls+'"><i class="'+ico.icon+'"></i></div><div class="doc-info"><div class="doc-title">'+esc(doc.title)+'</div><div class="doc-meta"><span><i class="fas fa-file"></i>'+ext.toUpperCase()+'</span><span><i class="fas fa-calendar-alt"></i>'+date+'</span><span><i class="fas fa-weight-hanging"></i>'+fmtSize(doc.size)+'</span></div></div></div><div class="doc-actions"><button class="da-btn da-prev" onclick="previewDoc('+doc.id+')"><i class="fas fa-eye"></i>Preview</button><button class="da-btn da-dl" onclick="downloadDoc('+doc.id+')"><i class="fas fa-download"></i>Download</button><button class="da-btn da-ren" onclick="openRename('+doc.id+')"><i class="fas fa-edit"></i>Rename</button><button class="da-btn da-del" onclick="deleteDoc('+doc.id+')"><i class="fas fa-trash"></i>Delete</button></div>';
  return div;
}

function filterDocs(q) {
  q = q.toLowerCase().trim();
  idb.byIdx('documents','memberId',curMemberId).then(docs => {
    docs = docs.sort((a,b)=>new Date(b.uploadedAt)-new Date(a.uploadedAt));
    renderDocs(q ? docs.filter(d=>d.title.toLowerCase().includes(q)) : docs);
  });
}

/* ============ UPLOAD ============ */
function openUploadModal() {
  if (!curMemberId) return;
  selFile = null;
  document.getElementById('file-inp').value      = '';
  document.getElementById('doc-title-inp').value = '';
  document.getElementById('file-info-row').classList.remove('show');
  document.getElementById('upload-bar').classList.remove('show');
  document.getElementById('upload-prog').style.width = '0%';
  const btn = document.getElementById('upload-btn');
  btn.innerHTML = '<i class="fas fa-upload"></i> Upload Document';
  btn.disabled  = false;
  openModal('m-upload');
}

function onFileSelect(e) {
  const file = e.target.files[0]; if (!file) return;
  selFile = file;
  const ext = getExt(file.name); const ico = fileIcon(ext);
  document.getElementById('file-info-ico').className  = ico.icon;
  document.getElementById('file-info-name').textContent = file.name;
  document.getElementById('file-info-size').textContent = fmtSize(file.size);
  document.getElementById('file-info-row').classList.add('show');
  const ti = document.getElementById('doc-title-inp');
  if (!ti.value) ti.value = file.name.replace(/\\.[^.]+$/,'');
}

function clearFile() {
  selFile = null;
  document.getElementById('file-inp').value = '';
  document.getElementById('file-info-row').classList.remove('show');
}

function setTitle(t) { document.getElementById('doc-title-inp').value = t; document.getElementById('doc-title-inp').focus(); }

async function uploadDoc() {
  const title = document.getElementById('doc-title-inp').value.trim();
  if (!selFile) { toast('warning','No File','Please select a file.'); return; }
  if (!title)   { toast('warning','Title Required','Please enter a document title.'); document.getElementById('doc-title-inp').focus(); return; }
  const btn = document.getElementById('upload-btn');
  btn.innerHTML = '<span style="display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .8s linear infinite;vertical-align:middle;margin-right:6px"></span>Uploading…';
  btn.disabled = true;
  document.getElementById('upload-bar').classList.add('show');
  try {
    const data = await readFileB64(selFile, pct => { document.getElementById('upload-prog').style.width = pct+'%'; });
    const doc  = { memberId:curMemberId, title, fileName:selFile.name, fileType:getExt(selFile.name), mimeType:selFile.type, size:selFile.size, data, uploadedAt: new Date().toISOString() };
    const id   = await idb.add('documents', doc); doc.id = id;
    documents.push(doc);
    closeModal('m-upload');
    await loadMemberDocs(); updateStats();
    const card = document.querySelector('.member-card[data-mid="'+curMemberId+'"]');
    if (card) { const cnt=documents.filter(d=>d.memberId===curMemberId).length; const sub=card.querySelector('.member-doc-sub'); if(sub) sub.textContent=cnt+' document'+(cnt!==1?'s':''); }
    toast('success','Uploaded','"'+title+'" uploaded successfully.');
  } catch(err) {
    console.error(err);
    btn.innerHTML = '<i class="fas fa-upload"></i> Upload Document'; btn.disabled = false;
    document.getElementById('upload-bar').classList.remove('show');
    toast('error','Upload Failed','File may be too large for IndexedDB.');
  }
}

function readFileB64(file, onProg) {
  return new Promise((res,rej) => {
    const reader = new FileReader();
    reader.onprogress = e => { if(e.lengthComputable && onProg) onProg(Math.round((e.loaded/e.total)*100)); };
    reader.onload  = e => res(e.target.result);
    reader.onerror = () => rej(reader.error);
    reader.readAsDataURL(file);
  });
}

/* ============ PREVIEW ============ */
async function previewDoc(id) {
  const doc = await idb.get('documents',id); if (!doc) return;
  prevDocData = doc;
  document.getElementById('prev-title').textContent = doc.title;
  const box = document.getElementById('prev-box'); box.innerHTML = '';
  const ext = doc.fileType.toLowerCase();
  if (['jpg','jpeg','png','webp','gif','bmp','svg'].includes(ext)) {
    const img = document.createElement('img'); img.src = doc.data; img.alt = doc.title; box.appendChild(img);
  } else if (ext==='pdf') {
    const iframe = document.createElement('iframe'); iframe.src = doc.data; iframe.style.cssText='width:100%;height:72vh;border:none'; box.appendChild(iframe);
  } else if (ext==='txt') {
    try { const text = atob(doc.data.split(',')[1]); const pre=document.createElement('pre'); pre.textContent=text; box.appendChild(pre); }
    catch { showUnsup(box,doc); }
  } else { showUnsup(box,doc); }
  openModal('m-preview');
}

function showUnsup(box, doc) {
  const ico = fileIcon(doc.fileType.toLowerCase());
  box.innerHTML = '<div class="preview-unsupported"><i class="'+ico.icon+'"></i><h3>Preview Not Available</h3><p>Files of type <strong>.'+doc.fileType.toUpperCase()+'</strong> cannot be previewed in the browser.</p><button class="btn btn-primary btn-sm" onclick="downloadDoc('+doc.id+')"><i class="fas fa-download"></i> Download to Open</button></div>';
}
function dlPreview() { if(prevDocData) downloadDoc(prevDocData.id); }

async function downloadDoc(id) {
  const doc = await idb.get('documents',id); if (!doc) return;
  try {
    const a = document.createElement('a'); a.href=doc.data; a.download=doc.fileName||doc.title+'.'+doc.fileType;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    toast('info','Download Started','"'+doc.title+'" download initiated.');
  } catch { toast('error','Error','Failed to download.'); }
}

/* ============ RENAME ============ */
function openRename(id) {
  renameId = id;
  idb.get('documents',id).then(doc => { if(!doc) return; document.getElementById('rename-inp').value=doc.title; openModal('m-rename'); setTimeout(()=>document.getElementById('rename-inp').focus(),300); });
}

async function confirmRename() {
  const title = document.getElementById('rename-inp').value.trim();
  if (!title) { toast('warning','Required','Enter a title.'); return; }
  try {
    const doc = await idb.get('documents',renameId); if(!doc) return;
    doc.title = title; await idb.put('documents',doc);
    closeModal('m-rename');
    const card = document.querySelector('.doc-card[data-did="'+renameId+'"]');
    if (card) card.querySelector('.doc-title').textContent = title;
    toast('success','Renamed','Renamed to "'+title+'".');
  } catch { toast('error','Error','Failed to rename.'); }
}

/* ============ DELETE DOCUMENT ============ */
function deleteDoc(id) {
  idb.get('documents',id).then(doc => {
    if (!doc) return;
    showConfirm('Delete Document','Delete "'+doc.title+'"? This cannot be undone.', async () => {
      try {
        await idb.del('documents',id);
        documents = documents.filter(d=>d.id!==id);
        const card = document.querySelector('.doc-card[data-did="'+id+'"]');
        if (card) { card.style.transition='all .3s ease'; card.style.opacity='0'; card.style.transform='scale(.85)'; setTimeout(()=>{ card.remove(); if(!document.querySelectorAll('.doc-card').length) document.getElementById('docs-empty').style.display='block'; },300); }
        const rem = documents.filter(d=>d.memberId===curMemberId);
        document.getElementById('m-count').textContent = rem.length+' document'+(rem.length!==1?'s':'');
        updateStats();
        toast('success','Deleted','"'+doc.title+'" deleted.');
      } catch { toast('error','Error','Failed to delete.'); }
    });
  });
}

/* ============ MODALS ============ */
function openModal(id)  { document.getElementById(id).classList.add('open'); document.body.style.overflow='hidden'; }
function closeModal(id) { document.getElementById(id).classList.remove('open'); document.body.style.overflow=''; }
function closeAllModals() { document.querySelectorAll('.overlay.open').forEach(o=>o.classList.remove('open')); document.body.style.overflow=''; }
document.querySelectorAll('.overlay').forEach(o => { o.addEventListener('click',e=>{ if(e.target===o) closeAllModals(); }); });

/* ============ CONFIRM ============ */
function showConfirm(title, msg, cb) { document.getElementById('conf-title').textContent=title; document.getElementById('conf-msg').textContent=msg; confirmCb=cb; openModal('m-confirm'); }
function execConfirm() { closeModal('m-confirm'); if(confirmCb){ confirmCb(); confirmCb=null; } }

/* ============ TOAST ============ */
function toast(type, title, msg) {
  const icons = { success:'fas fa-check', error:'fas fa-exclamation-circle', info:'fas fa-info-circle', warning:'fas fa-exclamation-triangle' };
  const el = document.createElement('div'); el.className='toast '+type;
  el.innerHTML='<div class="toast-ico"><i class="'+(icons[type]||icons.info)+'"></i></div><div class="toast-body"><div class="toast-ttl">'+esc(title)+'</div>'+(msg?'<div class="toast-msg">'+esc(msg)+'</div>':'')+'</div><button class="toast-x" onclick="rmToast(this.parentElement)"><i class="fas fa-times"></i></button>';
  document.getElementById('toasts').appendChild(el);
  setTimeout(()=>rmToast(el), 4200);
}
function rmToast(el) { if(!el||!el.parentElement) return; el.classList.add('out'); setTimeout(()=>el.remove(),320); }

/* ============ THEME ============ */
function toggleTheme(isLight) {
  document.documentElement.setAttribute('data-theme', isLight?'light':'dark');
  localStorage.setItem('fdm-theme', isLight?'light':'dark');
  document.getElementById('theme-sw').checked   = isLight;
  document.getElementById('theme-sw-s').checked = isLight;
}
function loadTheme() {
  const saved=localStorage.getItem('fdm-theme')||'dark', isLight=saved==='light';
  document.documentElement.setAttribute('data-theme',saved);
  document.getElementById('theme-sw').checked   = isLight;
  document.getElementById('theme-sw-s').checked = isLight;
}

/* ============ SIDEBAR ============ */
function toggleMobileSb() { document.getElementById('sidebar').classList.toggle('mobile-open'); document.getElementById('sb-overlay').classList.toggle('show'); }
function closeMobileSb()  { document.getElementById('sidebar').classList.remove('mobile-open'); document.getElementById('sb-overlay').classList.remove('show'); }

/* ============ EXPORT / IMPORT / CLEAR ============ */
async function exportData() {
  try {
    const data = { version:'1.0', exportedAt:new Date().toISOString(), members, documents };
    const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a'); a.href=url; a.download='FamilyDocs_Backup_'+new Date().toISOString().split('T')[0]+'.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    toast('success','Export Complete','Backup file downloaded.');
  } catch { toast('error','Export Failed','Could not export data.'); }
}

function triggerImport() { document.getElementById('import-inp').click(); }

async function importData(e) {
  const file = e.target.files[0]; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.members)||!Array.isArray(data.documents)) { toast('error','Invalid File','Not a valid backup file.'); return; }
    showConfirm('Import Backup','Import '+data.members.length+' member(s) and '+data.documents.length+' document(s)? Current data will be replaced.', async ()=>{
      try {
        await idb.clear('members'); await idb.clear('documents');
        for (const m of data.members) await idb.add('members',m);
        for (const d of data.documents) await idb.add('documents',d);
        await loadDashboard();
        toast('success','Import Complete',data.members.length+' members, '+data.documents.length+' documents imported.');
      } catch { toast('error','Import Failed','Could not import data.'); }
    });
  } catch { toast('error','Invalid File','Could not read backup.'); }
  e.target.value = '';
}

async function clearAll() {
  showConfirm('Clear All Data','Permanently delete ALL family members and documents? This cannot be undone.', async ()=>{
    try {
      await idb.clear('members'); await idb.clear('documents');
      members=[]; documents=[]; renderMembers([]); updateStats();
      toast('success','Cleared','All data deleted.');
    } catch { toast('error','Error','Failed to clear data.'); }
  });
}

/* ============ PWA ============ */
function setupPWA() {
  const manifest = { name:'Family Document Manager', short_name:'FamilyDocs', description:'Secure local family document vault', start_url:'.', display:'standalone', background_color:'#080818', theme_color:'#7c3aed', icons:[{src:"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%237c3aed'/><text y='.9em' font-size='80' x='10'>📁</text></svg>", sizes:'192x192', type:'image/svg+xml'}] };
  const blob = new Blob([JSON.stringify(manifest)],{type:'application/json'});
  document.getElementById('pwa-manifest').href = URL.createObjectURL(blob);
  if ('serviceWorker' in navigator) {
    const sw = "const C='fdm-v1';self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['.'])));self.skipWaiting();});self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('.'))));});";
    navigator.serviceWorker.register(URL.createObjectURL(new Blob([sw],{type:'text/javascript'}))).catch(()=>{});
  }
}

/* ============ KEYBOARD SHORTCUTS ============ */
function setupKeys() {
  document.addEventListener('keydown', e => {
    const modal = document.querySelector('.overlay.open');
    if (e.key==='Escape') { if(modal){closeAllModals();return;} if(curView==='member') goBack(); return; }
    if (e.altKey && e.key==='ArrowLeft') { if(curView==='member'){e.preventDefault();goBack();} return; }
    if (modal) return;
    if (e.ctrlKey||e.metaKey) {
      switch(e.key.toLowerCase()) {
        case 'n': e.preventDefault(); openAddMember(); break;
        case 'u': e.preventDefault(); if(curView==='member') openUploadModal(); break;
        case 'f': e.preventDefault(); if(curView==='dash') document.getElementById('member-search').focus(); else if(curView==='member') document.getElementById('doc-search').focus(); break;
        case 'e': e.preventDefault(); exportData(); break;
      }
    }
  });
}

/* ============ DRAG & DROP ============ */
const fileDrop = document.getElementById('file-drop');
fileDrop.addEventListener('dragover', e=>{e.preventDefault();fileDrop.classList.add('dragover');});
fileDrop.addEventListener('dragleave', ()=>fileDrop.classList.remove('dragover'));
fileDrop.addEventListener('drop', e=>{
  e.preventDefault(); fileDrop.classList.remove('dragover');
  const file = e.dataTransfer.files[0]; if(!file) return;
  const dt = new DataTransfer(); dt.items.add(file);
  document.getElementById('file-inp').files = dt.files;
  onFileSelect({target:{files:[file]}});
});

/* ============ UTILITIES ============ */
function getExt(fname) { return (fname||'').split('.').pop().toLowerCase()||'file'; }

function fileIcon(ext) {
  const map = {
    pdf:{icon:'fas fa-file-pdf',cls:'fi-pdf'}, jpg:{icon:'fas fa-file-image',cls:'fi-img'}, jpeg:{icon:'fas fa-file-image',cls:'fi-img'}, png:{icon:'fas fa-file-image',cls:'fi-img'}, webp:{icon:'fas fa-file-image',cls:'fi-img'}, gif:{icon:'fas fa-file-image',cls:'fi-img'}, bmp:{icon:'fas fa-file-image',cls:'fi-img'}, svg:{icon:'fas fa-file-image',cls:'fi-img'},
    doc:{icon:'fas fa-file-word',cls:'fi-doc'}, docx:{icon:'fas fa-file-word',cls:'fi-doc'}, xls:{icon:'fas fa-file-excel',cls:'fi-doc'}, xlsx:{icon:'fas fa-file-excel',cls:'fi-doc'}, ppt:{icon:'fas fa-file-powerpoint',cls:'fi-doc'}, pptx:{icon:'fas fa-file-powerpoint',cls:'fi-doc'},
    txt:{icon:'fas fa-file-alt',cls:'fi-txt'}, zip:{icon:'fas fa-file-archive',cls:'fi-zip'}, rar:{icon:'fas fa-file-archive',cls:'fi-zip'}, '7z':{icon:'fas fa-file-archive',cls:'fi-zip'}, mp4:{icon:'fas fa-file-video',cls:'fi-other'}, mp3:{icon:'fas fa-file-audio',cls:'fi-other'},
  };
  return map[ext]||{icon:'fas fa-file',cls:'fi-other'};
}

function fmtSize(bytes) { if(!bytes) return '0 B'; const u=['B','KB','MB','GB']; const i=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),3); return (bytes/Math.pow(1024,i)).toFixed(i?1:0)+' '+u[i]; }

function esc(str) { const d=document.createElement('div'); d.textContent=str; return d.innerHTML; }

/* ============ RESPONSIVE MENU BUTTON ============ */
window.addEventListener('resize', () => {
  const mb = document.querySelectorAll('.menu-btn');
  mb.forEach(b => b.style.display = window.innerWidth <= 780 ? 'flex' : 'none');
});
window.dispatchEvent(new Event('resize'));

init();
</script>
</body>
</html>`;

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const blob = new Blob([HTML_APP], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    if (iframeRef.current) {
      iframeRef.current.src = url;
    }
    return () => URL.revokeObjectURL(url);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
        display: "block",
      }}
      title="Family Document Manager"
      allow="storage-access"
    />
  );
}
