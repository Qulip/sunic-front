import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  CircularProgress,
  Alert,
  Fab,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { isAdminAtom, contentsAtom, lecturesAtom, categoriesAtom } from '../store/atoms';
import { contentService, lectureService, categoryService } from '../services/contentService';
import { CONTENT_TYPES, DIFFICULTY_LEVELS, LEARNING_TYPES } from '../constants/api';
import MainLayout from '../components/layout/MainLayout';

const ContentListPage = () => {
  const navigate = useNavigate();
  const [isAdmin] = useAtom(isAdminAtom);
  const [contents, setContents] = useAtom(contentsAtom);
  const [lectures, setLectures] = useAtom(lecturesAtom);
  const [categories, setCategories] = useAtom(categoriesAtom);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [contentsResponse, lecturesResponse, categoriesResponse] = await Promise.all([
        contentService.getAllContents(),
        lectureService.getAllLectures(),
        categoryService.getAllCategories(),
      ]);

      if (contentsResponse.success) {
        setContents(contentsResponse.data || []);
      }
      if (lecturesResponse.success) {
        setLectures(lecturesResponse.data || []);
      }
      if (categoriesResponse.success) {
        setCategories(categoriesResponse.data || []);
      }
    } catch (err) {
      setError('데이터를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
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

  const getDifficultyColor = (difficulty) => {
    const colors = {
      [DIFFICULTY_LEVELS.BEGINNER]: 'success',
      [DIFFICULTY_LEVELS.INTERMEDIATE]: 'warning',
      [DIFFICULTY_LEVELS.ADVANCED]: 'error',
    };
    return colors[difficulty] || 'default';
  };

  const filteredContents = contents.filter(content => {
    const matchesSearch = content.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const relatedLecture = lectures.find(lecture => lecture.id === content.lectureId);
    const matchesCategory = !selectedCategory || relatedLecture?.categoryId === parseInt(selectedCategory);
    const matchesDifficulty = !difficultyFilter || relatedLecture?.difficulty === difficultyFilter;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getLectureInfo = (lectureId) => {
    return lectures.find(lecture => lecture.id === lectureId);
  };

  const getCategoryInfo = (categoryId) => {
    return categories.find(category => category.id === categoryId);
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
        <Box display="flex" justifyContent="between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            학습 컨텐츠
          </Typography>
          {isAdmin && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/content/create')}
              sx={{ mb: 2 }}
            >
              컨텐츠 추가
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
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="컨텐츠 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>카테고리</InputLabel>
                <Select
                  value={selectedCategory}
                  label="카테고리"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <MenuItem value="">전체</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>난이도</InputLabel>
                <Select
                  value={difficultyFilter}
                  label="난이도"
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                >
                  <MenuItem value="">전체</MenuItem>
                  <MenuItem value={DIFFICULTY_LEVELS.BEGINNER}>초급</MenuItem>
                  <MenuItem value={DIFFICULTY_LEVELS.INTERMEDIATE}>중급</MenuItem>
                  <MenuItem value={DIFFICULTY_LEVELS.ADVANCED}>고급</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        <Grid container spacing={3}>
          {filteredContents.map((content) => {
            const lecture = getLectureInfo(content.lectureId);
            const category = getCategoryInfo(lecture?.categoryId);
            
            return (
              <Grid item xs={12} sm={6} md={4} key={content.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4,
                    },
                  }}
                  onClick={() => navigate(`/content/${content.id}`)}
                >
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      backgroundColor: 'grey.200',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {lecture?.thumbnail ? (
                      <img
                        src={lecture.thumbnail}
                        alt={content.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Typography variant="h6" color="text.secondary">
                        {content.contentType}
                      </Typography>
                    )}
                  </CardMedia>
                  
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h2" noWrap>
                      {content.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {content.description}
                    </Typography>
                    
                    {lecture && (
                      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                        강의: {lecture.name}
                      </Typography>
                    )}
                    
                    {category && (
                      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                        카테고리: {category.name}
                      </Typography>
                    )}
                    
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        label={content.contentType}
                        size="small"
                        color={getContentTypeColor(content.contentType)}
                      />
                      {lecture?.difficulty && (
                        <Chip
                          label={lecture.difficulty}
                          size="small"
                          color={getDifficultyColor(lecture.difficulty)}
                        />
                      )}
                      {lecture?.learningType && (
                        <Chip
                          label={lecture.learningType}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {filteredContents.length === 0 && !loading && (
          <Box textAlign="center" py={8}>
            <Typography variant="h6" color="text.secondary">
              검색 조건에 맞는 컨텐츠가 없습니다.
            </Typography>
          </Box>
        )}
      </Box>
    </MainLayout>
  );
};

export default ContentListPage;