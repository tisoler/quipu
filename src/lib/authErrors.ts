/**
 * Traduce los códigos de error de Firebase Auth a mensajes en español.
 * Nunca expone el texto crudo del SDK (`Firebase: Error (auth/...)`).
 * Lista basada en AuthErrorCode de @firebase/auth.
 */
const MENSAJES: Record<string, string> = {
  // Credenciales / inicio de sesión
  'auth/invalid-credential': 'El correo o la contraseña son incorrectos.',
  'auth/invalid-login-credentials': 'El correo o la contraseña son incorrectos.',
  'auth/wrong-password': 'El correo o la contraseña son incorrectos.',
  'auth/user-not-found': 'El correo o la contraseña son incorrectos.',
  'auth/invalid-password': 'El correo o la contraseña son incorrectos.',
  'auth/invalid-email': 'Ingresá un correo electrónico válido.',
  'auth/missing-email': 'Ingresá tu correo electrónico.',
  'auth/missing-password': 'Ingresá tu contraseña.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada. Contactá al administrador.',
  'auth/account-exists-with-different-credential':
    'Ya existe una cuenta con ese correo usando otro método de acceso.',
  'auth/credential-already-in-use': 'Esta cuenta ya está vinculada a otro usuario.',
  'auth/rejected-credential': 'Las credenciales no son válidas. Intentá de nuevo.',
  'auth/user-mismatch': 'Las credenciales no corresponden al usuario actual.',
  'auth/requires-recent-login': 'Tu sesión expiró. Volvé a iniciar sesión para continuar.',
  'auth/user-token-expired': 'Tu sesión expiró. Volvé a iniciar sesión.',
  'auth/invalid-user-token': 'Tu sesión no es válida. Volvé a iniciar sesión.',
  'auth/user-signed-out': 'Tu sesión finalizó. Volvé a iniciar sesión.',
  'auth/null-user': 'Tu sesión no es válida. Volvé a iniciar sesión.',
  'auth/unverified-email': 'Tenés que verificar tu correo antes de continuar.',

  // Registro / recuperación de contraseña
  'auth/email-already-in-use': 'El correo ya está registrado.',
  'auth/weak-password': 'La contraseña es demasiado débil. Usá al menos 6 caracteres.',
  'auth/password-does-not-meet-requirements':
    'La contraseña no cumple los requisitos de seguridad.',
  'auth/expired-action-code': 'El enlace expiró o ya fue usado. Pedí uno nuevo.',
  'auth/invalid-action-code': 'El enlace no es válido o ya fue usado. Pedí uno nuevo.',
  'auth/code-expired': 'El código expiró. Solicitá uno nuevo.',
  'auth/invalid-sender': 'No se pudo enviar el correo. Contactá al administrador.',
  'auth/invalid-recipient-email': 'El correo de destino no es válido.',
  'auth/invalid-message-payload': 'No se pudo enviar el correo. Contactá al administrador.',
  'auth/unauthorized-continue-uri':
    'El dominio de recuperación no está autorizado. Contactá al administrador.',

  // Google / popup
  'auth/popup-blocked':
    'El navegador bloqueó la ventana de Google. Permití las ventanas emergentes e intentá de nuevo.',
  'auth/unauthorized-domain':
    'Este dominio no está autorizado para iniciar sesión con Google. Contactá al administrador.',
  'auth/operation-not-allowed': 'Este método de acceso no está habilitado.',
  'auth/operation-not-supported-in-this-environment':
    'Este navegador no permite iniciar sesión con Google.',
  'auth/web-storage-unsupported':
    'Tu navegador bloquea el almacenamiento o las cookies. Habilitalo para continuar.',
  'auth/cors-unsupported': 'Tu navegador no es compatible. Actualizalo o probá con otro.',
  'auth/redirect-operation-pending':
    'Ya hay un inicio de sesión en curso. Esperá y recargá la página.',

  // Límites / red / backend
  'auth/too-many-requests': 'Demasiados intentos. Esperá un momento e intentá de nuevo.',
  'auth/quota-exceeded': 'Se alcanzó el límite de intentos. Esperá un momento e intentá de nuevo.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu red e intentá de nuevo.',
  'auth/timeout': 'La conexión tardó demasiado. Intentá de nuevo.',
  'auth/internal-error': 'Ocurrió un error inesperado. Intentá de nuevo.',
  'auth/admin-restricted-operation': 'Esta operación no está permitida.',
  'auth/captcha-check-failed': 'No se pudo completar la verificación. Intentá de nuevo.',
  'auth/missing-recaptcha-token': 'No se pudo completar la verificación. Intentá de nuevo.',
  'auth/invalid-recaptcha-token': 'No se pudo completar la verificación. Intentá de nuevo.',
  'auth/recaptcha-not-enabled':
    'No se pudo completar la verificación. Contactá al administrador.',
  'auth/multi-factor-auth-required':
    'Esta cuenta requiere verificación en dos pasos, que no está disponible en este momento.',
  'auth/unsupported-first-factor':
    'Esta cuenta requiere un método de verificación adicional no disponible.',

  // Configuración del proyecto / app
  'auth/app-not-authorized':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/invalid-api-key':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/invalid-app-id':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/auth-domain-config-required':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/invalid-oauth-client-id':
    'No se pudo iniciar sesión con Google por un problema de configuración. Contactá al administrador.',
  'auth/invalid-custom-token':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/custom-token-mismatch':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
  'auth/app-deleted':
    'No se pudo iniciar sesión por un problema de configuración. Contactá al administrador.',
}

/** Errores en los que el usuario canceló la acción: no hay que mostrar nada. */
const SILENCIOSOS = new Set([
  'auth/popup-closed-by-user',
  'auth/cancelled-popup-request',
  'auth/user-cancelled',
  'auth/redirect-cancelled-by-user',
])

export function mensajeAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : ''
  if (code && SILENCIOSOS.has(code)) return ''
  return (code && MENSAJES[code]) || 'No se pudo completar la operación. Intentá de nuevo.'
}
