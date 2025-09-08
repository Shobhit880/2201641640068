'use client';

import * as React from 'react';
import { Container, Stack, Typography } from '@mui/material';
import ShortenerForm from '@components/ShortenerForm';
import ResultsList from '@components/ResultsList';
import { Mapping } from '@lib/storage';
import { Log } from '@lib/logger';

export default function Page() {
  const [results, setResults] = React.useState<Mapping[]>([]);

  React.useEffect(() => {
    Log('info', 'page', 'shortener page mounted').catch(() => {});
  }, []);

  return (
    <main>
      <Container maxWidth="md">
        <Stack spacing={3}>
          <Typography variant="h4">URL Shortener</Typography>
          <ShortenerForm onCreated={setResults} />
          <ResultsList items={results} />
        </Stack>
      </Container>
    </main>
  );
}
