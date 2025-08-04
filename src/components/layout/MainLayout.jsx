import React from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Container,
} from '@mui/material';
import {
  School as SchoolIcon,
  Group as GroupIcon,
  ExitToApp as ExitToAppIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAtom } from 'jotai';
import { userAtom, isAdminAtom } from '../../store/atoms';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useAtom(userAtom);
  const [isAdmin] = useAtom(isAdminAtom);
  const { logout } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LANDING);
    handleClose();
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <Typography
            variant="h5"
            component="h1"
            sx={{ flexGrow: 0, mr: 4, fontWeight: 'bold', cursor: 'pointer' }}
            onClick={() => navigate(ROUTES.CONTENT)}
          >
            SUNIC
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', gap: 2 }}>
            <Button
              color="inherit"
              startIcon={<SchoolIcon />}
              onClick={() => navigate(ROUTES.CONTENT)}
              sx={{
                backgroundColor: isActive('/content') ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              컨텐츠
            </Button>
            
            <Button
              color="inherit"
              startIcon={<GroupIcon />}
              onClick={() => navigate(ROUTES.COMMUNITY)}
              sx={{
                backgroundColor: isActive('/community') ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              커뮤니티
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2">
              {user?.name || user?.email}
              {isAdmin && ' (관리자)'}
            </Typography>
            
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              <Avatar sx={{ width: 32, height: 32 }}>
                <PersonIcon />
              </Avatar>
            </IconButton>
            
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={() => { navigate(ROUTES.PROFILE); handleClose(); }}>
                <PersonIcon sx={{ mr: 1 }} />
                프로필
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ExitToAppIcon sx={{ mr: 1 }} />
                로그아웃
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, backgroundColor: '#f5f5f5' }}>
        <Container maxWidth="xl" sx={{ py: 3 }}>
          {children}
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;