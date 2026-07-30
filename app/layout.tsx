import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intune & Entra ID PowerShell Toolkit",
  description:
    "Interactive catalog of PowerShell commands for Microsoft Intune, Entra ID, and Windows system administration — with guided parameters and one-click copy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
