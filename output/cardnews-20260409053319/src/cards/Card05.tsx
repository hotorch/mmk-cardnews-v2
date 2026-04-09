import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card05: React.FC<CardProps> = ({ durationInFrames }) => {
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
          src={staticFile("card-05.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 100%)",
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
          background: "#1A1A1A",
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
          패스트캠퍼스 강의
        </div>
        <h2
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 52,
            fontWeight: 400,
            lineHeight: 1.2,
            color: "#FFFFFF",
            opacity: titleOpacity,
            letterSpacing: 1,
          }}
        >
          유튜브도
          <br />
          자동화된다
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 34,
            fontWeight: 300,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.65,
            opacity: bodyOpacity,
            marginTop: 18,
          }}
        >
          Make 자동화 집중반으로
          <br />
          콘텐츠 제작 전 과정을
          <br />
          시스템화하다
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
            color: "rgba(255,255,255,0.3)",
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          5 / 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
