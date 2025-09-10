import { colorScheme } from "../../color-scheme";

export default function ContentPage() {
  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: colorScheme.main.light,
        border: `2px solid ${colorScheme.main.border}`,
        borderRadius: "8px",
      }}
    >
      <h4 style={{ margin: "0 0 10px 0", color: colorScheme.main.dark }}>
        📄 콘텐츠 페이지
      </h4>
      <p
        style={{
          margin: "0 0 10px 0",
          color: colorScheme.main.dark,
          fontSize: "14px",
        }}
      >
        이것은 실제 콘텐츠 페이지입니다.
        <br />
        <strong>@content/page.tsx</strong> 파일이 표시되고 있습니다.
      </p>

      <div
        style={{
          marginTop: "10px",
          padding: "10px",
          backgroundColor: colorScheme.common.white,
          borderRadius: "4px",
          border: `1px solid ${colorScheme.main.border}`,
        }}
      >
        <h5 style={{ margin: "0 0 5px 0", color: colorScheme.main.dark }}>
          주요 콘텐츠
        </h5>
        <p
          style={{
            margin: "0",
            color: colorScheme.main.dark,
            fontSize: "14px",
          }}
        >
          여기에 실제 페이지의 메인 콘텐츠가 표시됩니다. 사용자가 원하는 정보나
          기능을 제공하는 영역입니다.
        </p>
      </div>

      <div
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: colorScheme.loading.light,
          borderRadius: "4px",
        }}
      >
        <p
          style={{
            margin: "0",
            fontSize: "12px",
            color: colorScheme.loading.dark,
          }}
        >
          ✅ 이제 default.tsx가 아닌 실제 페이지가 표시됩니다!
        </p>
      </div>
    </div>
  );
}
