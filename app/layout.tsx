import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crystal Gem Archives",
  description: "Your complete guide to the world of Steven Universe",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ overflowX: "visible", background: "#0f081e" }}>
      <body style={{
        margin: 0,
        padding: 0,
        overflowX: "visible",
        background: "#0f081e",
        color: "#ffffff",
        WebkitFontSmoothing: "antialiased",
      }}>
        {children}
      </body>
    </html>
  );
}