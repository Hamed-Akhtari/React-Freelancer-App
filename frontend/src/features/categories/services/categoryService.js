import http from "../../../shared/services/httpService";

export function createCategoryApi(data) {
  return http.post(`/category/add`, data).then(({ data }) => data.data);
}

export function editCategoryApi({ id, newCategory }) {
  return http
    .patch(`/category/update/${id}`, newCategory)
    .then(({ data }) => data.data);
}

export function removeCategoryApi(id) {
  return http.delete(`/category/${id}`).then(({ data }) => data.data);
}
