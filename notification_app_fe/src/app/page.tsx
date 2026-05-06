"use client";
import React, { useState, useEffect } from 'react';
import { Typography, Paper, List, ListItem, ListItemText, Chip, Box, Select, MenuItem, FormControl, InputLabel, CircularProgress, Button, useTheme, alpha } from '@mui/material';
import Log from '@/utils/clientLogger';

export default function AllNotifications() {
  const theme = useTheme();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('');
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());
  const limit = 10;

  useEffect(() => {
    // Load viewed notifications from localStorage
    const saved = localStorage.getItem('viewedNotifications');
    if (saved) {
      setViewedIds(new Set(JSON.parse(saved)));
    }
  }, []);

  const markAsViewed = (id: string) => {
    const updated = new Set(viewedIds);
    updated.add(id);
    setViewedIds(updated);
    localStorage.setItem('viewedNotifications', JSON.stringify(Array.from(updated)));
    Log('frontend', 'info', 'component', `Marked notification ${id} as viewed`);
  };

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      Log('frontend', 'info', 'api', `Fetching notifications page ${page} with type ${filterType || 'All'}`);
      
      let url = `/api/notifications?page=${page}&limit=${limit}`;
      if (filterType) url += `&notification_type=${filterType}`;

      const res = await fetch(url);
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch (e: any) {
        Log('frontend', 'error', 'api', `Error fetching: ${e.message}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, [page, filterType]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>All Notifications</Typography>
        <FormControl sx={{ minWidth: 150 }} size="small">
          <InputLabel>Type</InputLabel>
          <Select
            value={filterType}
            label="Type"
            onChange={(e) => {
                setFilterType(e.target.value);
                setPage(1);
            }}
          >
            <MenuItem value=""><em>All</em></MenuItem>
            <MenuItem value="Event">Event</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
          </Select>
        </FormControl>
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
                                          {n.Type} • {n.Timestamp}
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

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 2 }}>
          <Button 
              disabled={page === 1} 
              variant="outlined" 
              onClick={() => setPage(p => p - 1)}
              sx={{ color: '#f8fafc', borderColor: '#475569', '&:hover': { borderColor: '#818cf8', bgcolor: 'rgba(129, 140, 248, 0.1)' } }}
          >
              Previous
          </Button>
          <Button 
              disabled={notifications.length < limit} 
              variant="outlined" 
              onClick={() => setPage(p => p + 1)}
              sx={{ color: '#f8fafc', borderColor: '#475569', '&:hover': { borderColor: '#818cf8', bgcolor: 'rgba(129, 140, 248, 0.1)' } }}
          >
              Next
          </Button>
      </Box>
    </Box>
  );
}
