import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Smartphone,
  UserPlus,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UserAccount } from './components/AccountView';
import { PortalShell } from './components/PortalShell';

type AuthScreen = 'login' | 'register';
type AuthLang = 'bn' | 'en';

interface StoredRecord extends UserAccount {
  password: string;
}

const ACCOUNTS_STORAGE_KEY = 'easyway_registered_accounts';
const SESSION_STORAGE_KEY = 'easyway_active_session';

function getInitialInvitationCode(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const code = params.get('invitation') || params.get('ref') || params.get('code');
  return code && code.trim() ? code.trim() : '';
}

function getInitialScreen(): AuthScreen {
  if (typeof window === 'undefined') return 'login';
  const path = window.location.pathname.toLowerCase();
  if (path.includes('register') || window.location.search.includes('invitation')) {
    return 'register';
  }
  return 'login';
}

function loadAccounts(): StoredRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredRecord[]) : [];
  } catch {
    return [];
  }
}

function loadSession(): UserAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UserAccount) : null;
  } catch {
    return null;
  }
}

const AUTH_COPY: Record<
  AuthLang,
  {
    loginSubtitle: string;
    registerSubtitle: string;
    phonePlaceholder: string;
    passwordPlaceholder: string;
    confirmPasswordPlaceholder: string;
    invitationPlaceholder: string;
    loginBtn: string;
    registerBtn: string;
    noAccount: string;
    registerLink: string;
    hasAccount: string;
    loginLink: string;
    demoLogin: string;
    errInvalidPhone: string;
    errShortPassword: string;
    errWrongPassword: string;
    errPasswordMismatch: string;
    errPhoneExists: string;
  }
> = {
  bn: {
    loginSubtitle: 'আপনার অ্যাকাউন্টে লগইন করুন',
    registerSubtitle: 'আপনার অ্যাকাউন্ট নিবন্ধন করুন',
    phonePlaceholder: 'মোবাইল নম্বর',
    passwordPlaceholder: 'পাসওয়ার্ড',
    confirmPasswordPlaceholder: 'পাসওয়ার্ড নিশ্চিত করুন',
    invitationPlaceholder: 'আমন্ত্রণ কোড',
    loginBtn: 'লগইন',
    registerBtn: 'নিবন্ধন',
    noAccount: 'অ্যাকাউন্ট নেই?',
    registerLink: 'নিবন্ধন করুন',
    hasAccount: 'ইতিমধ্যে অ্যাকাউন্ট আছে?',
    loginLink: 'লগইন করুন',
    demoLogin: 'ডেমো লগইন',
    errInvalidPhone: 'সঠিক মোবাইল নম্বর লিখুন (কমপক্ষে ৬ সংখ্যা)।',
    errShortPassword: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
    errWrongPassword: 'পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।',
    errPasswordMismatch: 'পাসওয়ার্ড দুটি মিলছে না।',
    errPhoneExists: 'এই মোবাইল নম্বরে ইতিমধ্যে একটি অ্যাকাউন্ট রয়েছে।',
  },
  en: {
    loginSubtitle: 'Login to your account',
    registerSubtitle: 'Register your account',
    phonePlaceholder: 'Mobile number',
    passwordPlaceholder: 'Password',
    confirmPasswordPlaceholder: 'Confirm password',
    invitationPlaceholder: 'Invitation code',
    loginBtn: 'Login',
    registerBtn: 'Register',
    noAccount: "Don't have an account?",
    registerLink: 'Register now',
    hasAccount: 'Already have an account?',
    loginLink: 'Login',
    demoLogin: 'Demo Login',
    errInvalidPhone: 'Please enter a valid mobile number (at least 6 digits).',
    errShortPassword: 'Password must be at least 6 characters.',
    errWrongPassword: 'Incorrect password. Please try again.',
    errPasswordMismatch: 'Passwords do not match.',
    errPhoneExists: 'An account with this mobile number already exists.',
  },
};

export default function App() {
  const [lang, setLang] = useState<AuthLang>('bn');
  const [screen, setScreen] = useState<AuthScreen>(getInitialScreen);
  const [activeUser, setActiveUser] = useState<UserAccount | null>(loadSession);

  // Login form state
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register form state
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regInvitationCode, setRegInvitationCode] = useState(getInitialInvitationCode);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // Feedback state
  const [errorMessage, setErrorMessage] = useState('');
  const [invalidField, setInvalidField] = useState<string | null>(null);

  const t = AUTH_COPY[lang];

  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const clearFeedback = () => {
    setErrorMessage('');
    setInvalidField(null);
  };

  const switchScreen = (next: AuthScreen) => {
    clearFeedback();
    setScreen(next);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const cleanedPhone = loginPhone.trim();
    const digitsOnly = cleanedPhone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 6) {
      setInvalidField('loginPhone');
      setErrorMessage(t.errInvalidPhone);
      return;
    }

    if (loginPassword.length < 6) {
      setInvalidField('loginPassword');
      setErrorMessage(t.errShortPassword);
      return;
    }

    const accounts = loadAccounts();
    const matched = accounts.find(
      (acc) => acc.phone.replace(/[^\d]/g, '') === digitsOnly,
    );

    if (matched && matched.password !== loginPassword) {
      setInvalidField('loginPassword');
      setErrorMessage(t.errWrongPassword);
      return;
    }

    const user: UserAccount = matched
      ? {
          fullName: matched.fullName,
          email: matched.email,
          phone: matched.phone,
          invitationCode: matched.invitationCode,
          createdAt: matched.createdAt,
        }
      : {
          fullName: `Member ${digitsOnly.slice(-4)}`,
          email: `${digitsOnly}@easyway.app`,
          phone: cleanedPhone,
          invitationCode: 'EW8821',
          createdAt: new Date().toISOString(),
        };

    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    setActiveUser(user);
  };

  const handleDemoLogin = () => {
    clearFeedback();
    const demoUser: UserAccount = {
      fullName: 'EASY WAY Member',
      email: 'demo@cn6.space',
      phone: '01886036259',
      invitationCode: 'EW8821',
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(demoUser));
    setActiveUser(demoUser);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const cleanedPhone = regPhone.trim();
    const digitsOnly = cleanedPhone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 6) {
      setInvalidField('regPhone');
      setErrorMessage(t.errInvalidPhone);
      return;
    }

    if (regPassword.length < 6) {
      setInvalidField('regPassword');
      setErrorMessage(t.errShortPassword);
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setInvalidField('regConfirmPassword');
      setErrorMessage(t.errPasswordMismatch);
      return;
    }

    const accounts = loadAccounts();
    if (accounts.some((acc) => acc.phone.replace(/[^\d]/g, '') === digitsOnly)) {
      setInvalidField('regPhone');
      setErrorMessage(t.errPhoneExists);
      return;
    }

    const newRecord: StoredRecord = {
      fullName: `Member ${digitsOnly.slice(-4)}`,
      email: `${digitsOnly}@easyway.app`,
      phone: cleanedPhone,
      invitationCode: regInvitationCode.trim() || 'EW8821',
      password: regPassword,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([...accounts, newRecord]));

    const sessionUser: UserAccount = {
      fullName: newRecord.fullName,
      email: newRecord.email,
      phone: newRecord.phone,
      invitationCode: newRecord.invitationCode,
      createdAt: newRecord.createdAt,
    };

    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    setActiveUser(sessionUser);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setActiveUser(null);
    setLoginPassword('');
    switchScreen('login');
  };

  if (activeUser) {
    return <PortalShell user={activeUser} onLogout={handleLogout} />;
  }

  return (
    <main className="portal-system-font easyway-auth-backdrop min-h-screen w-full flex flex-col items-center px-5 pt-7 pb-10 text-[#18181b]">
      <div className="w-full max-w-[400px] flex flex-col">
        {/* Top-right Globe & Country/Language Pill */}
        <div className="flex items-center justify-end gap-3 mb-6">
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
            aria-label="Toggle language"
            className="p-1 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:scale-105 transition-transform cursor-pointer"
          >
            <Globe className="w-[26px] h-[26px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
            aria-label={lang === 'bn' ? 'Bangla active' : 'English active'}
            className="h-[34px] min-w-[54px] px-3 rounded-full bg-[#fbf7e6]/95 hover:bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)] flex items-center justify-center transition-colors cursor-pointer"
          >
            {lang === 'bn' ? (
              <svg viewBox="0 0 28 18" className="w-[24px] h-[16px] rounded-[2px]" aria-hidden="true">
                <rect width="28" height="18" fill="#006a4e" />
                <circle cx="12.5" cy="9" r="5" fill="#f42a41" />
              </svg>
            ) : (
              <span className="text-[12px] font-semibold text-[#18181b]">EN</span>
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {screen === 'login' ? (
            <motion.section
              key="login"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center w-full"
              aria-labelledby="login-heading"
            >
              {/* Centered EASY WAY App Icon Badge */}
              <div className="w-[74px] h-[74px] rounded-[18px] bg-white p-[5px] shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex items-center justify-center mb-3.5">
                <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-[#ff7a18] via-[#f97316] to-[#ea580c] flex flex-col items-center justify-center text-white relative overflow-hidden">
                  <svg viewBox="0 0 36 28" className="w-[28px] h-[22px] mb-0.5" fill="none" aria-hidden="true">
                    <path
                      d="M11 10V8a7 7 0 0 1 14 0v2"
                      stroke="white"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <rect x="6" y="10" width="24" height="15" rx="4" fill="white" />
                    <path
                      d="M14 17l3.2 3.2L22.5 15"
                      stroke="#f97316"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[8.5px] font-extrabold tracking-[0.06em] leading-none">
                    EASY WAY
                  </span>
                </div>
              </div>

              <h1
                id="login-heading"
                className="text-[20px] font-bold tracking-[0.04em] text-[#18181b] mb-1"
              >
                EASY WAY
              </h1>
              <p className="text-[16.5px] font-normal text-[#52525b] text-center mb-8">
                {t.loginSubtitle}
              </p>

              <form onSubmit={handleLoginSubmit} noValidate className="w-full">
                <div className="space-y-4">
                  {/* Mobile Number */}
                  <div
                    className={`h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border transition-colors ${
                      invalidField === 'loginPhone'
                        ? 'border-red-400'
                        : 'border-transparent focus-within:border-[#f4c616]'
                    }`}
                  >
                    <Smartphone className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="login-phone"
                      type="tel"
                      value={loginPhone}
                      onChange={(e) => {
                        setLoginPhone(e.target.value);
                        if (invalidField === 'loginPhone') clearFeedback();
                      }}
                      placeholder={t.phonePlaceholder}
                      autoComplete="tel"
                      aria-label={t.phonePlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                  </div>

                  {/* Password */}
                  <div
                    className={`h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border transition-colors ${
                      invalidField === 'loginPassword'
                        ? 'border-red-400'
                        : 'border-transparent focus-within:border-[#f4c616]'
                    }`}
                  >
                    <Lock className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (invalidField === 'loginPassword') clearFeedback();
                      }}
                      placeholder={t.passwordPlaceholder}
                      autoComplete="current-password"
                      aria-label={t.passwordPlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      className="p-1 text-[#52525b] hover:text-[#111827] transition-colors cursor-pointer shrink-0"
                    >
                      {showLoginPassword ? (
                        <Eye className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      ) : (
                        <EyeOff className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-3.5 flex items-center gap-2 text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[8px] px-3.5 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-8 w-full h-[50px] rounded-full bg-[#f4c616] hover:bg-[#e5b810] active:scale-[0.99] text-white text-[16px] font-medium shadow-[0_6px_16px_rgba(244,198,22,0.28)] flex items-center justify-center transition-all cursor-pointer"
                >
                  {t.loginBtn}
                </button>
              </form>

              <p className="mt-5 text-center text-[14.5px] text-[#52525b]">
                {t.noAccount}{' '}
                <button
                  type="button"
                  onClick={() => switchScreen('register')}
                  className="font-medium text-[#eab308] hover:text-[#ca8a04] transition-colors cursor-pointer"
                >
                  {t.registerLink}
                </button>
              </p>

              {/* Quick Demo Login */}
              <div className="mt-8 w-full flex justify-center">
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="px-6 h-[40px] rounded-full bg-white/75 hover:bg-white border border-[#eab308]/35 text-[#52525b] text-[13.5px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  {t.demoLogin}
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="register"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center w-full pt-4"
              aria-labelledby="register-heading"
            >
              <p className="text-[19px] font-bold tracking-[0.04em] text-[#18181b] mb-1">
                EASY WAY
              </p>
              <h1
                id="register-heading"
                className="text-[17px] font-normal text-[#52525b] text-center mb-8"
              >
                {t.registerSubtitle}
              </h1>

              <form onSubmit={handleRegisterSubmit} noValidate className="w-full">
                <div className="space-y-4">
                  {/* Mobile Number */}
                  <div
                    className={`h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border transition-colors ${
                      invalidField === 'regPhone'
                        ? 'border-red-400'
                        : 'border-transparent focus-within:border-[#f4c616]'
                    }`}
                  >
                    <Smartphone className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="reg-phone"
                      type="tel"
                      value={regPhone}
                      onChange={(e) => {
                        setRegPhone(e.target.value);
                        if (invalidField === 'regPhone') clearFeedback();
                      }}
                      placeholder={t.phonePlaceholder}
                      autoComplete="tel"
                      aria-label={t.phonePlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                  </div>

                  {/* Password */}
                  <div
                    className={`h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border transition-colors ${
                      invalidField === 'regPassword'
                        ? 'border-red-400'
                        : 'border-transparent focus-within:border-[#f4c616]'
                    }`}
                  >
                    <Lock className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="reg-password"
                      type={showRegPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={(e) => {
                        setRegPassword(e.target.value);
                        if (invalidField === 'regPassword') clearFeedback();
                      }}
                      placeholder={t.passwordPlaceholder}
                      autoComplete="new-password"
                      aria-label={t.passwordPlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                      className="p-1 text-[#52525b] hover:text-[#111827] transition-colors cursor-pointer shrink-0"
                    >
                      {showRegPassword ? (
                        <Eye className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      ) : (
                        <EyeOff className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      )}
                    </button>
                  </div>

                  {/* Confirm Password */}
                  <div
                    className={`h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border transition-colors ${
                      invalidField === 'regConfirmPassword'
                        ? 'border-red-400'
                        : 'border-transparent focus-within:border-[#f4c616]'
                    }`}
                  >
                    <Lock className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="reg-confirm-password"
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      value={regConfirmPassword}
                      onChange={(e) => {
                        setRegConfirmPassword(e.target.value);
                        if (invalidField === 'regConfirmPassword') clearFeedback();
                      }}
                      placeholder={t.confirmPasswordPlaceholder}
                      autoComplete="new-password"
                      aria-label={t.confirmPasswordPlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPassword((prev) => !prev)}
                      aria-label={showRegConfirmPassword ? 'Hide password' : 'Show password'}
                      className="p-1 text-[#52525b] hover:text-[#111827] transition-colors cursor-pointer shrink-0"
                    >
                      {showRegConfirmPassword ? (
                        <Eye className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      ) : (
                        <EyeOff className="w-[19px] h-[19px]" strokeWidth={1.8} />
                      )}
                    </button>
                  </div>

                  {/* Invitation Code */}
                  <div className="h-[54px] rounded-[8px] bg-white px-4 flex items-center gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] border border-transparent focus-within:border-[#f4c616] transition-colors">
                    <UserPlus className="w-[20px] h-[20px] text-[#18181b] shrink-0" strokeWidth={1.75} />
                    <input
                      id="reg-invitation"
                      type="text"
                      value={regInvitationCode}
                      onChange={(e) => setRegInvitationCode(e.target.value)}
                      placeholder={t.invitationPlaceholder}
                      aria-label={t.invitationPlaceholder}
                      className="w-full h-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-3.5 flex items-center gap-2 text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[8px] px-3.5 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-8 w-full h-[50px] rounded-full bg-[#f4c616] hover:bg-[#e5b810] active:scale-[0.99] text-white text-[16px] font-medium shadow-[0_6px_16px_rgba(244,198,22,0.28)] flex items-center justify-center transition-all cursor-pointer"
                >
                  {t.registerBtn}
                </button>
              </form>

              <p className="mt-5 text-center text-[14.5px] text-[#52525b]">
                {t.hasAccount}{' '}
                <button
                  type="button"
                  onClick={() => switchScreen('login')}
                  className="font-medium text-[#eab308] hover:text-[#ca8a04] transition-colors cursor-pointer"
                >
                  {t.loginLink}
                </button>
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
