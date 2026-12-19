import "./fonts.css";
import "./style.css";
import "./studio.css";
export const metadata = {
  title: "EşitAI · Öğrenme alanı",
  description: "Derslerini takip et, deney yap ve kendi hızında öğren.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
