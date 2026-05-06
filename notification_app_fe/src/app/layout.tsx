"use client";
import React, { useMemo } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box, IconButton } from '@mui/material';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const theme = useMemo(() => createTheme({
      palette: {
        mode: 'dark',
        primary: { main: '#818cf8' },
        background: { default: '#0f172a', paper: '#1e293b' },
        text: { primary: '#f8fafc' },
        divider: '#334155',
      },
      shape: { borderRadius: 8 },
      typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      }
    }),
    []
  );

  return (
    <html lang="en">
      <body style={{ backgroundColor: '#0b1120' }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppBar 
              position="sticky" 
              elevation={0} 
              sx={{ 
                backgroundColor: '#0f172a', 
                borderBottom: `1px solid #1e293b` 
              }}
            >
              <Toolbar>
                <Typography 
                  variant="h6" 
                  component="div" 
                  sx={{ 
                    flexGrow: 1, 
                    fontWeight: 'bold', 
                    color: '#818cf8'
                  }}
                >
                  Campus Notifications
                </Typography>
                <Button 
                  color="inherit"
                  component={Link} 
                  href="/" 
                  sx={{ 
                      color: pathname === '/' ? '#f8fafc' : '#94a3b8', 
                      fontWeight: pathname === '/' ? 'bold' : 'normal',
                      letterSpacing: 1
                  }}
                >
                  ALL
                </Button>
                <Button 
                  color="inherit"
                  component={Link} 
                  href="/priority" 
                  sx={{ 
                      color: pathname === '/priority' ? '#f8fafc' : '#94a3b8', 
                      mr: 2, 
                      fontWeight: pathname === '/priority' ? 'bold' : 'normal',
                      letterSpacing: 1
                  }}
                >
                  PRIORITY
                </Button>
                <IconButton sx={{ color: '#f8fafc' }}>
                  <SettingsIcon />
                </IconButton>
              </Toolbar>
            </AppBar>
            <Container maxWidth="md">
              <Box sx={{ my: 4 }}>
                {children}
              </Box>
            </Container>
          </ThemeProvider>
      </body>
    </html>
  );
}
