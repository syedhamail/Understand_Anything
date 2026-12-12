
import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Aperture,
  LayoutDashboard,
  History,
  Settings,
  BookOpen,
  LogIn,
  LogOut,
  Plus,
  Menu,
  X,
} from 'lucide-react';

type Props = {
  children: ReactNode;
  email: string | null;
  onLogout: () => void;
};

const navigation = [
  { to: '/app', label: 'Workspace', Icon: LayoutDashboard },
  { to: '/history', label: 'History', Icon: History },
  { to: '/settings', label: 'Settings', Icon: Settings },
  { to: '/about', label: 'About', Icon: BookOpen },
];

export default function Layout({ children, email, onLogout }: Props) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="app-shell redesigned-app">
      <style>{`
        .redesigned-app {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 255px minmax(0, 1fr);
          background: #08090b;
          color: #fff;
        }

        .redesigned-app .sidebar {
          width: 255px;
          height: 100vh;
          min-height: 100vh;
          padding: 25px 18px 20px;
          position: sticky;
          top: 0;
          display: flex;
          flex-direction: column;
          gap: 23px;
          overflow-y: auto;
          border-right: 1px solid #303238;
          background:
            radial-gradient(circle at 15% 0%, #ffd40012, transparent 35%),
            #101114;
          z-index: 30;
        }

        .redesigned-app .sidebar > .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 5px 22px;
          border-bottom: 1px solid #ffffff16;
          color: #fff;
          font-size: 17px;
          font-weight: 850;
          text-decoration: none;
        }

        .redesigned-app .brand-mark {
          flex-shrink: 0;
        }

        .redesigned-app .side-label {
          padding: 0 9px;
          color: #858993;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.6px;
        }

        .redesigned-app .new-analysis {
          min-height: 47px;
          padding: 0 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid #ffe45c;
          border-radius: 11px;
          color: #090a0c;
          background: #ffd400;
          font-size: 12px;
          font-weight: 850;
          text-decoration: none;
          transition: .2s ease;
        }

        .redesigned-app .new-analysis:hover {
          transform: translateY(-2px);
          box-shadow: 0 9px 25px #ffd40030;
        }

        .redesigned-app .sidebar nav {
          display: grid;
          gap: 7px;
        }

        .redesigned-app .sidebar nav a {
          min-height: 46px;
          padding: 0 13px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid transparent;
          border-radius: 10px;
          color: #b8bac1;
          font-size: 13px;
          font-weight: 650;
          text-decoration: none;
          transition: .2s ease;
        }

        .redesigned-app .sidebar nav a:hover {
          color: #fff;
          background: #ffffff09;
        }

        .redesigned-app .sidebar nav a.active {
          color: #ffd400;
          border-color: #ffd40030;
          background: #ffd40012;
          box-shadow: inset 3px 0 #ffd400;
        }

        .redesigned-app .sidebar-bottom {
          margin-top: auto;
          padding-top: 17px;
          display: grid;
          gap: 13px;
          border-top: 1px solid #ffffff16;
        }

        .redesigned-app .user-mini {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .redesigned-app .user-mini > div:last-child {
          min-width: 0;
        }

        .redesigned-app .user-mini b {
          display: block;
          overflow: hidden;
          color: #fff;
          font-size: 12px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .redesigned-app .user-mini small {
          display: block;
          margin-top: 4px;
          color: #858993;
          font-size: 10px;
          line-height: 1.5;
        }

        .redesigned-app .side-logout {
          min-height: 43px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #34363c;
          border-radius: 10px;
          color: #c5c6ca;
          background: #17191d;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: .2s ease;
        }

        .redesigned-app .side-logout:hover {
          color: #ffd400;
          border-color: #ffd40055;
          background: #ffd4000c;
        }

        .redesigned-app .main-area {
          min-width: 0;
          min-height: 100vh;
          padding: clamp(22px, 3.5vw, 45px);
          background:
            radial-gradient(ellipse at 85% 0%, #ffd40008, transparent 42%),
            #08090b;
        }

        .redesigned-app .page-content,
        .redesigned-app .workspace {
          width: min(100%, 1080px);
          min-width: 0;
          margin: 0 auto;
        }

        .redesigned-app .page-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 27px;
        }

        .redesigned-app .page-heading > div {
          min-width: 0;
        }

        .redesigned-app .page-heading h1 {
          color: #fff;
          font-size: clamp(29px, 4vw, 42px);
          line-height: 1.15;
          letter-spacing: -1.5px;
          overflow-wrap: anywhere;
        }

        .redesigned-app .page-heading p {
          max-width: 650px;
          color: #aeb0b5;
          font-size: 14px;
          line-height: 1.75;
        }

        .redesigned-app .workspace-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 24px;
        }

        .redesigned-app .workspace-head > div {
          min-width: 0;
        }

        .redesigned-app .workspace-head h1 {
          color: #fff;
          font-size: clamp(30px, 4vw, 44px);
          line-height: 1.12;
          letter-spacing: -1.7px;
        }

        .redesigned-app .workspace-head p {
          max-width: 650px;
          color: #aeb0b5;
          font-size: 14px;
          line-height: 1.75;
        }

        .redesigned-app .discovery-note {
          margin: 22px 0;
          padding: 19px;
          align-items: flex-start;
          border: 1px solid #ffd40035;
          border-radius: 13px;
          background: #ffd4000c;
        }

        .redesigned-app .upload-card {
          min-height: 315px;
          padding: clamp(22px, 4vw, 42px);
          border: 1px dashed #665a16;
          border-radius: 18px;
          background:
            radial-gradient(ellipse at 50% 0%, #ffd40012, transparent 65%),
            #121418;
        }

        .redesigned-app .upload-card:hover {
          border-color: #ffd400;
          box-shadow: 0 15px 40px #0005;
        }

        .redesigned-app .drop-content {
          width: min(100%, 590px);
        }

        .redesigned-app .drop-content h2 {
          color: #fff;
          font-size: clamp(18px, 2.5vw, 23px);
          line-height: 1.4;
        }

        .redesigned-app .drop-content p {
          color: #aeb0b5;
          font-size: 13px;
          line-height: 1.7;
        }

        .redesigned-app .upload-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 11px;
        }

        .redesigned-app .preview-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .redesigned-app .preview-wrap img {
          max-width: 100%;
          max-height: 480px;
          object-fit: contain;
        }

        .redesigned-app .question-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 11px;
          margin: 16px 0 22px;
        }

        .redesigned-app .question-row input,
        .redesigned-app .chat-input input {
          min-width: 0;
          min-height: 48px;
          padding: 0 14px;
          border: 1px solid #34363c;
          border-radius: 10px;
          color: #fff;
          background: #111317;
        }

        .redesigned-app .question-row input:focus,
        .redesigned-app .chat-input input:focus {
          border-color: #ffd400;
          outline: none;
          box-shadow: 0 0 0 3px #ffd40018;
        }

        .redesigned-app .result-card {
          min-width: 0;
          margin-top: 24px;
          padding: clamp(17px, 3vw, 29px);
          border: 1px solid #34363c;
          border-radius: 17px;
          background: #121418;
        }

        .redesigned-app .result-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          padding-bottom: 17px;
          margin-bottom: 18px;
          border-bottom: 1px solid #ffffff16;
        }

        .redesigned-app .result-head h2 {
          color: #fff;
          font-size: clamp(21px, 3vw, 29px);
          overflow-wrap: anywhere;
        }

        .redesigned-app .markdown {
          min-width: 0;
          color: #d5d6da;
          font-size: 14px;
          line-height: 1.85;
          overflow-wrap: anywhere;
        }

        .redesigned-app .markdown img {
          max-width: 100%;
          height: auto;
        }

        .redesigned-app .markdown table {
          display: block;
          max-width: 100%;
          overflow-x: auto;
        }

        .redesigned-app .chat-area {
          min-width: 0;
          margin-top: 25px;
          padding: clamp(15px, 3vw, 23px);
          border: 1px solid #303238;
          border-radius: 14px;
          background: #0d0f12;
        }

        .redesigned-app .chat-area h3 {
          color: #fff;
        }

        .redesigned-app .chat-input {
          display: flex;
          gap: 10px;
          min-width: 0;
        }

        .redesigned-app .chat-input input {
          flex: 1;
        }

        .redesigned-app .history-list {
          display: grid;
          gap: 12px;
        }

        .redesigned-app .history-item {
          min-width: 0;
          margin: 0;
          padding: 17px;
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr) 42px 42px;
          align-items: center;
          gap: 13px;
          border: 1px solid #303238;
          border-radius: 14px;
          background: linear-gradient(145deg, #17191e, #111317);
          transition: border-color .2s ease, transform .2s ease;
        }

        .redesigned-app .history-item:hover {
          transform: translateY(-2px);
          border-color: #665a16;
        }

        .redesigned-app .history-icon {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          border: 1px solid #ffd40040;
          border-radius: 12px;
          color: #ffd400;
          background: #ffd40012;
        }

        .redesigned-app .history-info {
          min-width: 0;
        }

        .redesigned-app .history-info b {
          display: block;
          color: #fff;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .redesigned-app .history-info span {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 6px;
          color: #858993;
          font-size: 11px;
        }

        .redesigned-app .history-info p {
          margin-top: 7px;
          color: #aeb0b5;
          font-size: 12px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .redesigned-app .settings-card {
          min-width: 0;
          margin-bottom: 18px;
          padding: clamp(18px, 3vw, 27px);
          display: grid;
          gap: 18px;
          border: 1px solid #303238;
          border-radius: 16px;
          background: linear-gradient(145deg, #17191e, #111317);
        }

        .redesigned-app .settings-card h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-bottom: 13px;
          border-bottom: 1px solid #ffffff15;
          color: #fff;
          font-size: 18px;
        }

        .redesigned-app .settings-card h2 svg {
          color: #ffd400;
        }

        .redesigned-app .settings-card label:not(.check-row) {
          display: grid;
          gap: 9px;
          color: #e6e6e6;
          font-size: 13px;
          font-weight: 700;
        }

        .redesigned-app .settings-card select {
          width: 100%;
          min-height: 48px;
          padding: 0 13px;
          border: 1px solid #3b3d43;
          border-radius: 10px;
          color: #fff;
          background: #0d0f12;
          cursor: pointer;
        }

        .redesigned-app .settings-card select:focus {
          border-color: #ffd400;
          outline: none;
        }

        .redesigned-app .settings-card p {
          color: #b8bac1;
          font-size: 13px;
          line-height: 1.75;
          overflow-wrap: anywhere;
        }

        .redesigned-app .settings-card small {
          color: #858993;
          font-size: 11px;
          line-height: 1.7;
        }

        .redesigned-app .settings-card .check-row {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          color: #d5d6da;
          font-size: 13px;
          line-height: 1.6;
        }

        .redesigned-app .settings-card .check-row input {
          width: 18px;
          min-width: 18px;
          height: 18px;
          margin-top: 2px;
          accent-color: #ffd400;
        }

        .redesigned-app .fixed-theme {
          width: 100%;
          min-width: 0;
          padding: 15px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border: 1px solid #303238;
          border-radius: 11px;
          background: #0d0f12;
        }

        .redesigned-app .fixed-theme b {
          color: #ffd400;
          font-size: 12px;
        }

        .redesigned-app .info-page {
          max-width: 850px;
          padding: clamp(22px, 4vw, 42px);
          border: 1px solid #303238;
          border-radius: 18px;
          background: linear-gradient(145deg, #17191e, #101114);
        }

        .redesigned-app .info-page h1 {
          margin: 15px 0;
          color: #fff;
          font-size: clamp(29px, 4vw, 42px);
          line-height: 1.2;
          overflow-wrap: anywhere;
        }

        .redesigned-app .info-page p {
          margin-bottom: 25px;
          color: #b8bac1;
          font-size: 14px;
          line-height: 1.9;
        }

        .redesigned-app .empty-state {
          min-height: 240px;
          padding: 35px 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px dashed #393b40;
          border-radius: 15px;
          color: #858993;
          text-align: center;
        }

        .redesigned-app .empty-state svg {
          width: 35px;
          height: 35px;
          margin-bottom: 13px;
          color: #ffd400;
        }

        .redesigned-app .empty-state h3 {
          color: #fff;
        }

        .redesigned-app .mobile-top {
          display: none;
        }

        .redesigned-app .sidebar-scrim {
          display: none;
        }

        .redesigned-app :where(a, button, input, select, textarea):focus-visible {
          outline: 2px solid #ffd400;
          outline-offset: 3px;
        }

        @media (max-width: 1050px) {
          .redesigned-app {
            grid-template-columns: 225px minmax(0, 1fr);
          }

          .redesigned-app .sidebar {
            width: 225px;
          }

          .redesigned-app .main-area {
            padding: 25px 20px;
          }
        }

        @media (max-width: 760px) {
          .redesigned-app {
            display: block;
          }

          .redesigned-app .mobile-top {
            min-height: 65px;
            padding: 9px 15px;
            position: sticky;
            top: 0;
            z-index: 25;
            display: flex;
            align-items: center;
            gap: 12px;
            border-bottom: 1px solid #ffffff16;
            background: #0d0f12ed;
            backdrop-filter: blur(15px);
          }

          .redesigned-app .mobile-top .brand {
            display: flex;
            align-items: center;
            gap: 9px;
            color: #fff;
            font-size: 15px;
            font-weight: 800;
            text-decoration: none;
          }

          .redesigned-app .mobile-top .icon-btn {
            width: 42px;
            height: 42px;
            display: grid;
            place-items: center;
            flex-shrink: 0;
          }

          .redesigned-app .sidebar {
            width: min(310px, 86vw);
            height: 100dvh;
            min-height: 100dvh;
            padding: 22px 17px;
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 50;
            gap: 20px;
            overflow-y: auto;
            border-right: 1px solid #554817;
            border-bottom: 0;
            box-shadow: 22px 0 65px #0009;
            transform: translateX(-105%);
            visibility: hidden;
            transition: transform .28s ease, visibility .28s ease;
          }

          .redesigned-app .sidebar.open {
            transform: translateX(0);
            visibility: visible;
          }

          .redesigned-app .sidebar nav {
            display: grid;
            grid-template-columns: 1fr;
          }

          .redesigned-app .sidebar nav a {
            min-height: 47px;
          }

          .redesigned-app .sidebar-scrim {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 40;
            background: #000a;
            backdrop-filter: blur(3px);
          }

          .redesigned-app .main-area {
            min-height: calc(100vh - 65px);
            padding: 23px 17px 38px;
          }

          .redesigned-app .page-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 13px;
          }

          .redesigned-app .workspace-head {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
          }

          .redesigned-app .question-row {
            grid-template-columns: 1fr;
          }

          .redesigned-app .question-row .btn {
            width: 100%;
            justify-content: center;
          }

          .redesigned-app .upload-card {
            min-height: 280px;
            padding: 24px 16px;
          }

          .redesigned-app .history-item {
            grid-template-columns: 42px minmax(0, 1fr) 38px 38px;
            gap: 9px;
            padding: 13px;
          }

          .redesigned-app .history-icon {
            width: 40px;
            height: 40px;
          }
        }

        @media (max-width: 480px) {
          .redesigned-app .main-area {
            padding: 19px 12px 30px;
          }

          .redesigned-app .mobile-top {
            padding-inline: 12px;
          }

          .redesigned-app .workspace-head h1 {
            font-size: 30px;
            letter-spacing: -1.2px;
          }

          .redesigned-app .discovery-note {
            padding: 14px;
          }

          .redesigned-app .upload-actions {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
          }

          .redesigned-app .upload-actions .btn {
            width: 100%;
            justify-content: center;
          }

          .redesigned-app .result-head {
            flex-direction: column;
          }

          .redesigned-app .chat-input {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
          }

          .redesigned-app .chat-input input {
            width: 100%;
          }

          .redesigned-app .history-item {
            grid-template-columns: 36px minmax(0, 1fr) 34px 34px;
            gap: 7px;
            padding: 11px 8px;
          }

          .redesigned-app .history-icon {
            width: 35px;
            height: 35px;
          }

          .redesigned-app .history-info b {
            font-size: 12px;
          }

          .redesigned-app .history-info p {
            font-size: 11px;
          }

          .redesigned-app .settings-card {
            padding: 17px 14px;
          }

          .redesigned-app .fixed-theme {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .redesigned-app .sidebar {
            transition: none;
          }
        }
      `}</style>

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <Aperture />
          </span>
          <span>
            understand<span className="brand-light">anything</span>
          </span>
        </Link>

        <div className="side-label">WORKSPACE</div>

        <Link to="/app" className="new-analysis" onClick={closeMenu}>
          <Plus size={17} />
          New understanding
        </Link>

        <nav aria-label="Main navigation">
          {navigation.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={closeMenu}
              className={location.pathname === to ? 'active' : ''}
              aria-current={location.pathname === to ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">
              {email ? email[0].toUpperCase() : 'G'}
            </div>

            <div>
              <b>{email || 'Guest session'}</b>
              <small>
                {email
                  ? 'Signed in'
                  : 'Your history stays in this browser'}
              </small>
            </div>
          </div>

          {email ? (
            <button onClick={onLogout} className="side-logout">
              <LogOut size={16} />
              Sign out
            </button>
          ) : (
            <Link to="/auth" className="side-logout" onClick={closeMenu}>
              <LogIn size={16} />
              Sign in
            </Link>
          )}
        </div>
      </aside>

      <main className="main-area">
        <header className="mobile-top">
          <button
            className="icon-btn"
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>

          <Link to="/" className="brand">
            <span className="brand-mark">
              <Aperture />
            </span>
            Understand Anything
          </Link>
        </header>

        {children}
      </main>

      {open && (
        <div
          className="sidebar-scrim"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
