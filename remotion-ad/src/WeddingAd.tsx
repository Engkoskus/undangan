import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLORS = {
  bgDark: "#26291f",
  ivory: "#fdfcf8",
  gold: "#b79a62",
  goldLight: "#e0cfaa",
  olive: "#69715a",
};

const features = [
  {
    icon: "💌",
    title: "Link Khusus Tiap Tamu",
    desc: "Generate otomatis via share.html & langsung kirim ke WhatsApp.",
  },
  {
    icon: "✨",
    title: "RSVP & Ucapan Real-Time",
    desc: "Tamu konfirmasi kehadiran & kirim doa langsung tersimpan di Supabase.",
  },
  {
    icon: "🎵",
    title: "Musik, Galeri & Amplop Digital",
    desc: "Lengkap dengan countdown, Google Maps, dan QRIS / Transfer.",
  },
];

export const WeddingAd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene opacities
  const scene1Opacity = interpolate(frame, [0, 15, 80, 95], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene2Opacity = interpolate(frame, [85, 105, 200, 215], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene3Opacity = interpolate(frame, [205, 225, 325, 340], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene4Opacity = interpolate(frame, [330, 350, 450], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const phoneSpring = spring({ frame: frame - 90, fps, config: { damping: 14 } });
  const ctaSpring = spring({ frame: frame - 340, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        fontFamily: "Georgia, serif",
        color: COLORS.ivory,
        overflow: "hidden",
      }}
    >
      {/* Background Music */}
      <Audio src={staticFile("music.wav")} volume={0.6} loop />

      {/* Ambient Gold Orbs */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(183,154,98,0.22) 0%, transparent 70%)",
          top: -150 + Math.sin(frame / 25) * 30,
          left: -150,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,207,170,0.16) 0%, transparent 70%)",
          bottom: -120 + Math.cos(frame / 28) * 30,
          right: -120,
        }}
      />

      {/* SCENE 1: Hook */}
      <AbsoluteFill
        style={{
          opacity: scene1Opacity,
          justifyContent: "center",
          alignItems: "center",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: `translateY(${interpolate(titleSpring, [0, 1], [60, 0])}px)`,
          }}
        >
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: 28,
              letterSpacing: 10,
              textTransform: "uppercase",
              color: COLORS.goldLight,
              marginBottom: 32,
            }}
          >
            Undangan Pernikahan Digital
          </p>
          <h1 style={{ fontSize: 92, lineHeight: 1.1, margin: 0 }}>
            Elegan, Modern,
            <br />
            <span style={{ color: COLORS.goldLight, fontStyle: "italic" }}>
              Siap Dibagikan
            </span>
          </h1>
          <div
            style={{
              width: 140,
              height: 2,
              backgroundColor: COLORS.gold,
              margin: "48px auto 0",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* SCENE 2: Phone Preview */}
      <AbsoluteFill
        style={{
          opacity: scene2Opacity,
          justifyContent: "center",
          alignItems: "center",
          padding: 60,
        }}
      >
        <div
          style={{
            width: 580,
            height: 1120,
            borderRadius: 64,
            border: `6px solid ${COLORS.gold}`,
            backgroundColor: COLORS.ivory,
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
            transform: `scale(${interpolate(phoneSpring, [0, 1], [0.85, 1])})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 48,
            color: COLORS.bgDark,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: COLORS.olive,
              marginBottom: 24,
            }}
          >
            The Wedding Of
          </p>
          <div
            style={{
              width: "100%",
              padding: "64px 32px",
              borderRadius: 36,
              backgroundColor: "rgba(38,41,31,0.88)",
              color: COLORS.ivory,
              border: `2px solid ${COLORS.goldLight}`,
            }}
          >
            <h2 style={{ fontSize: 64, margin: 0, lineHeight: 1.15 }}>Romeo</h2>
            <p
              style={{
                fontSize: 44,
                fontStyle: "italic",
                color: COLORS.goldLight,
                margin: "18px 0",
              }}
            >
              &amp;
            </p>
            <h2 style={{ fontSize: 64, margin: 0, lineHeight: 1.15 }}>Juliet</h2>
          </div>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: 24,
              color: COLORS.olive,
              marginTop: 40,
            }}
          >
            Sabtu, 20 Desember 2026
          </p>
        </div>
      </AbsoluteFill>

      {/* SCENE 3: Features */}
      <AbsoluteFill
        style={{
          opacity: scene3Opacity,
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: 28,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: COLORS.goldLight,
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          Fitur Unggulan
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {features.map((f, idx) => {
            const itemSpring = spring({
              frame: frame - (220 + idx * 18),
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={f.title}
                style={{
                  transform: `translateX(${interpolate(itemSpring, [0, 1], [-80, 0])}px)`,
                  opacity: itemSpring,
                  backgroundColor: "rgba(253,252,248,0.08)",
                  border: "1px solid rgba(224,207,170,0.3)",
                  borderRadius: 32,
                  padding: "40px 44px",
                  display: "flex",
                  alignItems: "center",
                  gap: 32,
                }}
              >
                <span style={{ fontSize: 64 }}>{f.icon}</span>
                <div>
                  <h3
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: 36,
                      margin: "0 0 10px 0",
                      color: COLORS.goldLight,
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: 26,
                      margin: 0,
                      lineHeight: 1.4,
                      color: "rgba(253,252,248,0.85)",
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* SCENE 4: CTA */}
      <AbsoluteFill
        style={{
          opacity: scene4Opacity,
          justifyContent: "center",
          alignItems: "center",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(ctaSpring, [0, 1], [0.9, 1])})`,
          }}
        >
          <h2 style={{ fontSize: 78, lineHeight: 1.15, margin: "0 0 36px 0" }}>
            Bagikan Momen
            <br />
            <span style={{ color: COLORS.goldLight }}>Bahagiamu Sekarang</span>
          </h2>
          <div
            style={{
              display: "inline-block",
              backgroundColor: COLORS.gold,
              color: COLORS.bgDark,
              fontFamily: "sans-serif",
              fontWeight: 700,
              fontSize: 34,
              padding: "28px 64px",
              borderRadius: 999,
              boxShadow: "0 20px 50px rgba(183,154,98,0.35)",
            }}
          >
            Buka Undangan &amp; Sharelink
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
