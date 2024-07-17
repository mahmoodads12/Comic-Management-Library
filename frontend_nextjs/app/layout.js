import dynamic from "next/dynamic";
import { Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/global.css";
import { DeleteModeProvider } from "@/components/common/DeleteModeContext";
import Head from "next/head";
import ClientSideComponent from "./comics/[comicId]/ClientSideComponent";
// Dynamischer Import für clientseitige Komponenten
const Header = dynamic(() => import("@/components/common/header"), {
  ssr: false,
});

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Digitales Comic-Paradies",
  description: "Ein freundliches digitales Bibliothek",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <body className={inter.className} style={{ backgroundColor: "#fffab6" }}>
        <DeleteModeProvider>
          <ClientSideComponent>{children}</ClientSideComponent>
        </DeleteModeProvider>
      </body>
    </html>
  );
}
