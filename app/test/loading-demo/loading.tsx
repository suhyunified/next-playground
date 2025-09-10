import { colorScheme } from "../color-scheme";

export default function Loading() {
  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        border: `2px solid ${colorScheme.loading.border}`,
        margin: "20px",
        borderRadius: "10px",
        backgroundColor: colorScheme.loading.light,
        color: colorScheme.loading.dark,
      }}
    >
      <div
        style={{
          display: "inline-block",
          width: "50px",
          height: "50px",
          border: `5px solid ${colorScheme.common.gray[200]}`,
          borderTop: `5px solid ${colorScheme.loading.primary}`,
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          marginBottom: "20px",
        }}
      ></div>

      <h2 style={{ color: colorScheme.loading.dark, margin: "0 0 10px 0" }}>
        🔄 로딩 중...
      </h2>
      <p style={{ color: colorScheme.loading.dark, margin: "5px 0" }}>
        서버에서 데이터를 불러오고 있습니다.
      </p>
      <p style={{ color: colorScheme.loading.dark, margin: "5px 0" }}>
        <strong>이것이 Next.js의 loading.tsx입니다!</strong>
      </p>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }
          `,
        }}
      />
    </div>
  );
}
