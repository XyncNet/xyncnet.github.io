import {CSSProperties} from "react";
import Image from "next/image";
import cn from "classnames";
import styles from "./Logo.module.sass";

type Product = {name: string; color: string};

export function Wordmark({product}: {product?: Product}) {
  if (!product) {
    return <Image src="/images/xync-net-white.svg" alt="Xync Network" width={178} height={45} priority/>;
  }
  return (
    <span className={styles.logo} role="img" aria-label={product.name}>
      <Image src="/images/xync-white.svg" width={146} height={37} alt="" priority/>
      <span className={styles.badge} style={{"--badge": product.color} as CSSProperties}>
        <span className="button"><span>{product.name.slice(4).toUpperCase()}</span></span>
      </span>
    </span>
  );
}

type LogoProps = {
  className?: string;
  onClick?: () => void;
  href?: string;
  product?: Product;
};

export default function Logo({className, onClick, href = "/", product}: LogoProps) {
  return (
    <a href={href} className={cn(styles.logo, className)} onClick={onClick}>
      <Wordmark product={product}/>
    </a>
  );
}
