import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';

export const Dashboard: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card><CardContent><Typography variant="h6">Users</Typography><Typography variant="h3">--</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent><Typography variant="h6">Data Items</Typography><Typography variant="h3">--</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent><Typography variant="h6">AI Queries</Typography><Typography variant="h3">--</Typography></CardContent></Card>
        </Grid>
      </Grid>
    </Box>
  );
};
