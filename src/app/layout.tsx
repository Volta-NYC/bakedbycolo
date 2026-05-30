import "./globals.css"

export const metadata = {
  metadataBase: new URL("https://bakedbycolo.com"),
  title: "Baked by Colo · Custom Cakes in Queens, NY",
  description:
    "Order custom cakes, cupcakes & chocolate strawberries online. Handmade in Sunnyside, Queens NYC. Pickup & delivery available.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Baked by Colo · Custom Cakes in Queens, NY",
    description:
      "Order custom cakes, cupcakes & chocolate strawberries online. Handmade in Sunnyside, Queens NYC. Pickup & delivery available.",
    url: "https://bakedbycolo.com",
    images: ["/logo.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
