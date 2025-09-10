import { colorScheme } from "../../color-scheme";

export default function ContentDefault() {
  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: colorScheme.loading.light,
        border: `2px solid ${colorScheme.loading.border}`,
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <h4 style={{ margin: "0 0 10px 0", color: colorScheme.loading.dark }}>
        🔄 Default.tsx
      </h4>
      <p
        style={{
          margin: "0",
          color: colorScheme.loading.dark,
          fontSize: "14px",
        }}
      >
        콘텐츠 슬롯의 기본 UI입니다.
        <br />
        <strong>@content/default.tsx</strong> 파일이 표시되고 있습니다.
      </p>
      <div
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: colorScheme.common.white,
          borderRadius: "4px",
          border: `1px solid ${colorScheme.loading.border}`,
        }}
      >
        <p
          style={{
            margin: "0",
            fontSize: "12px",
            color: colorScheme.common.gray[600],
          }}
        >
          💡 이 UI는 콘텐츠 페이지가 로드되지 않을 때 표시됩니다.
        </p>
      </div>
    </div>
  );
}
