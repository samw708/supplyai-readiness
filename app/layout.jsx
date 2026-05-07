import "./globals.css";

export const metadata = {
  title: "SupplyAI Readiness | SNS Solutions",
  description:
    "Assess your supply chain's AI readiness and generate a practical roadmap before investing in AI tools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
