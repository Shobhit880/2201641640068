'use client';

import * as React from 'react';
import { Container, Stack, Typography } from '@mui/material';
import ShortenerForm from '../src/components/ShortenerForm';
import ResultsList from '../src/components/ResultsList';
import type { Mapping } from '../src/lib/storage';
import { Log } from '../src/lib/logger';

export default function Page() {
  const [results, setResults] = React.useState<Mapping[]>([]);

  React.useEffect(() => {
    // Optional log that the page mounted; ignore errors to avoid UI breaks
    Log('info', 'page', 'shortener page mounted').catch(() => {});
  }, []);

  return (
    <main>
      <Container maxWidth="md">
        <Stack spacing={3} sx={{ py: 4 }}>
          <Typography variant="h4" component="h1">URL Shortener</Typography>
          <ShortenerForm onCreated={setResults} />
          <ResultsList items={results} />
        </Stack>
      </Container>
    </main>
  );
}
