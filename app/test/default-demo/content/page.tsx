import { colorScheme } from "../../color-scheme";

export default function ContentRoutePage() {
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
        📄 콘텐츠 라우트 페이지
      </h1>
      <p style={{ color: colorScheme.common.gray[800], margin: "0 0 20px 0" }}>
        이 페이지는 /test/default-demo/content 경로에 해당하는 페이지입니다.
        <br />
        <strong>
          이제 @content 슬롯이 활성화되어 실제 콘텐츠 페이지가 표시됩니다!
        </strong>
      </p>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.main.light,
          borderRadius: "8px",
          border: `2px solid ${colorScheme.main.border}`,
        }}
      >
        <h3 style={{ color: colorScheme.main.dark, margin: "0 0 10px 0" }}>
          🎯 Parallel Routes 동작
        </h3>
        <p style={{ color: colorScheme.main.text, margin: "0" }}>
          이 페이지에 접속하면 @content 슬롯이 활성화되어 실제 콘텐츠 페이지가
          표시되고, @sidebar 슬롯은 default.tsx가 표시됩니다.
        </p>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.default.light,
          borderRadius: "8px",
          border: `2px solid ${colorScheme.default.border}`,
        }}
      >
        <h3 style={{ color: colorScheme.default.dark, margin: "0 0 10px 0" }}>
          💡 학습 포인트
        </h3>
        <ul
          style={{
            color: colorScheme.default.text,
            margin: "0",
            paddingLeft: "20px",
          }}
        >
          <li>@content 슬롯: 실제 콘텐츠 페이지가 표시됨 (이제 활성화됨!)</li>
          <li>@sidebar 슬롯: default.tsx가 fallback UI로 표시됨</li>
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
          href="/test/default-demo/detail"
          style={{
            padding: "12px 24px",
            backgroundColor: colorScheme.default.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "6px",
            display: "inline-block",
            fontWeight: "bold",
            transition: "all 0.2s ease",
          }}
        >
          상세 페이지로 이동
        </a>
      </div>
    </div>
  );
}
