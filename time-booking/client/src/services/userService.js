import api from "./api";

import { useUserStore } from "@/store/dataStore";
import { useAlertStore } from "@/store/modalWindowStore";

class UserService {
  // the same - if there are no fields and constructor in class - the better decision is using simple object

  async getUsers() {
    try {
      const response = await api.get("/users");
      if (!response.data) {
        console.log({ message: "Error in route get/users" });
        //is not it needed to add alert ?
        return false;
      }
      useUserStore.getState().setUsers(response.data);
      // useAlertStore.getState().addAlert(`Get users`, `Count: ${response.data.length}`, "success")
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      useAlertStore
        .getState()
        .addAlert("Users not received", errorMessage, "error");
      return false;
    }
  }

  async createNewUser(newRecord, setError) {
    try {
      const response = await api.post("/user", newRecord);
      if (!response.data) {
        console.log({ message: "Error in route post/user" });
        //is not it needed to add alert ?
        return false;
      }
      useUserStore.getState().addUser(response.data);
      useAlertStore
        .getState()
        .addAlert(
          `User added`,
          `Username: ${response.data.username}`,
          "success",
        );
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      setError("User not added");
      useAlertStore
        .getState()
        .addAlert("User not added", errorMessage, "error");
      return false;
    }
  }

  async editUser(updatedRecord, setError) {
    try {
      const response = await api.put(
        `/user/${updatedRecord.id}`,
        updatedRecord,
      );
      if (!response.data) {
        console.log({ message: "Error in route put/user" });
        return false;
      }
      useUserStore.getState().updateUser(response.data);
      useAlertStore
        .getState()
        .addAlert(
          `User updated`,
          `Username: ${response.data.username}`,
          "success",
        );
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      setError("User not updated");
      useAlertStore
        .getState()
        .addAlert("User not updated", errorMessage, "error");
      return false;
    }
  }

  async editProfile(updatedRecord, setError) {
    try {
      const response = await api.put(`/user/profile`, updatedRecord);
      if (!response.data) {
        console.log({ message: "Error in route put/user" });
        return false;
      }
      useUserStore.getState().updateUser(response.data);
      useUserStore.getState().setAuthUser({
        id: response.data.id,
        username: response.data.username,
        role: response.data.role,
      });
      useAlertStore.getState().addAlert(`Changes saved`, ``, "success");
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      setError("User not updated");
      useAlertStore
        .getState()
        .addAlert("Failed to save changes", errorMessage, "error");
      return false;
    }
  }

  async deleteExistingUser(deletedRecord) {
    try {
      const response = await api.delete(`/user/${deletedRecord.id}`);
      if (!response.data) {
        console.log({ message: "Error in route delete/user" });
        return false;
      }
      useUserStore.getState().deleteUser(response.data);
      useAlertStore
        .getState()
        .addAlert(
          `User deleted`,
          `Username: ${response.data.username}`,
          "success",
        );
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      useAlertStore
        .getState()
        .addAlert("User not deleted", errorMessage, "error");
      return false;
    }
  }
}

export default new UserService();
