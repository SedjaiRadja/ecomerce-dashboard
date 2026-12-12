import { redirect } from "next/navigation";

import {
  fetchBackendApi,
  MissingAccessTokenError,
} from "@/lib/backend-api";

import { columns, type User } from "./columns";
import { DataTable } from "../orders/data-table";

type UserListResponse = {
  users: User[];
};

function isUserListResponse(value: unknown): value is UserListResponse {
  if (
    typeof value !== "object" ||
    value === null ||
    !("users" in value) ||
    !Array.isArray(value.users)
  ) {
    return false;
  }

  return value.users.every(
    (user) =>
      typeof user === "object" &&
      user !== null &&
      "_id" in user &&
      typeof user._id === "string" &&
      "name" in user &&
      typeof user.name === "string" &&
      "email" in user &&
      typeof user.email === "string" &&
      "role" in user &&
      (user.role === "admin" || user.role === "user"),
  );
}

async function getUsers(): Promise<User[]> {
  let response: Response;

  try {
    response = await fetchBackendApi("/api/users");
  } catch (error) {
    if (error instanceof MissingAccessTokenError) {
      redirect("/login");
    }

    throw error;
  }

  if (response.status === 401) {
    redirect("/login");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Failed to fetch users: ${response.status} - ${message}`);
  }

  const data: unknown = await response.json();

  if (!isUserListResponse(data)) {
    throw new Error("The users API returned an unexpected response.");
  }

  return data.users;
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">Manage registered users</p>
        <h1 className="text-2xl font-bold">Users ({users.length})</h1>
      </div>

      <DataTable
        columns={columns}
        data={users}
        searchPlaceholder="Search users..."
        emptyMessage="No users found."
      />
    </div>
  );
}
