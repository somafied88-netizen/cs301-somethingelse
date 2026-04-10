import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

export const Profile: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Profile</Typography>
      <Card>
        <CardContent>
          <Typography variant="body1">User profile page - coming soon</Typography>
        </CardContent>
      </Card>
    </Box>
  );
};
