export default function SidebarPage() {
  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px",
      }}
    >
      <h4 style={{ margin: "0 0 10px 0", color: "#155724" }}>
        📋 사이드바 페이지
      </h4>
      <p style={{ margin: "0 0 10px 0", color: "#155724", fontSize: "14px" }}>
        이것은 실제 사이드바 페이지입니다.
        <br />
        <strong>@sidebar/page.tsx</strong> 파일이 표시되고 있습니다.
      </p>

      <div
        style={{
          marginTop: "10px",
          padding: "10px",
          backgroundColor: "#fff",
          borderRadius: "4px",
          border: "1px solid #28a745",
        }}
      >
        <h5 style={{ margin: "0 0 5px 0", color: "#155724" }}>사이드바 메뉴</h5>
        <ul style={{ margin: "0", paddingLeft: "20px", color: "#155724" }}>
          <li>홈</li>
          <li>프로필</li>
          <li>설정</li>
          <li>도움말</li>
        </ul>
      </div>

      <div
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: "#c3e6cb",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#155724" }}>
          ✅ 이제 default.tsx가 아닌 실제 페이지가 표시됩니다!
        </p>
      </div>
    </div>
  );
}
