import type {AppProps} from "next/app";
import {ParallaxProvider} from "react-scroll-parallax";
import "../styles/app.sass";
import "../styles/network.css";

export default function App({Component, pageProps}: AppProps) {
  return <ParallaxProvider><Component {...pageProps}/></ParallaxProvider>;
}
