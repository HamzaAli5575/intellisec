import BackgroundEffects from '@/components/BackgroundEffects';
import OrbitalRing from '@/components/OrbitalRing';
import LoginCard from '@/components/LoginCard';

export default function LoginPage() {
  return (
    <>
      {/* Background effects */}
      <BackgroundEffects />

      {/* Version badge */}
      <div className="version-badge">v4.8.2</div>

      {/* Main content */}
      <div className="login-wrapper">
        {/* Brand - First */}
        <div className="brand">
          <h1 className="brand-name">
            Intelli<span>sec</span>
          </h1>
          <p className="brand-tagline">The Intelligent Security Platform</p>
        </div>

        {/* Orbital ring system */}
        <OrbitalRing />

        {/* Login card */}
        <LoginCard />
      </div>

      {/* Footer */}
      <footer className="footer">
        <span className="footer-text">
          © 2025 Intellisec &nbsp;·&nbsp;{' '}
          <span className="blink">●</span> &nbsp;All systems operational
        </span>
      </footer>
    </>
  );
}