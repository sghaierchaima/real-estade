import { supabase } from "@/app/lib/supabase";

type CreateLeadInput = {
  professionalId: string;
  message?: string;
  propertyId?: string | null;
};

export async function createLead({
  professionalId,
  message,
  propertyId = null,
}: CreateLeadInput) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("You must be logged in.");
  }

  const { data, error } = await supabase
    .from("leads")
    .insert([
      {
        user_id: user.id,
        professional_id: professionalId,
        property_id: propertyId,
        status: "new",
        message: message || "I am interested in your services.",
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}