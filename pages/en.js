import Network from "@/templates/Network";

export default function English() {
  return <Network language="en" id={process.env.NEXT_PUBLIC_PAY_SITE === "1" ? "pay" : undefined}/>;
}
