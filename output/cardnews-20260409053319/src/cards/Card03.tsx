import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-03.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </div>
      <div
        style={{
          width: "100%",
          height: "45%",
          padding: "52px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#F5F2EC",
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 300,
            letterSpacing: 4,
            color: "#A89880",
            marginBottom: 18,
            opacity: bodyOpacity,
          }}
        >
          실전 컨설팅
        </div>
        <h2
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 52,
            fontWeight: 400,
            lineHeight: 1.2,
            color: "#1A1A1A",
            opacity: titleOpacity,
            letterSpacing: 1,
          }}
        >
          720번의 컨설팅
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 34,
            fontWeight: 300,
            color: "#6B6B6B",
            lineHeight: 1.65,
            opacity: bodyOpacity,
            marginTop: 18,
          }}
        >
          10개 이상의 엔터프라이즈
          <br />
          AI 프로젝트를 현장에서 이끈
          <br />
          실전 전문가
        </p>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 4,
            color: "rgba(0,0,0,0.25)",
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          3 / 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
