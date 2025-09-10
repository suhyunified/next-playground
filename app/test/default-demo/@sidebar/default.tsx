import { colorScheme } from "../../color-scheme";

export default function SidebarDefault() {
  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: colorScheme.notFound.light,
        border: `2px solid ${colorScheme.notFound.border}`,
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <h4 style={{ margin: "0 0 10px 0", color: colorScheme.notFound.text }}>
        🔄 Default.tsx
      </h4>
      <p
        style={{
          margin: "0",
          color: colorScheme.notFound.text,
          fontSize: "14px",
        }}
      >
        사이드바 슬롯의 기본 UI입니다.
        <br />
        <strong>@sidebar/default.tsx</strong> 파일이 표시되고 있습니다.
      </p>
      <div
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: colorScheme.common.white,
          borderRadius: "4px",
          border: `1px solid ${colorScheme.notFound.border}`,
        }}
      >
        <p
          style={{
            margin: "0",
            fontSize: "12px",
            color: colorScheme.common.gray[600],
          }}
        >
          💡 이 UI는 사이드바 페이지가 로드되지 않을 때 표시됩니다.
        </p>
      </div>
    </div>
  );
}
