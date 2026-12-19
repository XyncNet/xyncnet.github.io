import Network from "@/templates/Network";

export default function Home() {
  return <Network id={process.env.NEXT_PUBLIC_PAY_SITE === "1" ? "pay" : undefined}/>;
}
