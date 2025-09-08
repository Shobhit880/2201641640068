'use client';

import * as React from 'react';
import { Card, CardContent, Link as MLink, Stack, Typography } from '@mui/material';
import { Mapping } from '@lib/storage';

export default function ResultsList({ items }: { items: Mapping[] }) {
  if (!items.length) return null;
  return (
    <Stack spacing={2} sx={{ mt: 2 }}>
      {items.map(m => {
        const shortUrl = `http://localhost:3000/${m.code}`;
        return (
          <Card key={m.code} variant="outlined">
            <CardContent>
              <Typography variant="subtitle1">{m.longUrl}</Typography>
              <Typography variant="body2">Short URL: <MLink href={shortUrl}>{shortUrl}</MLink></Typography>
              <Typography variant="body2">
                Expires: {new Date(m.expiresAt).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        );
      })}
    </Stack>
  );
}
