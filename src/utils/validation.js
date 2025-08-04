export const validateEmail = (email) => {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim().length > 0;
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[0-9]{10,11}$/;
  return phoneRegex.test(phone.replace(/[-\s]/g, ''));
};

export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const getValidationRules = {
  email: {
    required: '이메일을 입력해주세요',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: '올바른 이메일 형식을 입력해주세요',
    },
  },
  password: {
    required: '비밀번호를 입력해주세요',
    minLength: {
      value: 6,
      message: '비밀번호는 최소 6자 이상이어야 합니다',
    },
  },
  required: {
    required: '필수 입력 항목입니다',
  },
  phone: {
    required: '전화번호를 입력해주세요',
    pattern: {
      value: /^[0-9-]+$/,
      message: '올바른 전화번호 형식을 입력해주세요',
    },
  },
  url: {
    pattern: {
      value: /^https?:\/\/.+/,
      message: '올바른 URL 형식을 입력해주세요 (http:// 또는 https://)',
    },
  },
};