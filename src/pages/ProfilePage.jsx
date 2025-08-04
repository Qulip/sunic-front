import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Divider,
  Grid,
  Card,
  CardContent,
  Chip,
} from '@mui/material';
import { useAtom } from 'jotai';
import { userAtom, isAdminAtom } from '../store/atoms';
import MainLayout from '../components/layout/MainLayout';

const ProfilePage = () => {
  const [user] = useAtom(userAtom);
  const [isAdmin] = useAtom(isAdminAtom);

  if (!user) {
    return (
      <MainLayout>
        <Typography variant="h6" color="error">
          사용자 정보를 불러올 수 없습니다.
        </Typography>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          프로필
        </Typography>

        <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
          <Box display="flex" alignItems="center" gap={3} mb={3}>
            <Avatar
              sx={{ width: 80, height: 80, fontSize: '2rem' }}
              src={user.userProfile?.profileImgUrl}
            >
              {user.name?.charAt(0) || user.email?.charAt(0)}
            </Avatar>
            
            <Box>
              <Typography variant="h5" gutterBottom>
                {user.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {user.email}
              </Typography>
              <Box display="flex" gap={1}>
                <Chip label={user.role} color={isAdmin ? 'secondary' : 'primary'} />
                {user.userProfile?.nickName && (
                  <Chip label={user.userProfile.nickName} variant="outlined" />
                )}
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    기본 정보
                  </Typography>
                  
                  <Box sx={{ '& > div': { mb: 2 } }}>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        이름
                      </Typography>
                      <Typography variant="body1">
                        {user.name || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        이메일
                      </Typography>
                      <Typography variant="body1">
                        {user.email || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        전화번호
                      </Typography>
                      <Typography variant="body1">
                        {user.phone || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        출생년도
                      </Typography>
                      <Typography variant="body1">
                        {user.birthYear || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        성별
                      </Typography>
                      <Typography variant="body1">
                        {user.gender === 0 ? '남성' : user.gender === 1 ? '여성' : '-'}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    학업 정보
                  </Typography>
                  
                  <Box sx={{ '& > div': { mb: 2 } }}>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        닉네임
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.nickName || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        대학교
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.univName || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        학년
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.univYear ? `${user.userProfile.univYear}학년` : '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        학기
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.univSemester ? `${user.userProfile.univSemester}학기` : '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        전공 분야
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.majorCategory || '-'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        전공명
                      </Typography>
                      <Typography variant="body1">
                        {user.userProfile?.majorName || '-'}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </MainLayout>
  );
};

export default ProfilePage;