import type {AppProps} from "next/app";
import "../styles/network.css";

export default function App({Component, pageProps}: AppProps) {
  return <Component {...pageProps}/>;
}
