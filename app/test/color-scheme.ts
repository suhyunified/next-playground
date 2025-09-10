// 테스트별 컬러 셋 관리
export const colorScheme = {
  // 에러 테스트 컬러 (빨간색 계열)
  error: {
    primary: "#ff6b6b", // 메인 빨간색
    secondary: "#ff5252", // 보조 빨간색
    light: "#ffebee", // 연한 빨간색 배경
    dark: "#d32f2f", // 어두운 빨간색
    text: "#b71c1c", // 텍스트용 빨간색
    border: "#ff6b6b", // 테두리용 빨간색
  },

  // 로딩 테스트 컬러 (초록색 계열)
  loading: {
    primary: "#28a745", // 메인 초록색
    secondary: "#20c997", // 보조 초록색
    light: "#e8f5e8", // 연한 초록색 배경
    dark: "#1b5e20", // 어두운 초록색
    text: "#0d47a1", // 텍스트용 파란색 (가독성)
    border: "#28a745", // 테두리용 초록색
  },

  // 404 테스트 컬러 (노란색 계열)
  notFound: {
    primary: "#ffc107", // 메인 노란색
    secondary: "#ff9800", // 보조 주황색
    light: "#fff8e1", // 연한 노란색 배경
    dark: "#f57c00", // 어두운 주황색
    text: "#e65100", // 텍스트용 주황색
    border: "#ffc107", // 테두리용 노란색
  },

  // Default 테스트 컬러 (보라색 계열)
  default: {
    primary: "#9c27b0", // 메인 보라색
    secondary: "#673ab7", // 보조 보라색
    light: "#f3e5f5", // 연한 보라색 배경
    dark: "#4a148c", // 어두운 보라색
    text: "#4a148c", // 텍스트용 보라색
    border: "#9c27b0", // 테두리용 보라색
  },

  // 메인 테스트 페이지 컬러 (파란색 계열)
  main: {
    primary: "#2196f3", // 메인 파란색
    secondary: "#1976d2", // 보조 파란색
    light: "#e3f2fd", // 연한 파란색 배경
    dark: "#0d47a1", // 어두운 파란색
    text: "#0d47a1", // 텍스트용 파란색
    border: "#2196f3", // 테두리용 파란색
  },

  // 공통 컬러
  common: {
    white: "#ffffff",
    black: "#000000",
    gray: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#eeeeee",
      300: "#e0e0e0",
      400: "#bdbdbd",
      500: "#9e9e9e",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#212121",
    },
  },
} as const;

// 컬러 타입 정의
export type ColorScheme = typeof colorScheme;
export type TestType = keyof Omit<ColorScheme, "common">;
