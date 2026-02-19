import api from "./api";
import { useRoleStore } from "@/store/dataStore";
import { useAlertStore } from "@/store/modalWindowStore";

class RoleService {
  // the same - if there are no fields and constructor in class - the better decision is using simple object

  async getRoles() {
    try {
      const response = await api.get("/roles");
      if (!response.data) {
        console.log({ message: "Error in route get/roles" });
        //is not it needed to add alert ?
        return false;
      }
      useRoleStore.getState().setRoles(response.data);
      // useAlertStore.getState().addAlert(`Get roles`, `Count: ${response.data.length}`, "success")
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      useAlertStore
        .getState()
        .addAlert("Roles not received", errorMessage, "error");
      return false;
    }
  }
}

export default new RoleService();
