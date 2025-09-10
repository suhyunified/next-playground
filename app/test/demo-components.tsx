"use client";

import { notFound } from "next/navigation";
import { useState } from "react";
import { colorScheme } from "./color-scheme";

// 에러를 발생시키는 컴포넌트
export function ErrorDemo() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error("의도적으로 발생시킨 에러입니다!");
  }

  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${colorScheme.error.border}`,
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: colorScheme.error.light,
      }}
    >
      <h3 style={{ color: colorScheme.error.dark, margin: "0 0 10px 0" }}>
        🚨 에러 데모
      </h3>
      <p style={{ color: colorScheme.error.text, margin: "0 0 15px 0" }}>
        아래 버튼을 클릭하면 에러가 발생하고 error.tsx가 표시됩니다.
      </p>
      <button
        onClick={() => setShouldError(true)}
        style={{
          padding: "10px 20px",
          backgroundColor: colorScheme.error.primary,
          color: colorScheme.common.white,
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        error.tsx 발생시키기
      </button>
    </div>
  );
}

// Next.js loading.tsx를 실제로 테스트하는 컴포넌트
export function LoadingDemo() {
  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${colorScheme.loading.border}`,
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: colorScheme.loading.light,
      }}
    >
      <h3 style={{ color: colorScheme.loading.dark, margin: "0 0 10px 0" }}>
        ⏳ Loading.tsx 데모
      </h3>
      <p style={{ color: colorScheme.loading.text, margin: "0 0 10px 0" }}>
        Next.js의 실제 loading.tsx를 테스트하려면 아래 링크를 클릭하세요.
      </p>
      <p style={{ color: colorScheme.loading.text, margin: "0 0 15px 0" }}>
        <strong>참고:</strong> 클라이언트 상태가 아닌 서버 컴포넌트의 비동기
        작업에서만 loading.tsx가 작동합니다.
      </p>

      <a
        href="/test/loading-demo"
        style={{
          padding: "10px 20px",
          backgroundColor: colorScheme.loading.primary,
          color: colorScheme.common.white,
          textDecoration: "none",
          borderRadius: "5px",
          display: "inline-block",
          marginTop: "10px",
          fontWeight: "bold",
        }}
      >
        loading.tsx 테스트하기
      </a>
    </div>
  );
}

// 404 페이지 데모를 위한 컴포넌트
export function NotFoundDemo() {
  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${colorScheme.notFound.border}`,
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: colorScheme.notFound.light,
      }}
    >
      <h3 style={{ color: colorScheme.notFound.dark, margin: "0 0 10px 0" }}>
        🔍 404 데모
      </h3>
      <p style={{ color: colorScheme.notFound.text, margin: "0 0 10px 0" }}>
        Next.js의 전역 not-found.tsx를 테스트하려면 아래 링크들을 클릭해보세요:
      </p>
      <p style={{ color: colorScheme.notFound.text, margin: "0 0 15px 0" }}>
        <strong>참고:</strong> 이제 모든 정의되지 않은 경로에서 커스텀 404
        페이지가 표시됩니다.
      </p>

      <div
        style={{
          marginTop: "15px",
          display: "flex",
          gap: "10px",
        }}
      >
        <a
          href="/any/nested/path"
          style={{
            padding: "10px 20px",
            backgroundColor: colorScheme.default.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "5px",
            display: "inline-block",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          global-not-found.tsx 테스트하기
        </a>

        <a
          href="/test/not-found-demo"
          style={{
            padding: "10px 20px",
            backgroundColor: colorScheme.notFound.primary,
            color: colorScheme.common.black,
            textDecoration: "none",
            borderRadius: "5px",
            display: "inline-block",
            marginRight: "10px",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          notFound() 함수 테스트
        </a>
      </div>
    </div>
  );
}

// Default.tsx 데모를 위한 컴포넌트
export function DefaultDemo() {
  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${colorScheme.default.border}`,
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: colorScheme.default.light,
      }}
    >
      <h3 style={{ color: colorScheme.default.dark, margin: "0 0 10px 0" }}>
        📁 Default.tsx 데모
      </h3>
      <p style={{ color: colorScheme.default.text, margin: "0 0 10px 0" }}>
        Next.js의 default.tsx 파일을 테스트하려면 아래 링크를 클릭하세요:
      </p>
      <p style={{ color: colorScheme.default.text, margin: "0 0 15px 0" }}>
        <strong>참고:</strong> Parallel Routes에서 fallback UI로 사용되는
        default.tsx를 학습할 수 있습니다.
      </p>

      <a
        href="/test/default-demo"
        style={{
          padding: "10px 20px",
          backgroundColor: colorScheme.default.primary,
          color: colorScheme.common.white,
          textDecoration: "none",
          borderRadius: "5px",
          display: "inline-block",
          marginTop: "10px",
          fontWeight: "bold",
        }}
      >
        default.tsx 학습하기
      </a>
    </div>
  );
}
