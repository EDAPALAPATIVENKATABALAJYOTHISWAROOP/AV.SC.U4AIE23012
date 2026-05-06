"use client";
import React, { useState, useEffect } from 'react';
import { Typography, Paper, List, ListItem, ListItemText, Chip, Box, CircularProgress, TextField, Button, useTheme, alpha } from '@mui/material';
import Log from '@/utils/clientLogger';

export default function PriorityNotifications() {
  const theme = useTheme();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [nLimit, setNLimit] = useState(10);
  const [inputN, setInputN] = useState('10');
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem('viewedNotifications');
    if (saved) {
      setViewedIds(new Set(JSON.parse(saved)));
    }
  }, []);

  const fetchPriority = async () => {
    setLoading(true);
    try {
      Log('frontend', 'info', 'api', `Fetching priority notifications, Top N: ${nLimit}`);
      const res = await fetch(`/api/priority?n=${nLimit}`);
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch (e: any) {
        Log('frontend', 'error', 'api', `Priority error: ${e.message}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPriority();
  }, [nLimit]);

  const handleApply = () => {
      const parsed = parseInt(inputN);
      if (!isNaN(parsed) && parsed > 0) {
          setNLimit(parsed);
      }
  }

  const markAsViewed = (id: string) => {
    const updated = new Set(viewedIds);
    updated.add(id);
    setViewedIds(updated);
    localStorage.setItem('viewedNotifications', JSON.stringify(Array.from(updated)));
    Log('frontend', 'info', 'component', `Marked priority notification ${id} as viewed`);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Priority Inbox</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField 
              label="Top N" 
              variant="outlined" 
              size="small" 
              value={inputN}
              onChange={(e) => setInputN(e.target.value)}
              sx={{ width: 80 }}
          />
          <Button variant="contained" onClick={handleApply}>Apply</Button>
        </Box>
      </Box>

      {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
      ) : (
          <Paper elevation={0} sx={{ overflow: 'hidden', borderRadius: 2, bgcolor: '#273347', border: '1px solid rgba(255,255,255,0.1)' }}>
              <List disablePadding>
                  {notifications.map((n, idx) => {
                      const isUnread = !viewedIds.has(n.ID);
                      return (
                          <ListItem 
                              key={idx} 
                              onClick={() => markAsViewed(n.ID)}
                              sx={{ 
                                  cursor: 'pointer',
                                  transition: 'all 0.2s',
                                  bgcolor: 'transparent',
                                  borderBottom: idx !== notifications.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                                  py: 2.5,
                                  px: 3,
                                  '&:hover': {
                                      bgcolor: 'rgba(255, 255, 255, 0.05)'
                                  }
                              }}
                          >
                              <ListItemText 
                                  primary={
                                      <Typography variant="subtitle1" sx={{ fontWeight: '600', color: '#ffffff', mb: 0.5, letterSpacing: 0.2 }}>
                                          {n.Message}
                                      </Typography>
                                  } 
                                  secondary={
                                      <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                                          {n.Type} • Priority #{idx + 1} • {n.Timestamp}
                                      </Typography>
                                  } 
                              />
                              <Chip 
                                  label="New" 
                                  sx={{ 
                                      fontWeight: '600', 
                                      height: 24,
                                      fontSize: '0.75rem',
                                      bgcolor: '#818cf8', 
                                      color: 'white',
                                      px: 1,
                                      display: isUnread ? 'inline-flex' : 'none' 
                                  }}
                              />
                          </ListItem>
                      )
                  })}
                  {notifications.length === 0 && (
                      <ListItem sx={{ p: 4, justifyContent: 'center' }}>
                          <Typography color="#94a3b8">No notifications found.</Typography>
                      </ListItem>
                  )}
              </List>
          </Paper>
      )}
    </Box>
  );
}
