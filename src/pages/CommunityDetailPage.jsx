import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Group as GroupIcon,
  ExitToApp as ExitToAppIcon,
  Announcement as AnnouncementIcon,
  Forum as ForumIcon,
} from '@mui/icons-material';
import { useAtom } from 'jotai';
import { selectedCommunityAtom, postsAtom, userAtom, isAdminAtom } from '../store/atoms';
import { communityService, postService } from '../services/communityService';
import { COMMUNITY_TYPES, POST_TYPES } from '../constants/api';
import MainLayout from '../components/layout/MainLayout';

const CommunityDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedCommunity, setSelectedCommunity] = useAtom(selectedCommunityAtom);
  const [posts, setPosts] = useAtom(postsAtom);
  const [user] = useAtom(userAtom);
  const [isAdmin] = useAtom(isAdminAtom);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    fetchCommunityDetail();
  }, [id]);

  const fetchCommunityDetail = async () => {
    try {
      setLoading(true);
      const [communityResponse, postsResponse] = await Promise.all([
        communityService.getCommunityById(id),
        postService.getPostsByCommunity(id),
      ]);
      
      if (communityResponse.success) {
        setSelectedCommunity(communityResponse.data);
      } else {
        setError('커뮤니티를 찾을 수 없습니다.');
        return;
      }
      
      if (postsResponse.success) {
        setPosts(postsResponse.data || []);
      }

      // Check membership
      try {
        const membershipResponse = await communityService.checkMembership(id, user.id);
        setIsMember(membershipResponse.success && membershipResponse.data);
      } catch (err) {
        // Non-critical error, continue
      }
    } catch (err) {
      setError('커뮤니티 정보를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinCommunity = async () => {
    try {
      const joinData = {
        communityId: parseInt(id),
        userId: user.id,
        registrant: user.id,
      };
      
      const response = await communityService.joinCommunity(id, joinData);
      if (response.success) {
        setIsMember(true);
        // Refresh community data to update member count
        fetchCommunityDetail();
      }
    } catch (err) {
      setError('커뮤니티 가입에 실패했습니다.');
    }
  };

  const handleLeaveCommunity = async () => {
    try {
      const response = await communityService.leaveCommunity(id, user.id);
      if (response.success) {
        setIsMember(false);
        // Refresh community data to update member count
        fetchCommunityDetail();
      }
    } catch (err) {
      setError('커뮤니티 탈퇴에 실패했습니다.');
    }
  };

  const getCommunityTypeLabel = (type) => {
    const labels = {
      [COMMUNITY_TYPES.OPEN]: '공개',
      [COMMUNITY_TYPES.CLOSE]: '비공개',
      [COMMUNITY_TYPES.SECRET]: '비밀',
    };
    return labels[type] || type;
  };

  const getCommunityTypeColor = (type) => {
    const colors = {
      [COMMUNITY_TYPES.OPEN]: 'success',
      [COMMUNITY_TYPES.CLOSE]: 'primary',
      [COMMUNITY_TYPES.SECRET]: 'warning',
    };
    return colors[type] || 'default';
  };

  const getPostTypeIcon = (type) => {
    return type === POST_TYPES.NOTIFICATION ? <AnnouncementIcon /> : <ForumIcon />;
  };

  const getPostTypeColor = (type) => {
    return type === POST_TYPES.NOTIFICATION ? 'warning' : 'default';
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

  if (error || !selectedCommunity) {
    return (
      <MainLayout>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || '커뮤니티를 찾을 수 없습니다.'}
        </Alert>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/community')}>
          목록으로 돌아가기
        </Button>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/community')}
          sx={{ mb: 2 }}
        >
          목록으로 돌아가기
        </Button>

        <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
            <Box>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <Typography variant="h4" component="h1">
                  {selectedCommunity.name}
                </Typography>
                <Chip
                  label={getCommunityTypeLabel(selectedCommunity.type)}
                  color={getCommunityTypeColor(selectedCommunity.type)}
                />
              </Box>
              
              <Typography variant="body1" paragraph>
                {selectedCommunity.description}
              </Typography>
            </Box>

            <Box display="flex" gap={1}>
              {isMember ? (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<ExitToAppIcon />}
                  onClick={handleLeaveCommunity}
                >
                  탈퇴하기
                </Button>
              ) : (
                selectedCommunity.allowSelfJoin && (
                  <Button
                    variant="contained"
                    startIcon={<GroupIcon />}
                    onClick={handleJoinCommunity}
                  >
                    가입하기
                  </Button>
                )
              )}
              
              {(isMember || isAdmin) && (
                <Button  
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate(`/community/${id}/post/create`)}
                >
                  게시물 작성
                </Button>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Avatar sx={{ width: 32, height: 32 }}>
                  {selectedCommunity.managerName?.charAt(0) || 'M'}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2">
                    관리자: {selectedCommunity.managerName || selectedCommunity.managerEmail}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {selectedCommunity.managerEmail}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                멤버 수: {selectedCommunity.memberCount || 0}명
              </Typography>
              <Typography variant="body2" color="text.secondary">
                생성일: {new Date(selectedCommunity.registeredTime).toLocaleDateString()}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h5" component="h2">
              게시물 ({posts.length})
            </Typography>
          </Box>

          {posts.length === 0 ? (
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                아직 게시물이 없습니다.
              </Typography>
              {(isMember || isAdmin) && (
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate(`/community/${id}/post/create`)}
                  sx={{ mt: 2 }}
                >
                  첫 번째 게시물 작성하기
                </Button>
              )}
            </Box>
          ) : (
            <List>
              {posts.map((post, index) => (
                <React.Fragment key={post.id}>
                  <ListItem
                    alignItems="flex-start"
                    sx={{
                      cursor: 'pointer',
                      borderRadius: 1,
                      mb: 1,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                    onClick={() => navigate(`/community/${id}/post/${post.id}`)}
                  >
                    <ListItemAvatar>
                      {getPostTypeIcon(post.postType)}
                    </ListItemAvatar>
                    
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="h6" component="span">
                            {post.title}
                          </Typography>
                          {post.postType === POST_TYPES.NOTIFICATION && (
                            <Chip
                              label="공지"
                              size="small"
                              color={getPostTypeColor(post.postType)}
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                            {post.content?.substring(0, 100)}
                            {post.content?.length > 100 && '...'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            작성일: {new Date(post.registeredTime).toLocaleDateString()}
                            {post.comments?.length > 0 && ` • 댓글 ${post.comments.length}개`}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  
                  {index < posts.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Paper>
      </Box>
    </MainLayout>
  );
};

export default CommunityDetailPage;