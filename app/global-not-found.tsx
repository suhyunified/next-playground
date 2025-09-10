import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            border: "2px solid #ff6b6b",
            margin: "20px",
            borderRadius: "10px",
            backgroundColor: "#fff5f5",
            color: "#721c24",
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: "6rem", margin: "0", color: "#ff6b6b" }}>
            404
          </h1>
          <h2 style={{ color: "#721c24", margin: "10px 0" }}>
            페이지를 찾을 수 없습니다
          </h2>
          <p style={{ color: "#721c24", margin: "10px 0", fontSize: "18px" }}>
            요청하신 페이지가 존재하지 않습니다.
          </p>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              backgroundColor: "#e3f2fd",
              borderRadius: "10px",
              border: "2px solid #2196f3",
              maxWidth: "600px",
            }}
          >
            <p style={{ color: "#0d47a1", margin: "0", fontSize: "16px" }}>
              <strong>🎉 성공!</strong> 이것이 Next.js의 global-not-found.tsx
              파일입니다!
            </p>
            <p
              style={{
                color: "#0d47a1",
                margin: "10px 0 0 0",
                fontSize: "14px",
              }}
            >
              정의되지 않은 모든 경로에서 이 커스텀 404 페이지가 표시됩니다.
            </p>
            <p
              style={{
                color: "#0d47a1",
                margin: "5px 0 0 0",
                fontSize: "14px",
              }}
            >
              예: /anything, /not-exist-route, /test/random-page 등
            </p>
          </div>

          <div style={{ marginTop: "40px" }}>
            <Link
              href="/"
              style={{
                padding: "15px 30px",
                backgroundColor: "#0070f3",
                color: "white",
                textDecoration: "none",
                borderRadius: "8px",
                marginRight: "15px",
                display: "inline-block",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              🏠 홈으로 돌아가기
            </Link>

            <Link
              href="/test"
              style={{
                padding: "15px 30px",
                backgroundColor: "#28a745",
                color: "white",
                textDecoration: "none",
                borderRadius: "8px",
                display: "inline-block",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              🧪 테스트 페이지로 이동
            </Link>
          </div>

          <div
            style={{
              marginTop: "30px",
              padding: "15px",
              backgroundColor: "#f8f9fa",
              borderRadius: "8px",
              border: "1px solid #dee2e6",
              maxWidth: "500px",
            }}
          >
            <h3 style={{ color: "#495057", margin: "0 0 10px 0" }}>
              📚 테스트해볼 수 있는 경로들:
            </h3>
            <ul style={{ color: "#495057", textAlign: "left", margin: "0" }}>
              <li>/anything</li>
              <li>/not-exist-route</li>
              <li>/random-page</li>
              <li>/test/undefined-path</li>
              <li>/any/nested/path</li>
            </ul>
          </div>

          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              backgroundColor: "#e8f5e8",
              borderRadius: "8px",
              border: "1px solid #4caf50",
              maxWidth: "500px",
            }}
          >
            <p style={{ color: "#2e7d32", margin: "0", fontSize: "14px" }}>
              <strong>💡 참고:</strong> 이 페이지는 global-not-found.tsx
              컴포넌트를 사용합니다.
              <br />
              재사용 가능한 글로벌 404 컴포넌트로 관리됩니다.
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
