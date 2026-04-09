import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card07: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const TITLE_IN = 15;
  const BODY_IN = 24;
  const TAG_IN = 36;
  const FADE_OUT = 15;

  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TAG_IN, TAG_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "#F5F2EC",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 88px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          width: 48,
          height: 1,
          background: "#A89880",
          marginBottom: 48,
          opacity: bodyOpacity,
        }}
      />
      <h2
        style={{
          fontFamily: "'Noto Sans KR', sans-serif",
          fontSize: 54,
          fontWeight: 400,
          color: "#1A1A1A",
          textAlign: "center",
          lineHeight: 1.3,
          letterSpacing: 1,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        당신의 시간을
        <br />
        되찾아라
      </h2>
      <p
        style={{
          fontFamily: "'Noto Sans KR', sans-serif",
          fontSize: 34,
          fontWeight: 300,
          color: "#6B6B6B",
          textAlign: "center",
          lineHeight: 1.7,
          marginTop: 40,
          opacity: bodyOpacity,
        }}
      >
        반복되는 업무에서 해방되어
        <br />
        진짜 중요한 일에 집중하세요.
        <br />
        AI 자동화 주치의가 함께합니다.
      </p>
      <div
        style={{
          marginTop: 56,
          width: 48,
          height: 1,
          background: "#A89880",
          opacity: tagOpacity,
        }}
      />
      <p
        style={{
          fontFamily: "'Noto Sans KR', sans-serif",
          fontSize: 30,
          fontWeight: 300,
          color: "#A89880",
          textAlign: "center",
          letterSpacing: 3,
          marginTop: 28,
          opacity: tagOpacity,
        }}
      >
        @ai.sam_hottman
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
        7 / 7
      </div>
    </AbsoluteFill>
  );
};
