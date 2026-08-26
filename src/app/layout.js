import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export const metadata = {
  title: "OZÉL — Contemporary African Luxury",
  description: "Discover OZÉL, a contemporary luxury fashion house merging streetwear energy with traditional Yoruba craftsmanship (Asò-òkè, Adirẹ). Designed in Lagos, built for the world.",
  keywords: "African luxury fashion, Yoruba couture, Lagos streetwear, custom bespoke tailoring, Asò-òkè fashion, Adirẹ clothing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Preloader />
        <CartProvider>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flexGrow: 1 }}>{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
