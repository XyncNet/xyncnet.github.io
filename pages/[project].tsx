import type {GetStaticPaths, GetStaticProps} from "next";
import Network from "@/templates/Network";
import {Id, ids} from "@/templates/Network/projects";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: ids.map(project => ({params: {project}})),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{id: Id}> = ({params}) => ({
  props: {id: params!.project as Id},
});

export default Network;
