'use client';

import * as React from 'react';
import {
  Accordion, AccordionDetails, AccordionSummary, Chip, Link as MLink, Stack,
  Table, TableBody, TableCell, TableHead, TableRow, Typography
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { listMappings, listClicks } from '@lib/storage';

export default function StatsTable() {
  const mappings = listMappings();
  const clicks = listClicks();

  return (
    <Stack spacing={2}>
      {mappings.map(m => {
        const shortUrl = `http://localhost:3000/${m.code}`;
        const mClicks = clicks.filter(c => c.code === m.code);
        return (
          <Accordion key={m.code}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ width: '100%', justifyContent: 'space-between' }}>
                <Typography variant="subtitle1">{m.code}</Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip label={`Clicks: ${mClicks.length}`} />
                  <Typography variant="body2">
                    <MLink href={shortUrl}>{shortUrl}</MLink>
                  </Typography>
                </Stack>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">Original: {m.longUrl}</Typography>
              <Typography variant="body2">Created: {new Date(m.createdAt).toLocaleString()}</Typography>
              <Typography variant="body2">Expires: {new Date(m.expiresAt).toLocaleString()}</Typography>
              <Table size="small" sx={{ mt: 2 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>Source</TableCell>
                    <TableCell>Location</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mClicks.map((c, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{new Date(c.ts).toLocaleString()}</TableCell>
                      <TableCell>{c.source}</TableCell>
                      <TableCell>{c.location ?? '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Stack>
  );
}
