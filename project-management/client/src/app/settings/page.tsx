"use client";

import Header from "@/components/Header";
import { useGetAuthUserQuery } from "@/state/api";

export default function Settings() {
  const { data, isLoading } = useGetAuthUserQuery({});
  const profile = data?.userDetails;

  return (
    <div className="p-8 dark:text-white">
      <Header name="Settings" />
      {isLoading ? (
        <p>Loading profile...</p>
      ) : profile ? (
        <dl className="space-y-4">
          <div>
            <dt className="font-medium">Username</dt>
            <dd>{profile.username}</dd>
          </div>
          <div>
            <dt className="font-medium">Team ID</dt>
            <dd>{profile.teamId ?? "Unassigned"}</dd>
          </div>
        </dl>
      ) : (
        <p>Profile unavailable. Check your connection and account setup.</p>
      )}
    </div>
  );
}
