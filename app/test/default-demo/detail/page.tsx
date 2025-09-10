import { colorScheme } from "../../color-scheme";

export default function DetailRoutePage() {
  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        color: colorScheme.common.gray[800],
      }}
    >
      <h1 style={{ color: colorScheme.common.gray[800], margin: "0 0 15px 0" }}>
        📋 상세 라우트 페이지
      </h1>
      <p style={{ color: colorScheme.common.gray[800], margin: "0 0 20px 0" }}>
        이 페이지는 /test/default-demo/detail 경로에 해당하는 페이지입니다.
      </p>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.loading.light,
          borderRadius: "8px",
          border: `2px solid ${colorScheme.loading.border}`,
        }}
      >
        <h3 style={{ color: colorScheme.loading.dark, margin: "0 0 10px 0" }}>
          🎯 Parallel Routes 동작
        </h3>
        <p style={{ color: colorScheme.loading.dark, margin: "0" }}>
          이 페이지에 접속하면 @sidebar 슬롯이 활성화되고, @content 슬롯은
          default.tsx가 표시됩니다.
        </p>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.notFound.light,
          borderRadius: "8px",
          border: `2px solid ${colorScheme.notFound.border}`,
        }}
      >
        <h3 style={{ color: colorScheme.notFound.text, margin: "0 0 10px 0" }}>
          💡 학습 포인트
        </h3>
        <ul
          style={{
            color: colorScheme.notFound.text,
            margin: "0",
            paddingLeft: "20px",
          }}
        >
          <li>@sidebar 슬롯: 실제 사이드바 페이지가 표시됨</li>
          <li>@content 슬롯: default.tsx가 fallback UI로 표시됨</li>
          <li>Parallel Routes: 두 슬롯이 동시에 렌더링됨</li>
        </ul>
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <a
          href="/test/default-demo"
          style={{
            padding: "12px 24px",
            backgroundColor: colorScheme.main.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "6px",
            display: "inline-block",
            fontWeight: "bold",
            transition: "all 0.2s ease",
          }}
        >
          메인 페이지로 돌아가기
        </a>

        <a
          href="/test/default-demo/content"
          style={{
            padding: "12px 24px",
            backgroundColor: colorScheme.loading.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "6px",
            display: "inline-block",
            fontWeight: "bold",
            transition: "all 0.2s ease",
          }}
        >
          콘텐츠 페이지로 이동
        </a>
      </div>
    </div>
  );
}
