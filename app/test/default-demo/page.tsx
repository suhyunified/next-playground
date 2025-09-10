import { colorScheme } from "../color-scheme";

export default function DefaultDemoPage() {
  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1200px",
        margin: "0 auto",
        color: colorScheme.common.gray[800],
      }}
    >
      <h1 style={{ color: colorScheme.common.gray[800], margin: "0 0 15px 0" }}>
        📁 Default.tsx 학습 페이지
      </h1>
      <p style={{ color: colorScheme.common.gray[800], margin: "0 0 20px 0" }}>
        이 페이지에서는 Next.js의 default.tsx 파일의 동작을 학습할 수 있습니다.
      </p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#e3f2fd",
          borderRadius: "10px",
          border: "2px solid #2196f3",
          color: "#0d47a1",
        }}
      >
        <h2 style={{ color: "#0d47a1", margin: "0 0 15px 0" }}>
          📚 Default.tsx란?
        </h2>
        <p style={{ color: "#0d47a1", margin: "0 0 15px 0" }}>
          default.tsx는 Parallel Routes에서 사용되는 특별한 파일입니다:
        </p>
        <ul style={{ color: "#0d47a1", margin: "0", paddingLeft: "20px" }}>
          <li style={{ marginBottom: "8px" }}>
            <strong>Fallback UI</strong> - Parallel Route가 로드되지 않을 때
            표시되는 기본 UI
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>Parallel Routes</strong> - 동시에 렌더링되는 여러 라우트
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>@folder</strong> - Parallel Route를 나타내는 특별한 폴더명
          </li>
        </ul>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#f3e5f5",
          borderRadius: "10px",
          border: "2px solid #9c27b0",
          color: "#4a148c",
        }}
      >
        <h2 style={{ color: "#4a148c", margin: "0 0 15px 0" }}>
          🎯 테스트할 수 있는 시나리오
        </h2>
        <p style={{ color: "#4a148c", margin: "0 0 15px 0" }}>
          아래 링크들을 클릭하여 default.tsx의 동작을 확인해보세요:
        </p>

        <div style={{ marginTop: "15px" }}>
          <a
            href="/test/default-demo"
            style={{
              padding: "10px 20px",
              backgroundColor: colorScheme.default.primary,
              color: colorScheme.common.white,
              textDecoration: "none",
              borderRadius: "5px",
              display: "inline-block",
              marginRight: "10px",
              marginBottom: "10px",
              fontWeight: "bold",
            }}
          >
            메인 페이지
          </a>

          <a
            href="/test/default-demo/detail"
            style={{
              padding: "10px 20px",
              backgroundColor: colorScheme.default.secondary,
              color: colorScheme.common.white,
              textDecoration: "none",
              borderRadius: "5px",
              display: "inline-block",
              marginRight: "10px",
              marginBottom: "10px",
              fontWeight: "bold",
            }}
          >
            상세 페이지
            <br />
          </a>

          <a
            href="/test/default-demo/content"
            style={{
              padding: "10px 20px",
              backgroundColor: colorScheme.main.primary,
              color: colorScheme.common.white,
              textDecoration: "none",
              borderRadius: "5px",
              display: "inline-block",
              marginRight: "10px",
              marginBottom: "10px",
              fontWeight: "bold",
            }}
          >
            콘텐츠 페이지
          </a>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#e8f5e8",
          borderRadius: "10px",
          border: "2px solid #4caf50",
          color: "#1b5e20",
        }}
      >
        <h2 style={{ color: "#1b5e20", margin: "0 0 15px 0" }}>💡 사용법</h2>
        <ol style={{ color: "#1b5e20", margin: "0", paddingLeft: "20px" }}>
          <li style={{ marginBottom: "8px" }}>
            <strong>기본 페이지:</strong> Parallel Route가 없을 때 default.tsx가
            표시됩니다
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>사이드바 페이지:</strong> @sidebar 슬롯이 활성화되고
            @content는 default.tsx가 표시됩니다
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>콘텐츠 페이지:</strong> @content 슬롯이 활성화되고
            @sidebar는 default.tsx가 표시됩니다
          </li>
        </ol>
      </div>

      <div style={{ marginTop: "20px" }}>
        <a
          href="/test"
          style={{
            padding: "10px 20px",
            backgroundColor: colorScheme.main.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "5px",
            display: "inline-block",
            fontWeight: "bold",
          }}
        >
          테스트 페이지로 돌아가기
        </a>
      </div>
    </div>
  );
}
