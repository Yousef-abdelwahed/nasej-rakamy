import "./globals.css";

export const metadata = {
  title: "نسيج رقمي – Software House & Digital Marketing Agency",
  description: "Nasij Raqmi builds custom software and mobile apps and delivers digital marketing services.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&family=Cairo:wght@400;500;600;800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
