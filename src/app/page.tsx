'use client';

import React from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Avatar,
  Divider,
  IconButton,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import ChatIcon from '@mui/icons-material/Chat';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';

export default function LinkedInHome() {
  return (
    <Box>
      {/* Header */}
      <AppBar position="sticky" color="inherit">
        <Container maxWidth="lg">
          <Toolbar>
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, gap: 2 }}>
              <Typography variant="h6" color="primary">
                Linked
              </Typography>
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexGrow: 1, maxWidth: 400 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: { xs: 1, md: 2 } }}>
              <IconButton color="primary">
                <HomeIcon />
              </IconButton>
              <IconButton color="inherit">
                <PeopleIcon />
              </IconButton>
              <IconButton color="inherit">
                <WorkIcon />
              </IconButton>
              <IconButton color="inherit">
                <ChatIcon />
              </IconButton>
              <IconButton color="inherit">
                <NotificationsIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Left Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ position: { md: 'sticky' }, top: 80 }}>
              <Paper>
                <Box sx={{ p: 2, textAlign: 'center' }}>
                  <Avatar sx={{ width: 72, height: 72, mx: 'auto', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Candidate Name
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Next.js & MUI Developer
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="caption" color="text.secondary">
                    Profile viewers: 42
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Grid>

          {/* Center Feed */}
          <Grid size={{ xs: 12, md: 6 }}>
            {/* Create Post */}
            <Paper sx={{ p: 2, mb: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Avatar />
                <TextField
                  fullWidth
                  placeholder="Start a post"
                  variant="outlined"
                  size="small"
                />
              </Box>
            </Paper>

            {/* Feed Posts */}
            {[1, 2, 3, 4, 5].map((post) => (
              <Paper key={post} sx={{ p: 2, mb: 2 }}>
                <Box sx={{ display: 'flex', mb: 2 }}>
                  <Avatar sx={{ mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Hiring Manager {post}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Recruiter at TopTech • 2h
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" paragraph>
                  We are impressed with your ability to use the MUI Grid system effectively.
                  This layout is perfectly responsive and uses standard components!
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1 }}>
                  <Button size="small" color="inherit">
                    Like
                  </Button>
                  <Button size="small" color="inherit">
                    Comment
                  </Button>
                  <Button size="small" color="inherit">
                    Share
                  </Button>
                </Box>
              </Paper>
            ))}
          </Grid>

          {/* Right Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ position: { md: 'sticky' }, top: 80 }}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  LinkedIn News
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    • Next.js 15 Released
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Top news • 12,402 readers
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    • Remote work trends
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    2d ago • 8,100 readers
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    • AI in development
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    3d ago • 5,200 readers
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
