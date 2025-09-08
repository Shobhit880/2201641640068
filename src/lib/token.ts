let cached: { token: string; exp: number } | null = null;

export async function getAccessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.exp > now + 60) return cached.token;

  const res = await fetch(process.env.NEXT_PUBLIC_AUTH_API_URL as string, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.NEXT_PUBLIC_AM_EMAIL,
      name: process.env.NEXT_PUBLIC_AM_NAME,
      rollNo: process.env.NEXT_PUBLIC_AM_ROLLNO,
      accessCode: process.env.NEXT_PUBLIC_AM_ACCESS_CODE,
      clientID: process.env.NEXT_PUBLIC_AM_CLIENT_ID,
      clientSecret: process.env.NEXT_PUBLIC_AM_CLIENT_SECRET
    })
  });

  if (!res.ok) throw new Error('auth failed');
  const data = await res.json();
  cached = { token: data.access_token, exp: data.expires_in };
  return data.access_token;
}
