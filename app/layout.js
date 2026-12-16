export const metadata = {
  title: "Mathematics S Paul",
  description: "Mathematics S Paul — minimal Next.js app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
