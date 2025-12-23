import http from "../../../shared/services/httpService";

export function getUsersApi() {
  return http.get("/admin/user/list").then(({ data }) => data.data);
}

export function changeUserStatusApi({ userId, data }) {
  return http.patch(`/admin/user/verify/${userId}`, data).then(({ data }) => {
    return data.data;
  });
}

export function deleteUserApi(userId) {
  return http.delete(`/admin/user/${userId}`).then(({ data }) => data.data);
}
