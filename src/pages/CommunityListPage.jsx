import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  CircularProgress,
  Alert,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Group as GroupIcon,
  Lock as LockIcon,
  Public as PublicIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { isAdminAtom, communitiesAtom, userAtom } from '../store/atoms';
import { communityService } from '../services/communityService';
import { COMMUNITY_TYPES } from '../constants/api';
import MainLayout from '../components/layout/MainLayout';

const CommunityListPage = () => {
  const navigate = useNavigate();
  const [isAdmin] = useAtom(isAdminAtom);
  const [user] = useAtom(userAtom);
  const [communities, setCommunities] = useAtom(communitiesAtom);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const response = await communityService.getAllCommunities();
      
      if (response.success) {
        setCommunities(response.data || []);
      } else {
        setError('커뮤니티 목록을 불러오는데 실패했습니다.');
      }
    } catch (err) {
      setError('커뮤니티 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const getCommunityTypeIcon = (type) => {
    const icons = {
      [COMMUNITY_TYPES.OPEN]: <PublicIcon />,
      [COMMUNITY_TYPES.CLOSE]: <GroupIcon />,
      [COMMUNITY_TYPES.SECRET]: <LockIcon />,
    };
    return icons[type] || <GroupIcon />;
  };

  const getCommunityTypeColor = (type) => {
    const colors = {
      [COMMUNITY_TYPES.OPEN]: 'success',
      [COMMUNITY_TYPES.CLOSE]: 'primary',
      [COMMUNITY_TYPES.SECRET]: 'warning',
    };
    return colors[type] || 'default';
  };

  const getCommunityTypeLabel = (type) => {
    const labels = {
      [COMMUNITY_TYPES.OPEN]: '공개',
      [COMMUNITY_TYPES.CLOSE]: '비공개',
      [COMMUNITY_TYPES.SECRET]: '비밀',
    };
    return labels[type] || type;
  };

  const filteredCommunities = communities.filter(community => {
    const matchesSearch = community.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         community.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || community.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  const handleJoinCommunity = async (communityId) => {
    try {
      const joinData = {
        communityId,
        userId: user.id,
        registrant: user.id,
      };
      
      const response = await communityService.joinCommunity(communityId, joinData);
      if (response.success) {
        // Refresh communities to update member count
        fetchCommunities();
      }
    } catch (err) {
      setError('커뮤니티 가입에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress size={60} />
        </Box>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            커뮤니티
          </Typography>
          {isAdmin && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/community/create')}
              sx={{ mb: 2 }}
            >
              커뮤니티 생성
            </Button>
          )}
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="커뮤니티 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>타입</InputLabel>
                <Select
                  value={typeFilter}
                  label="타입"
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <MenuItem value="">전체</MenuItem>
                  <MenuItem value={COMMUNITY_TYPES.OPEN}>공개</MenuItem>
                  <MenuItem value={COMMUNITY_TYPES.CLOSE}>비공개</MenuItem>
                  <MenuItem value={COMMUNITY_TYPES.SECRET}>비밀</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        <Grid container spacing={3}>
          {filteredCommunities.map((community) => (
            <Grid item xs={12} sm={6} md={4} key={community.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    {getCommunityTypeIcon(community.type)}
                    <Typography gutterBottom variant="h6" component="h2" noWrap>
                      {community.name}
                    </Typography>
                    <Chip
                      label={getCommunityTypeLabel(community.type)}
                      size="small"
                      color={getCommunityTypeColor(community.type)}
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                    {community.description}
                  </Typography>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Avatar sx={{ width: 24, height: 24 }}>
                      {community.managerName?.charAt(0) || 'M'}
                    </Avatar>
                    <Typography variant="caption" color="text.secondary">
                      관리자: {community.managerName || community.managerEmail}
                    </Typography>
                  </Box>
                  
                  <Typography variant="caption" color="text.secondary" display="block">
                    멤버 수: {community.memberCount || 0}명
                  </Typography>
                  
                  <Typography variant="caption" color="text.secondary" display="block">
                    생성일: {new Date(community.registeredTime).toLocaleDateString()}
                  </Typography>
                </CardContent>
                
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<VisibilityIcon />}
                    onClick={() => navigate(`/community/${community.id}`)}
                  >
                    둘러보기
                  </Button>
                  {community.allowSelfJoin && community.type !== COMMUNITY_TYPES.SECRET && (
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<GroupIcon />}
                      onClick={() => handleJoinCommunity(community.id)}
                    >
                      가입하기
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredCommunities.length === 0 && !loading && (
          <Box textAlign="center" py={8}>
            <Typography variant="h6" color="text.secondary">
              검색 조건에 맞는 커뮤니티가 없습니다.
            </Typography>
          </Box>
        )}
      </Box>
    </MainLayout>
  );
};

export default CommunityListPage;