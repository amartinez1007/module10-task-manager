import "./globals.css";

export const metadata = {
  title: "Module 10 Task Manager",
  description: "A Next.js task manager project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}