import {
  ErrorDemo,
  LoadingDemo,
  NotFoundDemo,
  DefaultDemo,
} from "./demo-components";
import { colorScheme } from "./color-scheme";

export default function TestPage() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🧪 Next.js Special Files 학습 페이지</h1>
      <p>
        이 페이지에서는 Next.js의 특별한 파일들의 동작을 학습할 수 있습니다.
      </p>

      <div style={{ marginTop: "30px" }}>
        <h2>📚 학습할 파일들</h2>
        <ul>
          <li>
            <strong>error.tsx</strong> - 에러 바운더리 (에러 발생 시 표시)
          </li>
          <li>
            <strong>loading-demo/loading.tsx</strong> - 로딩 상태 (서버 컴포넌트
            비동기 작업 중 표시)
          </li>
          <li>
            <strong>not-found.tsx</strong> - 404 페이지 (존재하지 않는 페이지
            접근 시 표시)
          </li>
          <li>
            <strong>default.tsx</strong> - Parallel Routes의 fallback UI (슬롯이
            로드되지 않을 때 표시)
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>🎯 데모 컴포넌트</h2>
        <p>아래 컴포넌트들을 통해 각 특별한 파일의 동작을 확인해보세요:</p>

        <ErrorDemo />
        <LoadingDemo />
        <NotFoundDemo />
        <DefaultDemo />
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: colorScheme.main.light,
          borderRadius: "10px",
          border: `2px solid ${colorScheme.main.border}`,
          color: colorScheme.main.text,
        }}
      >
        <h3 style={{ color: colorScheme.main.dark, margin: "0 0 15px 0" }}>
          💡 사용법
        </h3>
        <ol>
          <li>
            <strong>에러 데모:</strong> "에러 발생시키기" 버튼을 클릭하면
            error.tsx가 표시됩니다.
          </li>
          <li>
            <strong>로딩 데모:</strong> "로딩 테스트하기" 링크를 클릭하면 서버
            컴포넌트의 비동기 작업으로 인해 loading-demo/loading.tsx가
            표시됩니다.
          </li>
          <li>
            <strong>404 데모:</strong> 다양한 링크를 클릭하면 전역
            not-found.tsx가 표시됩니다. 모든 정의되지 않은 경로를 처리합니다.
          </li>
          <li>
            <strong>Default 데모:</strong> "Default.tsx 학습하기" 링크를
            클릭하면 Parallel Routes에서 default.tsx의 동작을 확인할 수
            있습니다.
          </li>
        </ol>
      </div>
    </div>
  );
}
