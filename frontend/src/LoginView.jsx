import { useState, useEffect, useRef } from 'react'
import {
  SunIcon,
  MoonIcon,
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheckIcon,
  StoreIcon,
  ScaleIcon
} from './Icons'

// Logo con acceso oculto: dos clics (o toques) seguidos abren el login SuperAdmin
function SecretLogo({ onUnlock, className, style, children }) {
  const lastClick = useRef(0)
  const handleClick = () => {
    const now = Date.now()
    if (now - lastClick.current < 500) {
      lastClick.current = 0
      onUnlock()
    } else {
      lastClick.current = now
    }
  }
  return (
    <div
      className={className}
      style={{ userSelect: 'none', touchAction: 'manipulation', ...style }}
      onClick={handleClick}
    >
      {children}
    </div>
  )
}

// Login del Sistema POS
// Optimizado para Mobile-First y PCs de bajos recursos
export default function LoginView({
  loginUsername, setLoginUsername,
  loginPassword, setLoginPassword,
  handleLogin,
  authLoading, authError, setAuthError,
  showPassword, setShowPassword,
  theme, toggleTheme,
  onSecretAccess
}) {
  const [showLogin, setShowLogin] = useState(() => Boolean(authError))

  // Si se genera un error de sesión expirada, mostrar inmediatamente el formulario
  useEffect(() => {
    if (authError) {
      setShowLogin(true)
    }
  }, [authError])

  if (!showLogin) {
    return (
      <div className="auth-wrapper" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #451a03 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div style={{ zIndex: 1, textAlign: 'center', color: 'white', maxWidth: '600px', padding: '30px 20px', margin: 'auto' }}>
          <SecretLogo onUnlock={onSecretAccess} style={{ fontSize: 'clamp(48px, 12vw, 64px)', marginBottom: '16px' }}>🥩</SecretLogo>
          <h1 style={{ fontSize: 'clamp(32px, 8vw, 48px)', fontWeight: '800', marginBottom: '16px', letterSpacing: '-0.03em', lineHeight: 1.15 }}>El Buen Corte</h1>
          <p style={{ fontSize: 'clamp(15px, 4vw, 18px)', color: '#cbd5e1', marginBottom: '32px', lineHeight: '1.6' }}>
            Bienvenido al Sistema de Gestión POS y Control Administrativo. 
            Administra tus ventas, inventario y usuarios desde una sola plataforma.
          </p>
          <button 
            onClick={() => setShowLogin(true)}
            className="btn btn-primary"
            style={{ 
              padding: '16px 36px', 
              fontSize: '17px', 
              borderRadius: '50px', 
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
              border: 'none', 
              boxShadow: '0 10px 25px rgba(217,119,6,0.4)',
              cursor: 'pointer',
              fontWeight: '800',
              minHeight: '48px',
              width: '100%',
              maxWidth: '320px',
              margin: '0 auto'
            }}
          >
            Ingresar al Sistema
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-wrapper">
      {/* 🌓 Botón Flotante Modo Oscuro / Claro en Login */}
      <button
        type="button"
        className="theme-toggle-btn theme-toggle-floating"
        onClick={toggleTheme}
        title={theme === 'dark' ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
        aria-label="Cambiar tema de color"
      >
        {theme === 'dark' ? (
          <>
            <SunIcon style={{ width: 16, height: 16, color: '#f59e0b' }} />
            <span>Modo Claro</span>
          </>
        ) : (
          <>
            <MoonIcon style={{ width: 16, height: 16, color: '#6366f1' }} />
            <span>Modo Oscuro</span>
          </>
        )}
      </button>

      <div className="auth-card">
        {/* Lado Izquierdo: Branding & Beneficios (oculto en móviles para ergonomía inmediata) */}
        <div className="auth-banner">
          <div className="auth-banner-overlay" />
          <div className="auth-brand">
            <SecretLogo onUnlock={onSecretAccess} className="auth-brand-logo">🥩</SecretLogo>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.02em' }}>El Buen Corte</div>
              <div style={{ fontSize: '11px', color: '#fb7185', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Sistema POS & Gestión PostgreSQL
              </div>
            </div>
          </div>

          <div className="auth-banner-content">
            <h2 className="auth-banner-title">Control y Seguridad Total para tu Negocio</h2>
            <p className="auth-banner-desc">
              Accede al sistema de gestión inteligente con encriptación JWT y persistencia en base de datos.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><ShieldCheckIcon /></div>
                <span>Autenticación BcryptJS & Encriptación JWT</span>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><StoreIcon /></div>
                <span>Control de Arqueo, Caja y Aperturas de Turno</span>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><ScaleIcon /></div>
                <span>Calculadora Inteligente de Desposte de Res</span>
              </div>
            </div>
          </div>

          <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#94a3b8' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block' }} />
            Servidor PostgreSQL Conectado
          </div>
        </div>

        {/* Lado Derecho: Formulario de Login Móvil y Desktop */}
        <div className="auth-form-container">
          <div>
            <div className="auth-form-header">
              <SecretLogo onUnlock={onSecretAccess} style={{ display: 'inline-block', fontSize: '28px', marginBottom: '6px' }}>🥩</SecretLogo>
              <h3 className="auth-form-title">Iniciar Sesión</h3>
              <p className="auth-form-subtitle">Ingresa tus credenciales autorizadas para acceder al sistema POS</p>
            </div>

            {authError && (
              <div className="auth-alert-error" role="alert">
                ⚠️ {authError}
              </div>
            )}

            <form onSubmit={(e) => handleLogin(e)}>
              <div className="form-group">
                <label className="form-label">Nombre de Usuario (Nik)</label>
                <div className="input-with-icon">
                  <span className="input-icon-left"><MailIcon /></span>
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    className="input-control input-control-padded"
                    placeholder="ej. usuario123"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contraseña</label>
                <div className="input-with-icon">
                  <span className="input-icon-left"><LockIcon /></span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    className="input-control input-control-padded input-control-padded-right"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="input-icon-right"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    aria-label={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '12px', padding: '14px', fontSize: '15px', minHeight: '48px', borderRadius: '10px' }}
                disabled={authLoading}
              >
                {authLoading ? 'Verificando...' : 'Ingresar al Sistema POS'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
