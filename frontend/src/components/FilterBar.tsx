import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import type { NotificationType } from '../types/notification';


interface FilterBarProps {
  type:           NotificationType | '';
  onTypeChange:   (type: NotificationType | '') => void;
  limit:          number;
  onLimitChange:  (limit: number) => void;
  limitOptions?:  number[];
}

export function FilterBar({
  type,
  onTypeChange,
  limit,
  onLimitChange,
  limitOptions = [10, 20, 50],
}: FilterBarProps): React.ReactElement {

  function handleTypeChange(e: SelectChangeEvent): void {
    onTypeChange(e.target.value as NotificationType | '');
  }

  function handleLimitChange(_: React.MouseEvent<HTMLElement>, val: number | null): void {
    if (val !== null) onLimitChange(val);
  }

  return (
    <Box
      sx={{
        display:     'flex',
        alignItems:  'center',
        flexWrap:    'wrap',
        gap:         2,
        mb:          2.5,
        px:          2,
        py:          1.5,
        borderRadius: '8px',
        background:  '#fff',
        border:      '1px solid rgba(0,0,0,0.08)',
      }}
    >
      {/* Type selector */}
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="filter-type-label">Type</InputLabel>
        <Select
          labelId="filter-type-label"
          value={type}
          label="Type"
          onChange={handleTypeChange}
        >
          <MenuItem value="">All types</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>

      {/* Spacer */}
      <Box sx={{ flex: 1 }} />

      {/* Items-per-page */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, whiteSpace: 'nowrap' }}>
          Per page
        </Typography>
        <ToggleButtonGroup
          value={limit}
          exclusive
          onChange={handleLimitChange}
          size="small"
          aria-label="items per page"
        >
          {limitOptions.map((opt) => (
            <ToggleButton key={opt} value={opt} aria-label={`${opt} per page`}>
              {opt}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
}


interface TopNToggleProps {
  n:         number;
  onChange:  (n: number) => void;
  options?:  number[];
}

export function TopNToggle({
  n,
  onChange,
  options = [10, 15, 20],
}: TopNToggleProps): React.ReactElement {

  function handleChange(_: React.MouseEvent<HTMLElement>, val: number | null): void {
    if (val !== null) onChange(val);
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, whiteSpace: 'nowrap' }}>
        Show top
      </Typography>
      <ToggleButtonGroup
        value={n}
        exclusive
        onChange={handleChange}
        size="small"
        aria-label="top N count"
        color="primary"
      >
        {options.map((opt) => (
          <ToggleButton key={opt} value={opt} aria-label={`top ${opt}`}>
            {opt}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
