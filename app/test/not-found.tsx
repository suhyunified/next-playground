import Link from "next/link";
import { colorScheme } from "./color-scheme";

export default function NotFound() {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        border: `2px solid ${colorScheme.notFound.border}`,
        margin: "20px",
        borderRadius: "10px",
        backgroundColor: colorScheme.notFound.light,
        color: colorScheme.notFound.text,
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: "6rem",
          margin: "0",
          color: colorScheme.notFound.primary,
        }}
      >
        404
      </h1>
      <h2 style={{ color: colorScheme.notFound.text, margin: "10px 0" }}>
        테스트 페이지를 찾을 수 없습니다
      </h2>
      <p
        style={{
          color: colorScheme.notFound.text,
          margin: "10px 0",
          fontSize: "18px",
        }}
      >
        요청하신 테스트 페이지가 존재하지 않습니다.
      </p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: colorScheme.main.light,
          borderRadius: "10px",
          border: `2px solid ${colorScheme.main.border}`,
          maxWidth: "600px",
        }}
      >
        <p
          style={{
            color: colorScheme.main.text,
            margin: "0",
            fontSize: "16px",
          }}
        >
          <strong>🎉 성공!</strong> 이것이 test 라우트 하위의 not-found.tsx
          파일입니다!
        </p>
        <p
          style={{
            color: colorScheme.main.text,
            margin: "10px 0 0 0",
            fontSize: "14px",
          }}
        >
          /test/ 하위의 정의되지 않은 모든 경로에서 이 커스텀 404 페이지가
          표시됩니다.
        </p>
        <p
          style={{
            color: colorScheme.main.text,
            margin: "5px 0 0 0",
            fontSize: "14px",
          }}
        >
          예: /test/anything, /test/random-page, /test/undefined-path 등
        </p>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Link
          href="/test"
          style={{
            padding: "15px 30px",
            backgroundColor: colorScheme.main.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "8px",
            marginRight: "15px",
            display: "inline-block",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          🧪 테스트 페이지로 돌아가기
        </Link>

        <Link
          href="/"
          style={{
            padding: "15px 30px",
            backgroundColor: colorScheme.loading.primary,
            color: colorScheme.common.white,
            textDecoration: "none",
            borderRadius: "8px",
            display: "inline-block",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          🏠 홈으로 돌아가기
        </Link>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          backgroundColor: colorScheme.common.gray[50],
          borderRadius: "8px",
          border: `1px solid ${colorScheme.common.gray[300]}`,
          maxWidth: "500px",
        }}
      >
        <h3
          style={{ color: colorScheme.common.gray[700], margin: "0 0 10px 0" }}
        >
          📚 테스트해볼 수 있는 /test/ 하위 경로들:
        </h3>
        <ul
          style={{
            color: colorScheme.common.gray[700],
            textAlign: "left",
            margin: "0",
          }}
        >
          <li>/test/anything</li>
          <li>/test/random-page</li>
          <li>/test/undefined-path</li>
          <li>/test/any/nested/path</li>
          <li>/test/123</li>
        </ul>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: colorScheme.notFound.light,
          borderRadius: "8px",
          border: `1px solid ${colorScheme.notFound.border}`,
          maxWidth: "500px",
        }}
      >
        <p
          style={{
            color: colorScheme.notFound.text,
            margin: "0",
            fontSize: "14px",
          }}
        >
          <strong>💡 참고:</strong> 이 페이지는 test/not-found.tsx
          컴포넌트입니다.
          <br />
          테스트 하위 경로 전용 404 컴포넌트로 관리됩니다.
        </p>
      </div>
    </div>
  );
}
