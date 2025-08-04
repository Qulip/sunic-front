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
  Chip,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Send as SendIcon,
  Delete as DeleteIcon,
  Announcement as AnnouncementIcon,
  Forum as ForumIcon,
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { useAtom } from 'jotai';
import { selectedPostAtom, commentsAtom, userAtom, isAdminAtom } from '../store/atoms';
import { postService } from '../services/communityService';
import { POST_TYPES } from '../constants/api';
import MainLayout from '../components/layout/MainLayout';

const PostDetailPage = () => {
  const { communityId, postId } = useParams();
  const navigate = useNavigate();
  const [selectedPost, setSelectedPost] = useAtom(selectedPostAtom);
  const [comments, setComments] = useAtom(commentsAtom);
  const [user] = useAtom(userAtom);
  const [isAdmin] = useAtom(isAdminAtom);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    fetchPostDetail();
  }, [postId]);

  const fetchPostDetail = async () => {
    try {
      setLoading(true);
      const [postResponse, commentsResponse] = await Promise.all([
        postService.getPostById(postId),
        postService.getComments(postId),
      ]);
      
      if (postResponse.success) {
        setSelectedPost(postResponse.data);
      } else {
        setError('게시물을 찾을 수 없습니다.');
        return;
      }
      
      if (commentsResponse.success) {
        setComments(commentsResponse.data || []);
      }
    } catch (err) {
      setError('게시물 정보를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmitComment = async (data) => {
    try {
      setCommentLoading(true);
      const commentData = {
        content: data.content,
        postId: parseInt(postId),
        registrant: user.id,
      };
      
      const response = await postService.createComment(postId, commentData);
      if (response.success) {
        reset();
        // Refresh comments
        const commentsResponse = await postService.getComments(postId);
        if (commentsResponse.success) {
          setComments(commentsResponse.data || []);
        }
      }
    } catch (err) {
      setError('댓글 작성에 실패했습니다.');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('댓글을 삭제하시겠습니까?')) return;
    
    try {
      const response = await postService.deleteComment(commentId, user.id);
      if (response.success) {
        // Refresh comments
        const commentsResponse = await postService.getComments(postId);
        if (commentsResponse.success) {
          setComments(commentsResponse.data || []);
        }
      }
    } catch (err) {
      setError('댓글 삭제에 실패했습니다.');
    }
  };

  const getPostTypeIcon = (type) => {
    return type === POST_TYPES.NOTIFICATION ? <AnnouncementIcon /> : <ForumIcon />;
  };

  const getPostTypeColor = (type) => {
    return type === POST_TYPES.NOTIFICATION ? 'warning' : 'default';
  };

  const canDeleteComment = (comment) => {
    return isAdmin || comment.registrant === user.id;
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

  if (error || !selectedPost) {
    return (
      <MainLayout>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || '게시물을 찾을 수 없습니다.'}
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/community/${communityId}`)}
        >
          커뮤니티로 돌아가기
        </Button>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/community/${communityId}`)}
          sx={{ mb: 2 }}
        >
          커뮤니티로 돌아가기
        </Button>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            {getPostTypeIcon(selectedPost.postType)}
            <Typography variant="h4" component="h1">
              {selectedPost.title}
            </Typography>
            {selectedPost.postType === POST_TYPES.NOTIFICATION && (
              <Chip
                label="공지"
                color={getPostTypeColor(selectedPost.postType)}
              />
            )}
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            작성일: {new Date(selectedPost.registeredTime).toLocaleString()}
            {selectedPost.modifiedTime !== selectedPost.registeredTime && (
              <span> (수정: {new Date(selectedPost.modifiedTime).toLocaleString()})</span>
            )}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
            {selectedPost.content}
          </Typography>
        </Paper>

        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            댓글 ({comments.length})
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmitComment)} sx={{ mb: 3 }}>
            <TextField
              {...register('content', {
                required: '댓글 내용을 입력해주세요',
                minLength: {
                  value: 1,
                  message: '댓글은 최소 1자 이상이어야 합니다',
                },
              })}
              multiline
              rows={3}
              fullWidth
              placeholder="댓글을 입력하세요..."
              error={!!errors.content}
              helperText={errors.content?.message}
              sx={{ mb: 2 }}
            />
            
            <Box display="flex" justifyContent="flex-end">
              <Button
                type="submit"
                variant="contained"
                startIcon={commentLoading ? <CircularProgress size={16} /> : <SendIcon />}
                disabled={commentLoading}
              >
                댓글 작성
              </Button>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {comments.length === 0 ? (
            <Box textAlign="center" py={4}>
              <Typography variant="body2" color="text.secondary">
                아직 댓글이 없습니다. 첫 번째 댓글을 작성해보세요!
              </Typography>
            </Box>
          ) : (
            <List>
              {comments.map((comment, index) => (
                <React.Fragment key={comment.id}>
                  <ListItem alignItems="flex-start" sx={{ pl: 0 }}>
                    <ListItemAvatar>
                      <Avatar>
                        {comment.registrant?.toString().charAt(0) || 'U'}
                      </Avatar>
                    </ListItemAvatar>
                    
                    <ListItemText
                      primary={
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Typography variant="subtitle2">
                            사용자 {comment.registrant}
                          </Typography>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(comment.registeredTime).toLocaleString()}
                            </Typography>
                            {canDeleteComment(comment) && (
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleDeleteComment(comment.id)}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            )}
                          </Box>
                        </Box>
                      }
                      secondary={
                        <Typography
                          variant="body2"
                          sx={{ mt: 1, whiteSpace: 'pre-wrap' }}
                        >
                          {comment.content}
                        </Typography>
                      }
                    />
                  </ListItem>
                  
                  {index < comments.length - 1 && <Divider variant="inset" component="li" />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Paper>
      </Box>
    </MainLayout>
  );
};

export default PostDetailPage;