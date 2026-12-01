import {
  SunIcon,
  MoonIcon,
  CrownIcon,
  UserIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  UserCheckIcon,
  KeyIcon
} from './Icons'

// Página independiente de acceso SuperAdmin (/superadmin)
export default function SuperAdminLogin({
  loginUsername, setLoginUsername,
  loginPassword, setLoginPassword,
  handleLogin,
  authLoading, authError,
  showPassword, setShowPassword,
  theme, toggleTheme,
  onBack
}) {
  return (
    <div className="auth-wrapper">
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
        <div className="auth-banner" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #78350f 100%)' }}>
          <div className="auth-banner-overlay" />
          <div className="auth-brand">
            <div className="auth-brand-logo">👑</div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.02em' }}>Consola SuperAdmin</div>
              <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Portal de Gestión SaaS & Usuarios
              </div>
            </div>
          </div>

          <div className="auth-banner-content">
            <h2 className="auth-banner-title">Control Maestro y Administración Global</h2>
            <p className="auth-banner-desc">
              Accede a la consola ejecutiva independiente para registrar clientes, activar/bloquear usuarios y restablecer contraseñas.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><CrownIcon /></div>
                <span>Módulo 100% independiente del sistema de tienda</span>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><UserCheckIcon /></div>
                <span>Bloqueo y activación instantánea de cuentas</span>
              </div>
              <div className="auth-feature-item">
                <div className="auth-feature-icon"><KeyIcon /></div>
                <span>Recuperación y reseteo rápido de contraseñas</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div>
            <div style={{ marginBottom: '16px' }}>
              <span className="superadmin-hero-badge">
                <CrownIcon style={{ width: 13, height: 13 }} /> ACCESO EXCLUSIVO SUPERADMIN
              </span>
              <h3 className="auth-form-title" style={{ marginTop: '8px' }}>Portal SuperAdmin</h3>
              <p className="auth-form-subtitle">Ingresa con tus credenciales maestras de propietario</p>
            </div>

            {authError && (
              <div className="auth-alert-error" role="alert">
                ⚠️ {authError}
              </div>
            )}

            <form onSubmit={(e) => handleLogin(e, 'superadmin')}>
              <div className="form-group">
                <label className="form-label" htmlFor="sa-username">Usuario</label>
                <div className="input-with-icon">
                  <span className="input-icon-left"><UserIcon /></span>
                  <input
                    id="sa-username"
                    type="text"
                    required
                    autoComplete="username"
                    className="input-control input-control-padded"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sa-password">Contraseña</label>
                <div className="input-with-icon">
                  <span className="input-icon-left"><LockIcon /></span>
                  <input
                    id="sa-password"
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
                className="btn"
                style={{
                  width: '100%',
                  marginTop: '12px',
                  padding: '14px',
                  fontSize: '15px',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  boxShadow: '0 4px 12px rgba(217, 119, 6, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  minHeight: '48px'
                }}
                disabled={authLoading}
              >
                <CrownIcon style={{ width: 16, height: 16 }} />
                {authLoading ? 'Verificando credenciales...' : 'Acceder al Portal SuperAdmin'}
              </button>
            </form>

            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <button type="button" className="login-mode-switch-btn btn-mode-to-regular" onClick={onBack}>
                ← Volver al Acceso del Sistema POS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
