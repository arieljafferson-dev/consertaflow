import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ConsertaFlow | Gestão para assistência técnica",
  description: "Gerencie clientes, aparelhos e ordens de serviço em uma única plataforma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full scroll-smooth antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
