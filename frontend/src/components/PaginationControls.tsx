import React from 'react';
import {
  Box,
  IconButton,
  Pagination,
  Typography,
} from '@mui/material';
import ChevronLeftIcon  from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface PaginationControlsProps {
  page:         number;
  totalPages:   number;
  total:        number;
  limit:        number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
}: PaginationControlsProps): React.ReactElement {
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to   = Math.min(page * limit, total);

  return (
    <Box
      sx={{
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'space-between',
        flexWrap:        'wrap',
        gap:             1,
        mt:              3,
        pt:              2.5,
        borderTop:       '1px solid rgba(148,163,184,0.16)',
      }}
    >
      <Typography
        variant="caption"
        sx={{ color: 'text.disabled', fontVariantNumeric: 'tabular-nums' }}
      >
        {total === 0 ? 'No results' : `${from}\u2013${to} of ${total}`}
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <IconButton
          size="small"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeftIcon fontSize="small" />
        </IconButton>

        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, p) => onPageChange(p)}
          color="primary"
          size="small"
          siblingCount={1}
          boundaryCount={1}
          hidePrevButton
          hideNextButton
        />

        <IconButton
          size="small"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}

