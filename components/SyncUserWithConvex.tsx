"use client";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { useEffect } from "react";

function SyncUserWithConvex() {
  const { user } = useUser();
  // there will be an api, then users table and a mutation called updateUser
  const updateUser = useMutation(api.users.updateUser);

//   the useEffect runs when this Component is mounted and whenever the user or updateUser changes
  useEffect(() => {
    if (!user) return;

    const syncUser = async () => {
      try {
        await updateUser({
          userId: user.id,
          name: user.fullName || "",
          email: user.emailAddresses[0]?.emailAddress ?? "",
        });
      } catch (error) {
        console.error("Error syncing user:", error);
      }
    };

    syncUser();
  }, [user, updateUser]);

  return null;
}

export default SyncUserWithConvex;
