import React, { useState } from 'react';
import { Container, Box, Button, Typography } from '@mui/material';
import { Add } from '@mui/icons-material';

const VolunteersPage = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Typography variant="h4">Volunteers</Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenDialog}
          >
            Add New Volunteer
          </Button>
        </Box>

        <Typography variant="body1">
          Volunteer management features coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default VolunteersPage;