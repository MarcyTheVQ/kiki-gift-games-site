export const metadata = {
  title: "Kiki's Gift Games",
  description: "Repo for kiki's 2026 gift games",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
