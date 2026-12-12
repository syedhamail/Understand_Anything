
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  LockKeyhole,
  Sparkles,
  ScanSearch,
  ShieldCheck,
  Zap,
} from 'lucide-react';

import { api, setToken } from '../services/api';

export default function Auth({
  onAuth,
}: {
  onAuth: (email: string) => void;
}) {
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const nav = useNavigate();

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      const r = signup
        ? await api.signup(email, password)
        : await api.login(email, password);

      setToken(r.token);
      onAuth(r.user.email);
      nav('/app');
    } catch (x) {
      setError(
        x instanceof Error
          ? x.message
          : 'Authentication failed. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  const switchMode = () => {
    setSignup(value => !value);
    setError('');
  };

  return (
    <main className="auth-page redesigned-auth">

      <style>{`
        .redesigned-auth {
          min-height: 100vh;
          padding: 28px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 15% 15%, #ffd40013, transparent 38%),
            radial-gradient(ellipse at 90% 90%, #ffd4000b, transparent 38%),
            #08090b;
        }

        .redesigned-auth::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .16;
          background-image:
            linear-gradient(#ffffff0b 1px, transparent 1px),
            linear-gradient(90deg, #ffffff0b 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .redesigned-auth .auth-back {
          position: absolute;
          top: 27px;
          left: 30px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #aeb0b5;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: color .2s, transform .2s;
        }

        .redesigned-auth .auth-back:hover {
          color: #ffd400;
          transform: translateX(-3px);
        }

        .redesigned-auth .auth-layout {
          width: min(100%, 1050px);
          min-height: 630px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
          border: 1px solid #34363c;
          border-radius: 24px;
          background: #101114;
          box-shadow: 0 30px 100px #0009;
          animation: authEnter .65s ease both;
        }

        @keyframes authEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .redesigned-auth .auth-showcase {
          min-width: 0;
          padding: clamp(30px, 5vw, 55px);
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          border-right: 1px solid #ffffff14;
          background:
            radial-gradient(ellipse at 50% 45%, #ffd4001b, transparent 52%),
            linear-gradient(145deg, #1b1b16, #111317 70%);
        }

        .redesigned-auth .auth-showcase::before {
          content: "";
          width: 270px;
          height: 270px;
          position: absolute;
          top: 24%;
          left: 20%;
          border: 1px solid #ffd4001a;
          border-radius: 50%;
          box-shadow:
            0 0 0 35px #ffd40008,
            0 0 0 75px #ffd40005;
          animation: authOrbit 18s linear infinite;
          pointer-events: none;
        }

        @keyframes authOrbit {
          to { transform: rotate(360deg); }
        }

        .redesigned-auth .auth-brand {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: #fff;
          font-size: 17px;
          font-weight: 900;
          text-decoration: none;
        }

        .redesigned-auth .auth-brand .brand-mark {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: #090a0c;
          background: #ffd400;
          box-shadow: 0 0 25px #ffd40035;
        }

        .redesigned-auth .auth-brand .brand-mark svg {
          width: 23px;
          height: 23px;
        }

        .redesigned-auth .auth-brand-light {
          color: #ffd400;
        }

        .redesigned-auth .showcase-content {
          position: relative;
          z-index: 1;
          margin: 35px 0;
        }

        .redesigned-auth .showcase-tag {
          width: fit-content;
          margin-bottom: 22px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #ffd40035;
          border-radius: 30px;
          color: #ffe45c;
          background: #ffd4000d;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.3px;
        }

        .redesigned-auth .showcase-content h1 {
          max-width: 430px;
          margin: 0 0 19px;
          color: #fff;
          font-size: clamp(35px, 4.5vw, 51px);
          font-weight: 950;
          line-height: 1.08;
          letter-spacing: -2.4px;
          text-wrap: balance;
        }

        .redesigned-auth .showcase-content h1 span {
          color: #ffd400;
        }

        .redesigned-auth .showcase-content > p {
          max-width: 390px;
          color: #aeb0b5;
          font-size: 13px;
          line-height: 1.9;
        }

        .redesigned-auth .showcase-visual {
          width: min(100%, 390px);
          min-height: 170px;
          margin-top: 34px;
          padding: 19px;
          position: relative;
          display: flex;
          align-items: center;
          gap: 18px;
          border: 1px solid #ffffff1b;
          border-radius: 17px;
          background: #ffffff07;
          backdrop-filter: blur(12px);
        }

        .redesigned-auth .showcase-visual-icon {
          width: 83px;
          height: 105px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 1px solid #ffd4004a;
          border-radius: 14px;
          color: #ffd400;
          background: linear-gradient(145deg, #ffd40020, #ffd40006);
        }

        .redesigned-auth .showcase-visual-icon svg {
          width: 39px;
          height: 39px;
        }

        .redesigned-auth .showcase-visual-copy {
          min-width: 0;
        }

        .redesigned-auth .showcase-visual-copy small {
          display: block;
          margin-bottom: 7px;
          color: #ffd400;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.2px;
        }

        .redesigned-auth .showcase-visual-copy b {
          display: block;
          color: #fff;
          font-size: 16px;
        }

        .redesigned-auth .showcase-visual-copy p {
          margin-top: 6px;
          color: #aeb0b5;
          font-size: 11px;
          line-height: 1.6;
        }

        .redesigned-auth .showcase-footer {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #858993;
          font-size: 10px;
        }

        .redesigned-auth .showcase-footer svg {
          color: #ffd400;
        }

        .redesigned-auth .auth-form-side {
          min-width: 0;
          padding: clamp(25px, 5vw, 55px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: #101114;
        }

        .redesigned-auth .auth-mobile-brand {
          display: none;
        }

        .redesigned-auth .auth-form-heading {
          margin-bottom: 29px;
        }

        .redesigned-auth .auth-form-heading .eyebrow {
          display: inline-block;
          margin-bottom: 14px;
          color: #ffd400;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.8px;
        }

        .redesigned-auth .auth-form-heading h2 {
          margin: 0 0 10px;
          color: #fff;
          font-size: clamp(29px, 3.4vw, 37px);
          font-weight: 900;
          letter-spacing: -1.5px;
          line-height: 1.2;
        }

        .redesigned-auth .auth-form-heading p {
          color: #aeb0b5;
          font-size: 12px;
          line-height: 1.8;
        }

        .redesigned-auth .auth-form {
          display: grid;
          gap: 19px;
        }

        .redesigned-auth .auth-field {
          min-width: 0;
          display: grid;
          gap: 9px;
        }

        .redesigned-auth .auth-field-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #e6e6e6;
          font-size: 12px;
          font-weight: 750;
        }

        .redesigned-auth .auth-field-box {
          min-height: 53px;
          padding: 0 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #383a40;
          border-radius: 11px;
          background: #0b0d10;
          transition: border-color .2s, box-shadow .2s;
        }

        .redesigned-auth .auth-field-box:focus-within {
          border-color: #ffd400;
          box-shadow: 0 0 0 3px #ffd40015;
        }

        .redesigned-auth .auth-field-box > svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: #858993;
          transition: color .2s;
        }

        .redesigned-auth .auth-field-box:focus-within > svg {
          color: #ffd400;
        }

        .redesigned-auth .auth-field-box input {
          width: 100%;
          min-width: 0;
          height: 50px;
          padding: 0;
          border: 0;
          outline: 0;
          color: #fff;
          background: transparent;
          font-size: 13px;
          box-shadow: none;
        }

        .redesigned-auth .auth-field-box input:focus {
          border: 0;
          outline: 0;
          box-shadow: none;
        }

        .redesigned-auth .auth-field-box input::placeholder {
          color: #666a73;
        }

        .redesigned-auth .auth-password-toggle {
          width: 35px;
          height: 35px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 8px;
          color: #858993;
          background: transparent;
          cursor: pointer;
          transition: .2s;
        }

        .redesigned-auth .auth-password-toggle:hover {
          color: #ffd400;
          background: #ffd40012;
        }

        .redesigned-auth .auth-error {
          padding: 12px 14px;
          border: 1px solid #a94444;
          border-radius: 10px;
          color: #ffb0b0;
          background: #6c24241c;
          font-size: 12px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .redesigned-auth .auth-submit {
          width: 100%;
          min-height: 53px;
          margin-top: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-radius: 11px;
          font-size: 13px;
          font-weight: 850;
          transition: transform .2s, box-shadow .2s;
        }

        .redesigned-auth .auth-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px #ffd40025;
        }

        .redesigned-auth .auth-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .redesigned-auth .auth-submit .spin {
          animation: authSpin 1s linear infinite;
        }

        @keyframes authSpin {
          to { transform: rotate(360deg); }
        }

        .redesigned-auth .auth-divider {
          margin: 25px 0;
          display: flex;
          align-items: center;
          gap: 13px;
          color: #777b84;
          font-size: 10px;
        }

        .redesigned-auth .auth-divider::before,
        .redesigned-auth .auth-divider::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #303238;
        }

        .redesigned-auth .auth-switch {
          color: #aeb0b5;
          font-size: 12px;
          text-align: center;
          line-height: 1.8;
        }

        .redesigned-auth .auth-switch button {
          padding: 0;
          border: 0;
          color: #ffd400;
          background: transparent;
          font-size: inherit;
          font-weight: 850;
          cursor: pointer;
        }

        .redesigned-auth .auth-switch button:hover {
          text-decoration: underline;
        }

        .redesigned-auth .guest-link {
          min-height: 46px;
          margin-top: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid #383a40;
          border-radius: 10px;
          color: #e1e1e1;
          background: #17191e;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: .2s;
        }

        .redesigned-auth .guest-link:hover {
          color: #ffd400;
          border-color: #ffd40065;
          background: #ffd4000c;
        }

        .redesigned-auth .guest-link svg {
          transform: rotate(180deg);
        }

        .redesigned-auth .auth-security-note {
          margin-top: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #777b84;
          font-size: 10px;
          text-align: center;
        }

        .redesigned-auth .auth-security-note svg {
          color: #ffd400;
          flex-shrink: 0;
        }

        @media (max-width: 760px) {
          .redesigned-auth {
            min-height: 100svh;
            padding: 75px 17px 25px;
            align-items: flex-start;
          }

          .redesigned-auth .auth-back {
            top: 23px;
            left: 19px;
          }

          .redesigned-auth .auth-layout {
            width: min(100%, 490px);
            min-height: auto;
            grid-template-columns: 1fr;
            border-radius: 19px;
          }

          .redesigned-auth .auth-showcase {
            display: none;
          }

          .redesigned-auth .auth-form-side {
            padding: clamp(24px, 6vw, 38px);
          }

          .redesigned-auth .auth-mobile-brand {
            margin-bottom: 32px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            color: #fff;
            font-size: 15px;
            font-weight: 900;
            text-decoration: none;
          }

          .redesigned-auth .auth-mobile-brand .brand-mark {
            width: 38px;
            height: 38px;
            display: grid;
            place-items: center;
            border-radius: 11px;
            color: #090a0c;
            background: #ffd400;
          }

          .redesigned-auth .auth-mobile-brand .brand-mark svg {
            width: 21px;
          }

          .redesigned-auth .auth-form-heading {
            margin-bottom: 24px;
          }
        }

        @media (max-width: 420px) {
          .redesigned-auth {
            padding: 70px 12px 20px;
          }

          .redesigned-auth .auth-back {
            left: 14px;
            top: 20px;
          }

          .redesigned-auth .auth-layout {
            border-radius: 15px;
          }

          .redesigned-auth .auth-form-side {
            padding: 23px 17px;
          }

          .redesigned-auth .auth-form-heading h2 {
            font-size: 29px;
          }

          .redesigned-auth .auth-field-box {
            min-height: 50px;
            padding: 0 11px;
          }

          .redesigned-auth .auth-field-box input {
            height: 48px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .redesigned-auth *,
          .redesigned-auth *::before,
          .redesigned-auth *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <Link to="/" className="auth-back">
        <ArrowLeft size={16} />
        Back to home
      </Link>

      <div className="auth-layout">

        {/* LEFT SIDE */}
        <section className="auth-showcase">

          <Link to="/" className="auth-brand">
            <span className="brand-mark">
              <Aperture />
            </span>

            <span>
              Understand
              <span className="auth-brand-light"> Anything</span>
            </span>
          </Link>

          <div className="showcase-content">

            <div className="showcase-tag">
              <Sparkles size={13} />
              YOUR PERSONAL EXPLAINER
            </div>

            <h1>
              Curiosity starts with
              <span> understanding.</span>
            </h1>

            <p>
              Discover the name, purpose and secrets behind
              the things around you. Just upload an image
              and let AI explain it.
            </p>

            <div className="showcase-visual">

              <div className="showcase-visual-icon">
                <ScanSearch />
              </div>

              <div className="showcase-visual-copy">
                <small>AI OBJECT DISCOVERY</small>
                <b>See it. Identify it.</b>
                <p>
                  Turn unfamiliar objects into
                  things you understand.
                </p>
              </div>

            </div>
          </div>

          <div className="showcase-footer">
            <ShieldCheck size={15} />
            Your discoveries, your knowledge.
          </div>

        </section>

        {/* RIGHT SIDE */}
        <section className="auth-form-side">

          <Link to="/" className="auth-mobile-brand">
            <span className="brand-mark">
              <Aperture />
            </span>
            Understand Anything
          </Link>

          <div className="auth-form-heading">

            <span className="eyebrow">
              {signup ? 'GET STARTED' : 'WELCOME BACK'}
            </span>

            <h2>
              {signup ? 'Create your account' : 'Welcome back'}
            </h2>

            <p>
              {signup
                ? 'Create an account to save your discoveries across devices.'
                : 'Sign in to continue your discoveries.'}
            </p>

          </div>

          <form className="auth-form" onSubmit={submit}>

            <label className="auth-field">

              <span className="auth-field-label">
                Email address
              </span>

              <span className="auth-field-box">
                <Mail size={18} />

                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </span>

            </label>

            <label className="auth-field">

              <span className="auth-field-label">
                Password
              </span>

              <span className="auth-field-box">
                <LockKeyhole size={18} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  minLength={8}
                  required
                  autoComplete={
                    signup ? 'new-password' : 'current-password'
                  }
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(value => !value)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  title={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={17} />
                    : <Eye size={17} />}
                </button>

              </span>

            </label>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={busy}
            >
              {busy ? (
                <>
                  <LoaderCircle size={18} className="spin" />
                  Please wait...
                </>
              ) : (
                <>
                  {signup ? 'Create account' : 'Sign in'}
                  <ArrowRight size={17} />
                </>
              )}
            </button>

          </form>

          <div className="auth-divider">
            OR
          </div>

          <div className="auth-switch">
            {signup
              ? 'Already have an account? '
              : 'New to Understand Anything? '}

            <button type="button" onClick={switchMode}>
              {signup ? 'Sign in' : 'Create an account'}
            </button>
          </div>

          <Link to="/app" className="guest-link">
            <Zap size={15} />
            Continue as guest
            <ArrowRight size={15} />
          </Link>

          <div className="auth-security-note">
            <ShieldCheck size={14} />
            Secure access to your discoveries
          </div>

        </section>
      </div>
    </main>
  );
}
