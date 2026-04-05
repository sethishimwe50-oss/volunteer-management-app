import React from 'react';
import { Container, Box, Typography } from '@mui/material';

const DashboardPage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 3 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1">
          Analytics and charts coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default DashboardPage;