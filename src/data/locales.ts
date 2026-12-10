import { CountryCode } from '../components/FlagIcon';

export type LanguageKey = 'en' | 'bn' | 'es' | 'ar';

export interface LanguageOption {
  key: LanguageKey;
  label: string;
  flag: CountryCode;
}

export const LANGUAGES: LanguageOption[] = [
  { key: 'en', label: 'English', flag: 'US' },
  { key: 'bn', label: 'বাংলা', flag: 'BD' },
  { key: 'es', label: 'Español', flag: 'DE' },
  { key: 'ar', label: 'العربية', flag: 'SA' },
];

export interface CopyStrings {
  back: string;
  loginTitle: string;
  loginSubtitle: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  forgotPassword: string;
  loginButton: string;
  noAccount: string;
  signUpLink: string;
  registerTitle: string;
  registerSubtitle: string;
  fullNamePlaceholder: string;
  phonePlaceholder: string;
  confirmPasswordPlaceholder: string;
  invitationPlaceholder: string;
  registerButton: string;
  haveAccount: string;
  loginLink: string;
  resetTitle: string;
  resetSubtitle: string;
  sendResetButton: string;
  resetSentTitle: string;
  resetSentBody: string;
  backToLogin: string;
  demoLogin: string;
}

export const TRANSLATIONS: Record<LanguageKey, CopyStrings> = {
  en: {
    back: 'Back',
    loginTitle: 'Log in',
    loginSubtitle: 'Enter valid email and password',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Create Password',
    forgotPassword: 'Forgot password',
    loginButton: 'Log in',
    noAccount: "Don't have an account?",
    signUpLink: 'Sign up',
    registerTitle: 'Register',
    registerSubtitle: 'Create an account to continue!',
    fullNamePlaceholder: 'Full Name',
    phonePlaceholder: 'Phone number',
    confirmPasswordPlaceholder: 'Confirm Password',
    invitationPlaceholder: 'Invitation code',
    registerButton: 'Register',
    haveAccount: 'Already have an account?',
    loginLink: 'Login',
    resetTitle: 'Reset password',
    resetSubtitle: 'Enter your email to receive recovery instructions',
    sendResetButton: 'Send reset link',
    resetSentTitle: 'Check your email',
    resetSentBody: 'Recovery instructions have been sent if an account matches that address.',
    backToLogin: 'Back to login',
    demoLogin: 'Demo Login',
  },
  bn: {
    back: 'ফিরে যান',
    loginTitle: 'লগ ইন',
    loginSubtitle: 'সঠিক ইমেইল এবং পাসওয়ার্ড দিন',
    emailPlaceholder: 'ইমেইল',
    passwordPlaceholder: 'পাসওয়ার্ড দিন',
    forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
    loginButton: 'লগ ইন',
    noAccount: 'অ্যাকাউন্ট নেই?',
    signUpLink: 'সাইন আপ',
    registerTitle: 'রেজিস্টার',
    registerSubtitle: 'এগিয়ে যেতে একটি অ্যাকাউন্ট তৈরি করুন!',
    fullNamePlaceholder: 'পুরো নাম',
    phonePlaceholder: 'ফোন নম্বর',
    confirmPasswordPlaceholder: 'পাসওয়ার্ড নিশ্চিত করুন',
    invitationPlaceholder: 'ইনভাইটেশন কোড',
    registerButton: 'রেজিস্টার',
    haveAccount: 'ইতিমধ্যেই অ্যাকাউন্ট আছে?',
    loginLink: 'লগইন',
    resetTitle: 'পাসওয়ার্ড রিসেট',
    resetSubtitle: 'রিকভারি নির্দেশনা পেতে আপনার ইমেইল দিন',
    sendResetButton: 'রিসেট লিংক পাঠান',
    resetSentTitle: 'ইমেইল চেক করুন',
    resetSentBody: 'আপনার ইমেইলে পাসওয়ার্ড রিসেট নির্দেশনা পাঠানো হয়েছে।',
    backToLogin: 'লগইনে ফিরে যান',
    demoLogin: 'ডেমো লগইন',
  },
  es: {
    back: 'Atrás',
    loginTitle: 'Iniciar sesión',
    loginSubtitle: 'Ingresa un correo y contraseña válidos',
    emailPlaceholder: 'Correo electrónico',
    passwordPlaceholder: 'Contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    loginButton: 'Iniciar sesión',
    noAccount: '¿No tienes una cuenta?',
    signUpLink: 'Regístrate',
    registerTitle: 'Registrarse',
    registerSubtitle: '¡Crea una cuenta para continuar!',
    fullNamePlaceholder: 'Nombre completo',
    phonePlaceholder: 'Número de teléfono',
    confirmPasswordPlaceholder: 'Confirmar contraseña',
    invitationPlaceholder: 'Código de invitación',
    registerButton: 'Registrarse',
    haveAccount: '¿Ya tienes una cuenta?',
    loginLink: 'Iniciar sesión',
    resetTitle: 'Restablecer contraseña',
    resetSubtitle: 'Ingresa tu correo para recibir instrucciones',
    sendResetButton: 'Enviar enlace',
    resetSentTitle: 'Revisa tu correo',
    resetSentBody: 'Hemos enviado instrucciones de recuperación si existe una cuenta asociada.',
    backToLogin: 'Volver al inicio',
    demoLogin: 'Acceso Demo',
  },
  ar: {
    back: 'رجوع',
    loginTitle: 'تسجيل الدخول',
    loginSubtitle: 'أدخل بريدًا إلكترونيًا وكلمة مرور صالحة',
    emailPlaceholder: 'البريد الإلكتروني',
    passwordPlaceholder: 'كلمة المرور',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    loginButton: 'تسجيل الدخول',
    noAccount: 'ليس لديك حساب؟',
    signUpLink: 'إنشاء حساب',
    registerTitle: 'إنشاء حساب',
    registerSubtitle: 'أنشئ حسابًا للمتابعة!',
    fullNamePlaceholder: 'الاسم الكامل',
    phonePlaceholder: 'رقم الهاتف',
    confirmPasswordPlaceholder: 'تأكيد كلمة المرور',
    invitationPlaceholder: 'رمز الدعوة',
    registerButton: 'تسجيل',
    haveAccount: 'لديك حساب بالفعل؟',
    loginLink: 'تسجيل الدخول',
    resetTitle: 'إعادة تعيين كلمة المرور',
    resetSubtitle: 'أدخل بريدك الإلكتروني لتلقي تعليمات الاستعادة',
    sendResetButton: 'إرسال رابط الاستعادة',
    resetSentTitle: 'تحقق من بريدك',
    resetSentBody: 'تم إرسال تعليمات الاستعادة إذا كان هناك حساب مطابق.',
    backToLogin: 'العودة لتسجيل الدخول',
    demoLogin: 'دخول تجريبي',
  },
};
