import "./globals.css";
import clsx from "clsx";
import Particles from "./components/particles";
import  Footer  from "./section/footer";
import { Navbar } from "./section/navbar";

export const metadata = {
  metadataBase: new URL("https://aryanbharti.com"),
  title: {
    default: "Aastha Joshi",
    template: "%s | Aastha Joshi",
  },
  description: "Engineer, developer and writer.",
  authors: [{ name: "Aastha Joshi" }],
  creator: "Aastha Joshi",
  publisher: "Aastha Joshi",
  category: "Technology",
  openGraph: {
    title: "Aastha Joshi",
    description: "Engineer, developer and writer.",
    url: "https://aasthajoshi.com",
    siteName: "Aastha Joshi",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://aasthajoshi.com/opengraph.png",
        width: 256,
        height: 256,
        alt: "Aastha Joshi's portfolio website",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Aastha Joshi",
    card: "summary_large_image",
    images: "https://aasthajoshi.com/opengraph.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={clsx(
        "text-black bg-white dark:text-white dark:bg-[#111010]"
      )}
    >
      <body className="antialiased max-w-2xl mb-10 flex flex-col md:flex-row mx-4 mt-8 lg:mx-auto">
  
       
        <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
          <Particles className="absolute inset-0 -z-10 animate-fade-in" quantity={300} />
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
