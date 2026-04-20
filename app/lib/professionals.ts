import { supabase } from "./supabase";

export type ProfessionalType =
  | "mortgage_broker"
  | "real_estate_agent"
  | "lawyer";

export type ProfessionalCard = {
  id: string;
  user_id: string;
  professional_type: ProfessionalType;
  company_name: string | null;
  bio: string | null;
  languages: string[] | null;
  rating: number | null;
  reviews_count: number | null;
  clients_count: number | null;
  verification_status: "pending" | "active" | "suspended" | null;
  is_featured: boolean | null;
  profiles: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  } | null;
};

type SupabaseProfessionalRow = {
  id: string;
  user_id: string;
  professional_type: ProfessionalType;
  company_name: string | null;
  bio: string | null;
  languages: string[] | null;
  rating: number | null;
  reviews_count: number | null;
  clients_count: number | null;
  verification_status: "pending" | "active" | "suspended" | null;
  is_featured: boolean | null;
  profiles:
    | {
        id: string;
        full_name: string | null;
        email: string | null;
        avatar_url: string | null;
      }[]
    | null;
};

export async function getProfessionalsByType(
  type: ProfessionalType
): Promise<ProfessionalCard[]> {
  const { data, error } = await supabase
    .from("professional_profiles")
    .select(`
      id,
      user_id,
      professional_type,
      company_name,
      bio,
      languages,
      rating,
      reviews_count,
      clients_count,
      verification_status,
      is_featured,
      profiles!inner (
        id,
        full_name,
        email,
        avatar_url
      )
    `)
    .eq("professional_type", type)
    .eq("verification_status", "active")
    .order("is_featured", { ascending: false })
    .order("rating", { ascending: false });

  if (error) {
    console.error("Error loading professionals:", error);
    return [];
  }

  const formatted: ProfessionalCard[] = ((data ?? []) as SupabaseProfessionalRow[]).map(
    (item) => ({
      id: item.id,
      user_id: item.user_id,
      professional_type: item.professional_type,
      company_name: item.company_name,
      bio: item.bio,
      languages: item.languages,
      rating: item.rating,
      reviews_count: item.reviews_count,
      clients_count: item.clients_count,
      verification_status: item.verification_status,
      is_featured: item.is_featured,
      profiles: item.profiles?.[0]
        ? {
            id: item.profiles[0].id,
            full_name: item.profiles[0].full_name,
            email: item.profiles[0].email,
            avatar_url: item.profiles[0].avatar_url,
          }
        : null,
    })
  );

  return formatted;
}