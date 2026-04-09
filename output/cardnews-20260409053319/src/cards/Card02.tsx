import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-02.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.7) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 300,
            letterSpacing: 4,
            color: "rgba(255,255,255,0.5)",
            marginBottom: 20,
            opacity: bodyOpacity,
          }}
        >
          대한민국 자동화 크리에이터
        </div>
        <h2
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 60,
            fontWeight: 400,
            lineHeight: 1.2,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing: 1,
          }}
        >
          그는 누구인가
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 34,
            fontWeight: 300,
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.65,
            opacity: bodyOpacity,
            marginTop: 24,
          }}
        >
          샘 알트만이 아닙니다.
          <br />
          한국의 AI 자동화 전문가,
          <br />
          샘호트만입니다.
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.35)",
          fontFamily: "'Noto Sans KR', sans-serif",
        }}
      >
        2 / 7
      </div>
    </AbsoluteFill>
  );
};
