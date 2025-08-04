import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { USER_ROLES } from '../../constants/api';

const RegisterForm = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register: registerUser } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    setError('');
    setSuccess('');
    setLoading(true);
    
    try {
      const registerData = {
        email: data.email,
        name: data.name,
        password: data.password,
        phone: data.phone,
        birthYear: data.birthYear,
        gender: parseInt(data.gender),
        role: data.role,
        userProfile: {
          nickName: data.nickName,
          univName: data.univName,
          univYear: parseInt(data.univYear),
          univSemester: parseInt(data.univSemester),
          majorCategory: data.majorCategory,
          majorName: data.majorName,
          profileImgUrl: '',
        },
      };

      const result = await registerUser(registerData);
      if (result.success) {
        setSuccess('회원가입이 완료되었습니다. 로그인해주세요.');
        if (onSuccess) {
          setTimeout(() => onSuccess(), 2000);
        }
      } else {
        setError(result.message || 'Registration failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        회원가입
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}
      
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          {...register('email', {
            required: '이메일을 입력해주세요',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: '올바른 이메일 형식을 입력해주세요',
            },
          })}
          margin="normal"
          fullWidth
          label="이메일"
          type="email"
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        
        <TextField
          {...register('name', { required: '이름을 입력해주세요' })}
          margin="normal"
          fullWidth
          label="이름"
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        
        <TextField
          {...register('nickName', { required: '닉네임을 입력해주세요' })}
          margin="normal"
          fullWidth
          label="닉네임"
          error={!!errors.nickName}
          helperText={errors.nickName?.message}
        />
        
        <TextField
          {...register('password', {
            required: '비밀번호를 입력해주세요',
            minLength: {
              value: 6,
              message: '비밀번호는 최소 6자 이상이어야 합니다',
            },
          })}
          margin="normal"
          fullWidth
          label="비밀번호"
          type="password"
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        
        <TextField
          {...register('confirmPassword', {
            required: '비밀번호 확인을 입력해주세요',
            validate: (value) =>
              value === password || '비밀번호가 일치하지 않습니다',
          })}
          margin="normal"
          fullWidth
          label="비밀번호 확인"
          type="password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
        
        <TextField
          {...register('phone', { required: '전화번호를 입력해주세요' })}
          margin="normal"
          fullWidth
          label="전화번호"
          error={!!errors.phone}
          helperText={errors.phone?.message}
        />
        
        <TextField
          {...register('birthYear', { required: '출생년도를 입력해주세요' })}
          margin="normal"
          fullWidth
          label="출생년도"
          type="number"
          error={!!errors.birthYear}
          helperText={errors.birthYear?.message}
        />
        
        <FormControl fullWidth margin="normal" error={!!errors.gender}>
          <InputLabel>성별</InputLabel>
          <Select
            {...register('gender', { required: '성별을 선택해주세요' })}
            label="성별"
          >
            <MenuItem value={0}>남성</MenuItem>
            <MenuItem value={1}>여성</MenuItem>
          </Select>
          {errors.gender && (
            <FormHelperText>{errors.gender.message}</FormHelperText>
          )}
        </FormControl>
        
        <FormControl fullWidth margin="normal" error={!!errors.role}>
          <InputLabel>역할</InputLabel>
          <Select
            {...register('role', { required: '역할을 선택해주세요' })}
            label="역할"
          >
            <MenuItem value={USER_ROLES.USER}>사용자</MenuItem>
            <MenuItem value={USER_ROLES.ADMIN}>관리자</MenuItem>
          </Select>
          {errors.role && (
            <FormHelperText>{errors.role.message}</FormHelperText>
          )}
        </FormControl>
        
        <TextField
          {...register('univName', { required: '대학교명을 입력해주세요' })}
          margin="normal"
          fullWidth
          label="대학교명"
          error={!!errors.univName}
          helperText={errors.univName?.message}
        />
        
        <TextField
          {...register('univYear', { required: '학년을 입력해주세요' })}
          margin="normal"
          fullWidth
          label="학년"
          type="number"
          error={!!errors.univYear}
          helperText={errors.univYear?.message}
        />
        
        <TextField
          {...register('univSemester', { required: '학기를 입력해주세요' })}
          margin="normal"
          fullWidth
          label="학기"
          type="number"
          error={!!errors.univSemester}
          helperText={errors.univSemester?.message}
        />
        
        <TextField
          {...register('majorCategory', { required: '전공 분야를 입력해주세요' })}
          margin="normal"
          fullWidth
          label="전공 분야"
          error={!!errors.majorCategory}
          helperText={errors.majorCategory?.message}
        />
        
        <TextField
          {...register('majorName', { required: '전공명을 입력해주세요' })}
          margin="normal"
          fullWidth
          label="전공명"
          error={!!errors.majorName}
          helperText={errors.majorName?.message}
        />
        
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : '회원가입'}
        </Button>
      </Box>
    </Paper>
  );
};

export default RegisterForm;