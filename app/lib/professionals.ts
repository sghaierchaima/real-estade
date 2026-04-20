import { supabase } from "@/app/lib/supabase";

export type Professional = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  professional_type: "mortgage_broker" | "real_estate_agent" | "lawyer";
  company: string | null;
  city: string | null;
  languages: string[] | null;
  bio: string | null;
  rating: number | null;
  review_count: number | null;
  years_experience: number | null;
  is_verified: boolean | null;
  avatar_url: string | null;
  created_at: string;
};

export async function getProfessionalCounts() {
  const { count: brokersCount, error: brokersError } = await supabase
    .from("professionals")
    .select("*", { count: "exact", head: true })
    .eq("professional_type", "mortgage_broker");

  const { count: agentsCount, error: agentsError } = await supabase
    .from("professionals")
    .select("*", { count: "exact", head: true })
    .eq("professional_type", "real_estate_agent");

  const { count: lawyersCount, error: lawyersError } = await supabase
    .from("professionals")
    .select("*", { count: "exact", head: true })
    .eq("professional_type", "lawyer");

  if (brokersError) console.error("brokersError:", brokersError.message);
  if (agentsError) console.error("agentsError:", agentsError.message);
  if (lawyersError) console.error("lawyersError:", lawyersError.message);

  return {
    brokers: brokersCount || 0,
    agents: agentsCount || 0,
    lawyers: lawyersCount || 0,
  };
}

export async function getProfessionalsByType(
  type: Professional["professional_type"]
): Promise<Professional[]> {
  const { data, error } = await supabase
    .from("professionals")
    .select("*")
    .eq("professional_type", type)
    .order("rating", { ascending: false });

  if (error) {
    console.error("Error fetching professionals:", error.message);
    return [];
  }

  return (data || []) as Professional[];
}