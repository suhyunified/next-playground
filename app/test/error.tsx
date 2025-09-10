"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 에러를 로깅하거나 모니터링 서비스에 전송
    console.error("Test 페이지에서 에러 발생:", error);
  }, [error]);

  return (
    <div style={{ padding: "20px", border: "2px solid red", margin: "20px" }}>
      <h2>🚨 에러가 발생했습니다!</h2>
      <p>
        <strong>에러 메시지:</strong> {error.message}
      </p>
      <p>
        <strong>에러 다이제스트:</strong> {error.digest || "N/A"}
      </p>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={reset}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          다시 시도
        </button>

        <button
          onClick={() => (window.location.href = "/")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#666",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          홈으로 돌아가기
        </button>
      </div>
    </div>
  );
}
