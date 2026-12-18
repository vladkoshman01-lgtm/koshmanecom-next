/**
 * Firebase для кабінету. Підключається лише на сторінках /cabinet — решта
 * сайту SDK не тягне.
 *
 * У `next dev` з NEXT_PUBLIC_CABINET_EMULATORS=1 усе йде в локальні емулятори
 * (проєкт demo-koshman), у проді — у справжній проєкт.
 */
import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { connectFunctionsEmulator, getFunctions, type Functions } from 'firebase/functions';

const useEmulators = process.env.NEXT_PUBLIC_CABINET_EMULATORS === '1';

/**
 * Публічний веб-конфіг проду (той самий, що віддає /__/firebase/init.json).
 * Це не секрет — він і так у браузері. Тримаємо його в коді, щоб прод-збірка
 * не залежала від того, чи є NEXT_PUBLIC_FIREBASE_* у секреті ENV_FILE:
 * автодеплой із GitHub Actions 15.12 зібрав сайт без них, і кабінет показав
 * «Кабінет скоро запрацює».
 */
const PROD_CONFIG = {
  apiKey: 'AIzaSyAODiUgwYv-5cuko-KRGssP8N8XzzUrncQ',
  authDomain: 'koshman-ecom-landing-729-54b1a.firebaseapp.com',
  projectId: 'koshman-ecom-landing-729-54b1a',
  appId: '1:900841467032:web:bb2137c3b65710fdaa74ed',
};

const ENV_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** Змінні середовища мають перевагу; у прод-збірці без них — прод-конфіг, у dev — нічого. */
const config = ENV_CONFIG.apiKey ? ENV_CONFIG : process.env.NODE_ENV === 'production' ? PROD_CONFIG : null;

/** Без конфігу Firebase (локально без .env) показуємо заглушку замість падіння. */
export const cabinetConfigured = Boolean(config?.apiKey);

let auth: Auth | null = null;
let functions: Functions | null = null;

function app(): FirebaseApp {
  if (getApps().length) return getApp();
  return initializeApp(config ?? {});
}

export function cabinetAuth(): Auth {
  if (!auth) {
    auth = getAuth(app());
    auth.languageCode = 'uk';
    if (useEmulators) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  }
  return auth;
}

export function cabinetFunctions(): Functions {
  if (!functions) {
    functions = getFunctions(app(), 'us-central1');
    if (useEmulators) connectFunctionsEmulator(functions, '127.0.0.1', 5001);
  }
  return functions;
}
