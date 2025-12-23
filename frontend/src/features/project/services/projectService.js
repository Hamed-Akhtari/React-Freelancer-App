import http from "../../../shared/services/httpService";

export function getProjectApi(id) {
  return http.get(`/project/${id}`).then(({ data }) => data.data);
}
