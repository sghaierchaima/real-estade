import { supabase } from "./supabase";

export type ProfessionalType =
  | "Mortgage Broker"
  | "Real Estate Agent"
  | "Lawyer";

export async function getProfessionalType(userId: string): Promise<ProfessionalType | null> {
  const { data, error } = await supabase
    .from("professional_profiles")
    .select("professional_type")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return null;

  return data.professional_type as ProfessionalType;
}

export async function canManageOwnProperties(
  userId: string,
  role: string
): Promise<boolean> {
  if (role !== "professional") return false;

  const type = await getProfessionalType(userId);
  return type === "Real Estate Agent";
}

export async function  canViewProperties(
  userId: string,
  role: string
): Promise<boolean> {
  // buyer → peut voir tout
  if (role === "buyer") return true;

  // admin → peut voir tout
  if (role === "admin") return true;

  // professional → seulement Real Estate Agent
  return canManageOwnProperties(userId, role);
}