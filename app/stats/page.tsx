'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Container, Stack, Typography, Button } from '@mui/material';
import { getMapping, recordClick } from '@lib/storage';
import { Log } from '@lib/logger';

function getCoarseLocation(): string | undefined {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz || undefined;
  } catch {
    return undefined;
  }
}

export default function CodePage({ params }: { params: { code: string } }) {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const code = params.code;
    const m = getMapping(code);
    if (!m) {
      setError('Short URL not found');
      Log('warn', 'page', 'redirect failed: not found', { code }).catch(() => {});
      return;
    }
    if (m.expiresAt < Date.now()) {
      setError('Short URL has expired');
      Log('warn', 'page', 'redirect failed: expired', { code }).catch(() => {});
      return;
    }
    recordClick({ code, ts: Date.now(), source: 'direct', location: getCoarseLocation() });
    Log('info', 'page', 'redirecting', { code }).catch(() => {});
    window.location.href = m.longUrl;
  }, [params.code, router]);

  if (!error) return null;
  return (
    <main>
      <Container maxWidth="sm">
        <Stack spacing={2} sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="h5">{error}</Typography>
          <Button onClick={() => router.push('/')} variant="contained">Go Home</Button>
        </Stack>
      </Container>
    </main>
  );
}
