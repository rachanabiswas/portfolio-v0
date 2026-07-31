import { siteConfig } from "@/lib/site";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name} - ${siteConfig.description}`;

const OpenGraphImage = async () => {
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
        backgroundColor: "#09090b",
        color: "#fafafa",
        fontFamily: "Geist",
      }}>
      <div
        style={{
          display: "flex",
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: "-0.025em",
        }}>
        {siteConfig.name}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 24,
          fontSize: 32,
          fontWeight: 400,
          color: "#a1a1aa",
          textAlign: "center",
          padding: "0 120px",
          lineHeight: 1.4,
        }}>
        {siteConfig.description}
      </div>
    </div>,
    {
      ...size,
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

export default OpenGraphImage;
