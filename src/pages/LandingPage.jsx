import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Tab,
  Tabs,
  Paper,
} from '@mui/material';
import { useAtom } from 'jotai';
import { isAuthenticatedAtom } from '../store/atoms';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import { ROUTES } from '../constants/routes';

const LandingPage = () => {
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);
  const [tabValue, setTabValue] = useState(0);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.CONTENT} replace />;
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleRegisterSuccess = () => {
    setTabValue(0);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
          <Box textAlign="center" mb={4}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              SUNIC
            </Typography>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              지식 공유 플랫폼
            </Typography>
            <Typography variant="body1" color="text.secondary">
              직무 지식 학습과 커뮤니티 기반 지식 공유
            </Typography>
          </Box>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
            <Tabs value={tabValue} onChange={handleTabChange} centered>
              <Tab label="로그인" />
              <Tab label="회원가입" />
            </Tabs>
          </Box>

          {tabValue === 0 && <LoginForm />}
          {tabValue === 1 && <RegisterForm onSuccess={handleRegisterSuccess} />}
        </Paper>
      </Container>
    </Box>
  );
};

export default LandingPage;