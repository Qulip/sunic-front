import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  PlayArrow as PlayArrowIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  VolumeUp as VolumeUpIcon,
  InsertDriveFile as InsertDriveFileIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useAtom } from 'jotai';
import { selectedContentAtom, lecturesAtom, categoriesAtom } from '../store/atoms';
import { contentService, lectureService, categoryService } from '../services/contentService';
import { CONTENT_TYPES } from '../constants/api';
import MainLayout from '../components/layout/MainLayout';

const ContentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedContent, setSelectedContent] = useAtom(selectedContentAtom);
  const [lectures] = useAtom(lecturesAtom);
  const [categories] = useAtom(categoriesAtom);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lecture, setLecture] = useState(null);
  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetchContentDetail();
  }, [id]);

  const fetchContentDetail = async () => {
    try {
      setLoading(true);
      const response = await contentService.getContentById(id);
      
      if (response.success) {
        setSelectedContent(response.data);
        
        // Fetch related lecture and category data
        if (response.data.lectureId) {
          const lectureResponse = await lectureService.getLectureById(response.data.lectureId);
          if (lectureResponse.success) {
            setLecture(lectureResponse.data);
            
            if (lectureResponse.data.categoryId) {
              const categoryResponse = await categoryService.getCategoryById(lectureResponse.data.categoryId);
              if (categoryResponse.success) {
                setCategory(categoryResponse.data);
              }
            }
          }
        }
      } else {
        setError('컨텐츠를 찾을 수 없습니다.');
      }
    } catch (err) {
      setError('컨텐츠를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const getContentIcon = (type) => {
    const icons = {
      [CONTENT_TYPES.VIDEO]: <PlayArrowIcon />,
      [CONTENT_TYPES.DOCUMENT]: <DescriptionIcon />,
      [CONTENT_TYPES.IMAGE]: <ImageIcon />,
      [CONTENT_TYPES.AUDIO]: <VolumeUpIcon />,
      [CONTENT_TYPES.OTHER]: <InsertDriveFileIcon />,
    };
    return icons[type] || <InsertDriveFileIcon />;
  };

  const getContentTypeColor = (type) => {
    const colors = {
      [CONTENT_TYPES.VIDEO]: 'error',
      [CONTENT_TYPES.DOCUMENT]: 'primary',
      [CONTENT_TYPES.IMAGE]: 'secondary',
      [CONTENT_TYPES.AUDIO]: 'warning',
      [CONTENT_TYPES.OTHER]: 'default',
    };
    return colors[type] || 'default';
  };

  const renderContentViewer = () => {
    if (!selectedContent?.url) return null;

    switch (selectedContent.contentType) {
      case CONTENT_TYPES.VIDEO:
        return (
          <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
            <video
              controls
              style={{ width: '100%', height: 'auto', borderRadius: 8 }}
              poster={lecture?.thumbnail}
            >
              <source src={selectedContent.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </Box>
        );
        
      case CONTENT_TYPES.IMAGE:
        return (
          <Box sx={{ textAlign: 'center' }}>
            <img
              src={selectedContent.url}
              alt={selectedContent.name}
              style={{ maxWidth: '100%', height: 'auto', borderRadius: 8 }}
            />
          </Box>
        );
        
      case CONTENT_TYPES.AUDIO:
        return (
          <Box sx={{ width: '100%', maxWidth: 600, mx: 'auto' }}>
            <audio controls style={{ width: '100%' }}>
              <source src={selectedContent.url} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </Box>
        );
        
      case CONTENT_TYPES.DOCUMENT:
        return (
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              startIcon={<DescriptionIcon />}
              href={selectedContent.url}
              target="_blank"
              rel="noopener noreferrer"
              size="large"
            >
              문서 보기
            </Button>
          </Box>
        );
        
      default:
        return (
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              startIcon={<InsertDriveFileIcon />}
              href={selectedContent.url}
              target="_blank"
              rel="noopener noreferrer"
              size="large"
            >
              파일 열기
            </Button>
          </Box>
        );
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

  if (error || !selectedContent) {
    return (
      <MainLayout>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || '컨텐츠를 찾을 수 없습니다.'}
        </Alert>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/content')}>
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
          onClick={() => navigate('/content')}
          sx={{ mb: 2 }}
        >
          목록으로 돌아가기
        </Button>

        <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            {getContentIcon(selectedContent.contentType)}
            <Typography variant="h4" component="h1">
              {selectedContent.name}
            </Typography>
            <Chip
              label={selectedContent.contentType}
              color={getContentTypeColor(selectedContent.contentType)}
            />
          </Box>

          <Typography variant="body1" paragraph>
            {selectedContent.description}
          </Typography>

          <Divider sx={{ my: 3 }} />

          {renderContentViewer()}
        </Paper>

        {(lecture || category) && (
          <Grid container spacing={3}>
            {lecture && (
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      연관 강의
                    </Typography>
                    <Typography variant="h5" color="primary" gutterBottom>
                      {lecture.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {lecture.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip label={lecture.difficulty} size="small" />
                      <Chip label={lecture.learningType} size="small" variant="outlined" />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {category && (
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      카테고리
                    </Typography>
                    <Typography variant="h5" color="secondary" gutterBottom>
                      {category.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {category.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            )}
          </Grid>
        )}
      </Box>
    </MainLayout>
  );
};

export default ContentDetailPage;