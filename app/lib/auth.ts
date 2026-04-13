import { supabase } from "./supabase";

export type AppRole = "buyer" | "professional" | "admin";

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  role: AppRole;
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  try {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) {
      console.error("Error getting session:", sessionError);
      return null;
    }

    if (!session?.user) {
      return null;
    }

    const user = session.user;

    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email, role")
      .eq("id", user.id)
      .single();

    if (error || !data) {
      console.error("Error fetching profile:", error);
      return null;
    }

    return {
      id: data.id,
      full_name: data.full_name ?? null,
      email: data.email ?? null,
      role: data.role as AppRole,
    };
  } catch (err) {
    console.error("Unexpected error in getCurrentUserProfile:", err);
    return null;
  }
}

export async function getCurrentUserRole(): Promise<AppRole | null> {
  try {
    const profile = await getCurrentUserProfile();
    return profile?.role ?? null;
  } catch (err) {
    console.error("Unexpected error in getCurrentUserRole:", err);
    return null;
  }
}

export async function requireRole(
  allowedRoles: AppRole[]
): Promise<UserProfile | null> {
  try {
    const profile = await getCurrentUserProfile();

    if (!profile) return null;
    if (!allowedRoles.includes(profile.role)) return null;

    return profile;
  } catch (err) {
    console.error("Unexpected error in requireRole:", err);
    return null;
  }
}