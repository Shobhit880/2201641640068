import { getAccessToken } from './token';

type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
type Pkg =
  | 'api' | 'component' | 'hook' | 'page' | 'state' | 'style'
  | 'auth' | 'config' | 'middleware' | 'utils';

const LEVELS: Level[] = ['debug', 'info', 'warn', 'error', 'fatal'];
const PKGS: Pkg[] = [
  'api', 'component', 'hook', 'page', 'state', 'style',
  'auth', 'config', 'middleware', 'utils'
];

export async function Log(level: Level, pkg: Pkg, message: string, extra?: Record<string, unknown>) {
  try {
    if (!LEVELS.includes(level)) throw new Error('invalid level');
    if (!PKGS.includes(pkg)) throw new Error('invalid package');

    const token = await getAccessToken();
    const body = {
      stack: 'frontend',
      level,
      package: pkg,
      message,
      context: {
        ts: new Date().toISOString(),
        path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        ua: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
        ...extra
      }
    };

    const res = await fetch(process.env.NEXT_PUBLIC_LOGS_API_URL as string, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`log failed: ${res.status}`);
    return await res.json();
  } catch {
    // Fail-open: never break UI if logging fails
    return null;
  }
}
