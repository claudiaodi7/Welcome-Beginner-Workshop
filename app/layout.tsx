import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kim Minseo | Developer Portfolio",
  description:
    "A one-page developer portfolio built with Next.js, focused on frontend craft and product-minded engineering.",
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
