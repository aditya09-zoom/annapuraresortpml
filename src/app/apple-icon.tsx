import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F4C5C",
          borderRadius: "36px",
        }}
      >
        <svg
          width="136"
          height="136"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="18"
            cy="18"
            r="16.25"
            stroke="#FAF5EC"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M11 23L18 10L25 23M13.8 18.5H22.2"
            stroke="#FAF5EC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 26.5C12 24.8 15 24.8 18 26.5C21 28.2 24 28.2 27 26.5"
            stroke="#E8871E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
