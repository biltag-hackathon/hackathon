import "@fontsource-variable/manrope";
import "./style.css";
export const metadata = {
  title: "EşitAI · Matematik",
  description: "Kesirleri keşfet ve kendi hızında öğren.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
