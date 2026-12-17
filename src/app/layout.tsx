
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Shrey Vashi | Aspiring AI/ML Engineer",
    template: "%s | Shrey Vashi",
  },

  description:
    "Explore the portfolio of Shrey Vashi, a Computer Science Engineering student specializing in AI/ML. Discover Python projects, AI experiments and software development.",

  keywords: [
    "Shrey Vashi",
    "AI/ML Engineer",
    "Python Developer",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Science Student",
    "Portfolio",
  ],

  authors: [{ name: "Shrey Vashi" }],

  openGraph: {
    title: "Shrey Vashi | Aspiring AI/ML Engineer",
    description:
      "Explore my projects, technical skills and journey in Artificial Intelligence, Machine Learning and Software Development.",
    type: "website",
    images: ["/profile.jpg"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Shrey Vashi | Aspiring AI/ML Engineer",
    description:
      "Explore my AI/ML projects and software development journey.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
