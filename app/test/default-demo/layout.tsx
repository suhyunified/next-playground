import { colorScheme } from "../color-scheme";

export default function DefaultDemoLayout({
  children,
  sidebar,
  content,
}: {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  content: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "80vh",
        border: `2px solid ${colorScheme.common.gray[300]}`,
        borderRadius: "10px",
        margin: "20px",
        overflow: "hidden",
      }}
    >
      {/* 사이드바 영역 */}
      <div
        style={{
          width: "300px",
          backgroundColor: colorScheme.default.light,
          borderRight: `2px solid ${colorScheme.default.border}`,
          padding: "20px",
        }}
      >
        <h3 style={{ margin: "0 0 15px 0", color: colorScheme.default.dark }}>
          📁 Sidebar Slot
        </h3>
        {sidebar}
      </div>

      {/* 메인 콘텐츠 영역 */}
      <div
        style={{
          flex: 1,
          backgroundColor: colorScheme.main.light,
          padding: "20px",
        }}
      >
        <h3 style={{ margin: "0 0 15px 0", color: colorScheme.main.dark }}>
          📄 Content Slot
        </h3>
        {content}
      </div>

      {/* 페이지 콘텐츠 */}
      <div
        style={{
          width: "300px",
          backgroundColor: colorScheme.common.white,
          borderLeft: `2px solid ${colorScheme.common.gray[300]}`,
          padding: "20px",
        }}
      >
        <h3
          style={{ margin: "0 0 15px 0", color: colorScheme.common.gray[800] }}
        >
          📄 Page Content
        </h3>
        {children}
      </div>
    </div>
  );
}
