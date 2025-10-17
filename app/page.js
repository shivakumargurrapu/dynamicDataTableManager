// app/page.js
'use client';

import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import DataTableManager from './components/DataTableManager';

// Create a theme instance
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

export default function HomePage() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            Dynamic Data Table Manager
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage your data with sorting, filtering, and dynamic columns
          </Typography>
        </Box>
        
        <Paper elevation={2} sx={{ p: 2 }}>
          <DataTableManager />
        </Paper>
      </Container>
    </ThemeProvider>
  );
}