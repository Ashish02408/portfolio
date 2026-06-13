import type { Metadata } from "next";
import "./globals.css";

import StructuredData from "@/components/seo/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://ashishranjan.dev"),

  title:
    "Ashish Ranjan | Software Engineer II | Distributed Systems Engineer",

  description:
    "Software Engineer II at UKG specializing in distributed systems, Kafka, cloud infrastructure, platform engineering, and scalable SaaS architecture.",

  keywords: [
    "Ashish Ranjan",
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Kafka",
    "Spring Boot",
    "Kubernetes",
    "AWS",
    "GCP",
    "Platform Engineering",
  ],

  openGraph: {
    title: "Ashish Ranjan",
    description:
      "Building scalable distributed systems for enterprise SaaS platforms.",
    type: "website",
    siteName: "Ashish Ranjan Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashish Ranjan",
    description:
      "Distributed Systems Engineer | Platform Engineering | Cloud Infrastructure",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
