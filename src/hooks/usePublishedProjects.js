import { getPublishedProjects } from "../services/publicProjectService";

const projects = getPublishedProjects();

function usePublishedProjects() {
  return {
    projects,
    loading: false,
    error: "",
  };
}

export default usePublishedProjects;
