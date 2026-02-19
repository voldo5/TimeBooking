import { useMemo } from "react";
import { useRecordStore, useUserStore, useProjectStore } from "@/store/dataStore";

//KD: The better solution - is to use three separate hooks  
// for instance 
/*

function useSyncedRecords() {
  const records = useRecordStore(s => s.records);
  const usersById = useUserStore(s => s.usersById);
  const projectsById = useProjectStore(s => s.projectsById);

  return useMemo(() => {
    return records.map(record => ({
      ...record,
      createdBy: usersById[record.createdById]?.username || record.createdBy,
      project: projectsById[record.projectId]?.name || record.project,
    }));
  }, [records, usersById, projectsById]);
}

According to AI 
Create separate hooks if:
-You want better performance
-You want cleaner, more maintainable code
-Each data type has unique logic
-You want to avoid unnecessary re-renders
*/

function useSyncedData(dataType) {
  const records = useRecordStore((state) => state.records);
  const users = useUserStore((state) => state.users);
  const projects = useProjectStore((state) => state.projects);

  const usersById = useUserStore((state) => state.usersById);
  const projectsById = useProjectStore((state) => state.projectsById);

  const syncedData = useMemo(() => {
    if (dataType === "records") {
      return records.map((record) => ({
        ...record,
        createdBy: usersById[record.createdById]?.username || record.createdBy,
        project: projectsById[record.projectId]?.name || record.project,
      }));
    }

    if (dataType === "users") {
      return users.map((user) => ({
        ...user,
        deputyOf: usersById[user.deputyOfId]?.username || user.deputyOf,
        projectAdmins: user.projectAdminsId.map(id => usersById[id]?.username).filter(Boolean) || [],
      }));
    }

    if (dataType === "projects") {
      return projects.map((project) => ({
        ...project,
        createdBy:
          usersById[project.createdById]?.username || project.createdBy,
        projectAdmin:
          usersById[project.projectAdminId]?.username || project.projectAdmin,
      }));
    }

    return [];
  }, [dataType, records, users, projects, usersById, projectsById]);

  return syncedData;
}

export default useSyncedData;
