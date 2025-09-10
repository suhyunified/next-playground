import { colorScheme } from "../color-scheme";

// 비동기 서버 컴포넌트 - loading.tsx를 실제로 트리거합니다
async function SlowComponent() {
  // 3초간 지연을 시뮬레이션
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${colorScheme.loading.border}`,
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: colorScheme.loading.light,
        color: colorScheme.loading.dark,
      }}
    >
      <h3 style={{ color: colorScheme.loading.dark, margin: "0 0 10px 0" }}>
        ✅ 로딩 완료!
      </h3>
      <p style={{ color: colorScheme.loading.dark, margin: "5px 0" }}>
        서버에서 데이터를 성공적으로 불러왔습니다.
      </p>
      <p style={{ color: colorScheme.loading.dark, margin: "5px 0" }}>
        <strong>
          이 메시지가 보인다면 loading.tsx가 정상적으로 작동한 것입니다!
        </strong>
      </p>
    </div>
  );
}

export default function LoadingDemoPage() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🔄 Loading.tsx 데모</h1>
      <p>이 페이지는 3초간 로딩되며, 그 동안 loading.tsx가 표시됩니다.</p>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.main.light,
          border: `2px solid ${colorScheme.main.border}`,
          borderRadius: "5px",
          color: colorScheme.main.text,
        }}
      >
        <h3 style={{ color: colorScheme.main.dark, margin: "0 0 10px 0" }}>
          📝 설명
        </h3>
        <ul
          style={{
            color: colorScheme.main.text,
            margin: "0",
            paddingLeft: "20px",
          }}
        >
          <li style={{ marginBottom: "5px" }}>
            이 페이지는 비동기 서버 컴포넌트입니다
          </li>
          <li style={{ marginBottom: "5px" }}>
            3초간 지연 후 콘텐츠가 표시됩니다
          </li>
          <li style={{ marginBottom: "5px" }}>
            지연 중에는{" "}
            <code
              style={{
                backgroundColor: colorScheme.main.light,
                padding: "2px 4px",
                borderRadius: "3px",
                color: colorScheme.main.dark,
              }}
            >
              loading.tsx
            </code>
            가 표시됩니다
          </li>
          <li style={{ marginBottom: "5px" }}>
            Next.js App Router의 자동 로딩 UI 기능입니다
          </li>
        </ul>
      </div>

      <SlowComponent />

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
