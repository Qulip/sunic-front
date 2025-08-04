import React from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';

const ErrorAlert = ({ 
  message = 'An error occurred', 
  title = 'Error',
  onRetry,
  severity = 'error' 
}) => {
  return (
    <Alert severity={severity} sx={{ mb: 3 }}>
      <AlertTitle>{title}</AlertTitle>
      {message}
      {onRetry && (
        <Box sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={onRetry}
          >
            다시 시도
          </Button>
        </Box>
      )}
    </Alert>
  );
};

export default ErrorAlert;