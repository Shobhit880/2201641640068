'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Box, Button, Grid, Stack, TextField, Typography } from '@mui/material';
import { Log } from '@/lib/logger';
import { Mapping, upsertMapping, loadMappings } from '@/lib/storage';
import { generateShortcode, isValidShortcode } from '@/lib/shortcode';

type Row = {
  id: string;
  longUrl: string;
  minutes?: string;
  code?: string;
  error?: string;
};

const MAX_ROWS = 5;
const DEFAULT_MINUTES = 30;

function parseUrl(u: string): URL | null {
  try {
    const url = new URL(u);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

export default function ShortenerForm({
  onCreated,
}: {
  onCreated: (items: Mapping[]) => void;
}) {
  const [rows, setRows] = React.useState<Row[]>([
    { id: uuidv4(), longUrl: '', minutes: '', code: '' },
  ]);

  function addRow() {
    if (rows.length >= MAX_ROWS) return;
    setRows([...rows, { id: uuidv4(), longUrl: '', minutes: '', code: '' }]);
  }

  function removeRow(id: string) {
    setRows(rows.filter((r) => r.id !== id));
  }

  function updateRow(id: string, patch: Partial<Row>) {
    setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function validateRow(r: Row, existingCodes: Set<string>): string | null {
    if (!parseUrl(r.longUrl)) return 'Enter a valid http(s) URL';
    const minutes = r.minutes?.trim() ? Number(r.minutes) : DEFAULT_MINUTES;
    if (!Number.isInteger(minutes) || minutes <= 0)
      return 'Validity must be a positive integer (minutes)';
    if (r.code && !isValidShortcode(r.code))
      return 'Shortcode must be 3-16 chars, lowercase a-z0-9';
    if (r.code && existingCodes.has(r.code)) return 'Shortcode already in use';
    return null;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const existing = new Set(loadMappings().map((m) => m.code));
    const nextRows = rows.map((r) => ({ ...r, error: undefined as string | undefined }));
    let hasError = false;

    // Validate
    for (const r of nextRows) {
      const err = validateRow(r, existing);
      if (err) {
        r.error = err;
        hasError = true;
      }
    }
    setRows(nextRows);
    if (hasError) {
      await Log('warn', 'component', 'validation failed', {
        invalidCount: nextRows.filter((r) => r.error).length,
      });
      return;
    }

    // Create mappings
    const created: Mapping[] = [];
    for (const r of nextRows) {
      const code = r.code?.trim() || generateShortcode(existing);
      existing.add(code);
      const now = Date.now();
      const minutes = r.minutes?.trim() ? Number(r.minutes) : DEFAULT_MINUTES;
      const expiresAt = now + minutes * 60_000;
      const m: Mapping = {
        code,
        longUrl: r.longUrl.trim(),
        createdAt: now,
        expiresAt,
        clicks: 0,
      };
      upsertMapping(m);
      created.push(m);
    }

    onCreated(created);
    await Log('info', 'component', 'created short urls', { count: created.length });
  }

  return (
    <Box component="form" onSubmit={onSubmit}>
      <Stack spacing={2}>
        {rows.map((r, idx) => (
          <Stack
            key={r.id}
            spacing={1}
            sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}
          >
            <Typography variant="subtitle1">URL #{idx + 1}</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Long URL (http/https)"
                  value={r.longUrl}
                  onChange={(e) => updateRow(r.id, { longUrl: e.target.value })}
                  required
                  fullWidth
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextField
                  label="Validity (minutes)"
                  value={r.minutes ?? ''}
                  onChange={(e) => updateRow(r.id, { minutes: e.target.value })}
                  placeholder={`${DEFAULT_MINUTES}`}
                  fullWidth
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextField
                  label="Custom shortcode (optional)"
                  value={r.code ?? ''}
                  onChange={(e) =>
                    updateRow(r.id, { code: e.target.value.toLowerCase() })
                  }
                  placeholder="e.g. abcd123"
                  fullWidth
                />
              </Grid>
            </Grid>
            {r.error && <Typography color="error">{r.error}</Typography>}
            <Stack direction="row" spacing={1}>
              {rows.length > 1 && (
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => removeRow(r.id)}
                >
                  Remove
                </Button>
              )}
            </Stack>
          </Stack>
        ))}
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={addRow} disabled={rows.length >= MAX_ROWS}>
            Add URL
          </Button>
          <Button type="submit" variant="contained">
            Shorten
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
