import Script from "next/script";
import Loader from "./Loader";
import Navigation from "./Navigation";
import Menu from "./Menu";
import Home from "./Home";
import Marketing from "./Marketing";
import Brand from "./Brand";
import Footer from "./Footer";

export default function Page() {
  return (
    <>
      <Loader />
      <Navigation />
      <Menu />
      <Home />
      <Marketing />
      <Brand />
      <Footer />
      <Script src="/landing-interactions.js" strategy="afterInteractive" />
    </>
  );
}
