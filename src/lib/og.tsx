import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 } as const;
export const ogContentType = "image/png" as const;

type CreateOgImageOptions = {
  title: string;
  subtitle?: string;
};

export const createOgImage = async ({
  title,
  subtitle,
}: CreateOgImageOptions) => {
  const [geistBold, geistRegular] = await Promise.all([
    loadGeistFont(700),
    loadGeistFont(400),
  ]);

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        backgroundColor: "#09090b",
        color: "#fafafa",
        fontFamily: "Geist",
      }}>
      <div
        style={{
          position: "absolute",
          top: -280,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 560,
          background:
            "radial-gradient(circle, rgba(251,113,133,0.35) 0%, rgba(251,113,133,0) 70%)",
        }}
      />
      <div
        style={{
          display: "flex",
          fontSize: 32,
          fontWeight: 400,
          color: "#fb7185",
          marginBottom: 24,
        }}>
        Rachana Biswas
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: "-0.025em",
          textAlign: "center",
          padding: "0 80px",
        }}>
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            fontWeight: 400,
            color: "#a1a1aa",
            textAlign: "center",
            padding: "0 120px",
            lineHeight: 1.4,
          }}>
          {subtitle}
        </div>
      )}
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: geistBold, weight: 700, style: "normal" },
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
      ],
    },
  );
};

const loadGeistFont = async (weight: 400 | 700) => {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&display=swap`,
  ).then((response) => response.text());

  const fontUrl = css.match(
    /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/,
  )?.[1];
  if (!fontUrl) throw new Error("Could not resolve Geist font URL");

  const font = await fetch(fontUrl);
  return font.arrayBuffer();
};
