import Network from "@/templates/Network";
import {Id} from "@/templates/Network/projects";

export {getStaticPaths, getStaticProps} from "../[project]";

export default function EnglishProject({id}: {id: Id}) {
  return <Network id={id} language="en"/>;
}
