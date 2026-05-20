import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindGrid | The Future of Mental Health Intelligence Systems",
  description:
    "MindGrid is an AI-powered emotional intelligence infrastructure for preventive mental wellness.",
  keywords: ["AI", "Psychology", "Mental Health", "Emotional Intelligence", "MindGrid"],
  openGraph: {
    title: "MindGrid",
    description: "Not an App. An Emotional Infrastructure.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
