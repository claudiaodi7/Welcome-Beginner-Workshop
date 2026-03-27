import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claudia | Developer Portfolio",
  description:
    "A one-page developer portfolio for Claudia with an interactive animated name.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
