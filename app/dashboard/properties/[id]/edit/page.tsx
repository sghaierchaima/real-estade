"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { canManageOwnProperties } from "../../../../lib/access";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  ChevronDown,
  Home,
  ImageIcon,
  MapPin,
  Ruler,
  Save,
  Sparkles,
  Tag,
  Upload,
  X,
} from "lucide-react";
import { getCurrentUserProfile } from "@/app/lib/auth";
import { supabase } from "@/app/lib/supabase";

type StatusType = "draft" | "published";
type StepKey = "info" | "details" | "equipment" | "photos";

const stepItems = [
  { key: "info", label: "Information", icon: Home },
  { key: "details", label: "Details", icon: Tag },
  { key: "equipment", label: "Amenities", icon: Sparkles },
  { key: "photos", label: "Photos", icon: ImageIcon },
] as const;

const propertyTypes = [
  "Villa",
  "Apartment",
  "Penthouse",
  "House",
  "Studio",
  "Land",
];

const regions = [
  "Lisbon",
  "Porto",
  "Algarve",
  "Coimbra",
  "Braga",
  "Faro",
  "Évora",
  "Setúbal",
];

const equipmentOptions = [
  "Swimming Pool",
  "Garden",
  "Garage",
  "Terrace",
  "Balcony",
  "Air Conditioning",
  "Central Heating",
  "Fireplace",
  "Elevator",
  "Gym",
  "Sauna",
  "Sea View",
  "Mountain View",
  "Gated Community",
  "Security System",
  "Solar Panels",
  "Underfloor Heating",
];

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params.id as string;

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState<StepKey>("info");

  const [newPhotos, setNewPhotos] = useState<File[]>([]);
  const [newPhotoPreviews, setNewPhotoPreviews] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    region: "",
    city: "",
    address: "",
    postal_code: "",
    price: "",
    property_type: "Villa",
    status: "draft" as StatusType,
    featured: false,
    bedrooms: "0",
    bathrooms: "0",
    area: "0",
    land_area: "",
    construction_year: "",
    equipments: [] as string[],
    image_urls: [] as string[],
  });

  useEffect(() => {
    return () => {
      newPhotoPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newPhotoPreviews]);

  const updateField = (
    field: string,
    value: string | boolean | string[]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleEquipment = (item: string) => {
    setFormData((prev) => {
      const exists = prev.equipments.includes(item);

      return {
        ...prev,
        equipments: exists
          ? prev.equipments.filter((eq) => eq !== item)
          : [...prev.equipments, item],
      };
    });
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      image_urls: prev.image_urls.filter((_, i) => i !== index),
    }));
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    const validFiles = Array.from(files).filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type)
    );

    if (!validFiles.length) return;

    setNewPhotos((prev) => [...prev, ...validFiles]);

    const previews = validFiles.map((file) => URL.createObjectURL(file));
    setNewPhotoPreviews((prev) => [...prev, ...previews]);
  };

  const removeNewPhoto = (index: number) => {
    setNewPhotos((prev) => prev.filter((_, i) => i !== index));

    setNewPhotoPreviews((prev) => {
      const previewToRemove = prev[index];
      if (previewToRemove) URL.revokeObjectURL(previewToRemove);
      return prev.filter((_, i) => i !== index);
    });
  };

  const nextStep = () => {
    if (currentStep === "info") setCurrentStep("details");
    else if (currentStep === "details") setCurrentStep("equipment");
    else if (currentStep === "equipment") setCurrentStep("photos");
  };

  const prevStep = () => {
    if (currentStep === "photos") setCurrentStep("equipment");
    else if (currentStep === "equipment") setCurrentStep("details");
    else if (currentStep === "details") setCurrentStep("info");
  };

  useEffect(() => {
  const loadProperty = async () => {
    const profile = await getCurrentUserProfile();

    if (!profile) {
      router.push("/login");
      return;
    }

    const allowed = await canManageOwnProperties(profile.id, profile.role);

    if (!allowed) {
      router.push("/access-denied");
      return;
    }

    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("id", propertyId)
      .single();

    if (error || !data) {
      router.push("/dashboard/properties");
      return;
    }

    // important: professional can edit only their own property
    if (data.professional_id !== profile.id) {
      router.push("/access-denied");
      return;
    }

    const locationValue = data.location ?? "";
    const locationParts = locationValue.includes(",")
      ? locationValue.split(",").map((item: string) => item.trim())
      : [locationValue];

    setFormData({
      title: data.title ?? "",
      description: data.description ?? "",
      location: locationValue,
      city: locationParts[0] ?? "",
      region: locationParts[1] ?? "",
      address: "",
      postal_code: "",
      price: String(data.price ?? ""),
      property_type: data.property_type ?? "Villa",
      status: (data.status ?? "draft") as StatusType,
      featured: Boolean(data.featured),
      bedrooms: String(data.bedrooms ?? "0"),
      bathrooms: String(data.bathrooms ?? "0"),
      area: String(data.area ?? "0"),
      land_area: String(data.land_area ?? ""),
      construction_year: String(data.construction_year ?? ""),
      equipments: data.equipments ?? [],
      image_urls: data.image_urls ?? [],
    });

    setLoading(false);
  };

  loadProperty();
}, [propertyId, router]);
  const uploadImages = async (files: File[]) => {
    if (!files.length) return [];

    const uploadedUrls: string[] = [];

    for (const file of files) {
      let ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      if (ext === "jfif") ext = "jpg";

      const fileName = `properties/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(fileName, file, {
          upsert: false,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data } = supabase.storage
        .from("property-images")
        .getPublicUrl(fileName);

      uploadedUrls.push(data.publicUrl);
    }

    return uploadedUrls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSaving(true);

  try {
    const profile = await getCurrentUserProfile();

    if (!profile) {
      setSaving(false);
      router.replace("/login");
      return;
    }

    const allowed = await canManageOwnProperties(profile.id, profile.role);

    if (!allowed) {
      setSaving(false);
      router.replace("/access-denied");
      return;
    }

    const { data: existingProperty, error: existingError } = await supabase
      .from("properties")
      .select("professional_id")
      .eq("id", propertyId)
      .single();

    if (existingError || !existingProperty) {
      setSaving(false);
      router.replace("/dashboard/properties");
      return;
    }

    if (existingProperty.professional_id !== profile.id) {
      setSaving(false);
      router.replace("/access-denied");
      return;
    }

    const finalLocation =
      formData.location ||
      [formData.city, formData.region].filter(Boolean).join(", ");

    const uploadedImageUrls = await uploadImages(newPhotos);
    const finalImageUrls = [...formData.image_urls, ...uploadedImageUrls];

    const { error } = await supabase
      .from("properties")
      .update({
        title: formData.title,
        description: formData.description,
        location: finalLocation,
        price: Number(formData.price || 0),
        property_type: formData.property_type,
        status: formData.status,
        featured: formData.featured,
        bedrooms: Number(formData.bedrooms || 0),
        bathrooms: Number(formData.bathrooms || 0),
        area: Number(formData.area || 0),
        land_area: formData.land_area ? Number(formData.land_area) : 0,
        construction_year: formData.construction_year
          ? Number(formData.construction_year)
          : 0,
        equipments: formData.equipments,
        image_urls: finalImageUrls,
        updated_at: new Date().toISOString(),
      })
      .eq("id", propertyId);

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Property updated successfully.");
    router.push("/dashboard/properties");
  } catch (error) {
    setSaving(false);
    alert(error instanceof Error ? error.message : "Image upload failed.");
  }
};

  const summary = useMemo(() => {
    return {
      bedrooms: Number(formData.bedrooms || 0),
      bathrooms: Number(formData.bathrooms || 0),
      area: Number(formData.area || 0),
    };
  }, [formData.bedrooms, formData.bathrooms, formData.area]);

  if (loading) {
    return <div className="p-6 text-[#475467]">Loading property...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-6 py-6 xl:px-8">
      <div className="mx-auto max-w-[1500px] space-y-8">
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/properties"
            className="inline-flex items-center gap-3 text-[16px] font-medium text-[#102A56] transition hover:opacity-80"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Properties
          </Link>

          <span className="inline-flex items-center rounded-[14px] bg-[#1B3B6F] px-6 py-2.5 text-[15px] font-semibold text-white">
            {formData.status === "published" ? "Published" : "Draft"}
          </span>
        </div>

        <div>
          <h1 className="text-[38px] font-semibold tracking-[-0.03em] text-[#0B2C5F] md:text-[46px]">
            Edit Property
          </h1>
          <p className="mt-3 text-[18px] text-[#475467]">
            Update the information for this property
          </p>
        </div>

        <div className="rounded-full bg-[#E8EDF3] p-2">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {stepItems.map((step) => {
              const Icon = step.icon;
              const active = currentStep === step.key;

              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => setCurrentStep(step.key)}
                  className={`inline-flex h-[46px] items-center justify-center gap-3 rounded-full px-6 text-[17px] font-medium transition ${
                    active
                      ? "bg-white text-[#102A56] shadow-[0_2px_8px_rgba(15,35,64,0.08)]"
                      : "text-[#102A56] hover:bg-white/70"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {step.label}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {currentStep === "info" && (
            <div className="rounded-[30px] border border-[#E1E6EC] bg-white p-8 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
              <div className="mb-8">
                <div className="flex items-center gap-3 text-[#163B73]">
                  <Home className="h-6 w-6" />
                  <h2 className="text-[22px] font-semibold text-[#0B2C5F]">
                    Basic Information
                  </h2>
                </div>
                <p className="mt-2 text-[18px] text-[#667085]">
                  Main details about the property
                </p>
              </div>

              <div className="grid gap-7">
                <div>
                  <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                    Listing Title <span className="text-[#F04438]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="ex: Modern Villa with Sea View in Lagos"
                    value={formData.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                    Description <span className="text-[#F04438]">*</span>
                  </label>
                  <textarea
                    placeholder="Describe the property in detail..."
                    value={formData.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    className="min-h-[100px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 py-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                  />
                </div>

                <div className="grid gap-7 xl:grid-cols-2">
                  <div>
                    <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                      Price (€) <span className="text-[#F04438]">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[18px] text-[#98A2B3]">
                        €
                      </span>
                      <input
                        type="number"
                        placeholder="450000"
                        value={formData.price}
                        onChange={(e) => updateField("price", e.target.value)}
                        className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white pl-11 pr-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                      Property Type <span className="text-[#F04438]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={formData.property_type}
                        onChange={(e) =>
                          updateField("property_type", e.target.value)
                        }
                        className="h-[46px] w-full appearance-none rounded-[16px] border border-[#D0D5DD] bg-white px-4 pr-12 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                      >
                        {propertyTypes.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-5 flex items-center gap-3 text-[#163B73]">
                    <MapPin className="h-6 w-6" />
                    <h3 className="text-[20px] font-semibold">Location</h3>
                  </div>

                  <div className="grid gap-7">
                    <div className="grid gap-7 xl:grid-cols-2">
                      <div>
                        <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                          Region <span className="text-[#F04438]">*</span>
                        </label>
                        <div className="relative">
                          <select
                            value={formData.region}
                            onChange={(e) => updateField("region", e.target.value)}
                            className="h-[46px] w-full appearance-none rounded-[16px] border border-[#D0D5DD] bg-white px-4 pr-12 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                          >
                            <option value="">Select region</option>
                            {regions.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
                        </div>
                      </div>

                      <div>
                        <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                          City <span className="text-[#F04438]">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="ex: Lagos"
                          value={formData.city}
                          onChange={(e) => updateField("city", e.target.value)}
                          className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                        />
                      </div>
                    </div>

                    <div className="grid gap-7 xl:grid-cols-2">
                      <div>
                        <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                          Address
                        </label>
                        <input
                          type="text"
                          placeholder="ex: Rua das Flores, 123"
                          value={formData.address}
                          onChange={(e) => updateField("address", e.target.value)}
                          className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                        />
                      </div>

                      <div>
                        <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          placeholder="ex: 8600-123"
                          value={formData.postal_code}
                          onChange={(e) =>
                            updateField("postal_code", e.target.value)
                          }
                          className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none placeholder:text-[#98A2B3] focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === "details" && (
            <div className="rounded-[30px] border border-[#E1E6EC] bg-white p-8 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
              <div className="mb-8">
                <div className="flex items-center gap-3 text-[#163B73]">
                  <Tag className="h-6 w-6" />
                  <h2 className="text-[22px] font-semibold text-[#0B2C5F]">
                    Property Details
                  </h2>
                </div>
                <p className="mt-2 text-[18px] text-[#667085]">
                  Technical characteristics and dimensions
                </p>
              </div>

              <div className="grid gap-7">
                <div className="grid gap-7 xl:grid-cols-3">
                  <div>
                    <label className="mb-3 flex items-center gap-2 text-[16px] font-semibold text-[#0F172A]">
                      <BedDouble className="h-5 w-5" />
                      Bedrooms <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.bedrooms}
                      onChange={(e) => updateField("bedrooms", e.target.value)}
                      className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-3 flex items-center gap-2 text-[16px] font-semibold text-[#0F172A]">
                      <Bath className="h-5 w-5" />
                      Bathrooms <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.bathrooms}
                      onChange={(e) => updateField("bathrooms", e.target.value)}
                      className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-3 flex items-center gap-2 text-[16px] font-semibold text-[#0F172A]">
                      <Ruler className="h-5 w-5" />
                      Area (m²) <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.area}
                      onChange={(e) => updateField("area", e.target.value)}
                      className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                    />
                  </div>
                </div>

                <div className="grid gap-7 xl:grid-cols-2">
                  <div>
                    <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                      Land Area (m²)
                    </label>
                    <input
                      type="number"
                      value={formData.land_area}
                      onChange={(e) => updateField("land_area", e.target.value)}
                      className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                    />
                    <p className="mt-3 text-[15px] text-[#667085]">
                      Optional - for villas/houses
                    </p>
                  </div>

                  <div>
                    <label className="mb-3 block text-[16px] font-semibold text-[#0F172A]">
                      Construction Year
                    </label>
                    <input
                      type="number"
                      value={formData.construction_year}
                      onChange={(e) =>
                        updateField("construction_year", e.target.value)
                      }
                      className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white px-4 text-[16px] text-[#22324D] outline-none focus:border-[#163B73] focus:ring-4 focus:ring-[#163B73]/10"
                    />
                    <p className="mt-3 text-[15px] text-[#667085]">Optional</p>
                  </div>
                </div>

                <div className="rounded-[22px] border border-[#DDE3EA] bg-[#FBFCFD] px-8 py-10">
                  <h3 className="text-[20px] font-semibold text-[#163B73]">
                    Property Summary
                  </h3>

                  <div className="mt-8 grid gap-8 text-center md:grid-cols-3">
                    <div>
                      <div className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#163B73]">
                        {summary.bedrooms}
                      </div>
                      <div className="mt-2 text-[17px] text-[#475467]">
                        Bedrooms
                      </div>
                    </div>

                    <div>
                      <div className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#163B73]">
                        {summary.bathrooms}
                      </div>
                      <div className="mt-2 text-[17px] text-[#475467]">
                        Bathrooms
                      </div>
                    </div>

                    <div>
                      <div className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#163B73]">
                        {summary.area}m²
                      </div>
                      <div className="mt-2 text-[17px] text-[#475467]">Area</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === "equipment" && (
            <div className="rounded-[30px] border border-[#E1E6EC] bg-white p-8 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
              <div className="mb-8">
                <div className="flex items-center gap-3 text-[#163B73]">
                  <Sparkles className="h-6 w-6" />
                  <h2 className="text-[22px] font-semibold text-[#0B2C5F]">
                    Amenities & Features
                  </h2>
                </div>
                <p className="mt-2 text-[18px] text-[#667085]">
                  Select all available amenities
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {equipmentOptions.map((item) => {
                  const checked = formData.equipments.includes(item);

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleEquipment(item)}
                      className={`flex h-[58px] items-center gap-4 rounded-[18px] border px-4 text-left text-[17px] font-medium transition ${
                        checked
                          ? "border-[#D4A621] bg-[#FFFBF2] text-[#0F2340]"
                          : "border-[#D0D5DD] bg-white text-[#101828] hover:bg-[#F9FAFB]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                          checked
                            ? "border-[#D4A621] bg-[#D4A621]"
                            : "border-[#C5CBD3] bg-white"
                        }`}
                      >
                        {checked ? (
                          <span className="h-2.5 w-2.5 rounded-full bg-white" />
                        ) : null}
                      </span>
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>

              {formData.equipments.length > 0 && (
                <div className="mt-8 rounded-[22px] bg-[#F3F4F6] p-6">
                  <h3 className="text-[20px] font-semibold text-[#163B73]">
                    Selected Amenities ({formData.equipments.length})
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {formData.equipments.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full bg-[#D4A621] px-4 py-1.5 text-[14px] font-semibold text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {currentStep === "photos" && (
            <div className="rounded-[30px] border border-[#E1E6EC] bg-white p-8 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
              <div className="mb-8">
                <div className="flex items-center gap-3 text-[#163B73]">
                  <ImageIcon className="h-6 w-6" />
                  <h2 className="text-[22px] font-semibold text-[#0B2C5F]">
                    Property Photos
                  </h2>
                </div>
                <p className="mt-2 text-[18px] text-[#667085]">
                  Add high-quality photos (minimum 5 recommended)
                </p>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[235px] w-full flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-[#CBD5E1] bg-[#FCFDFE] px-6 text-center transition hover:bg-[#F8FBFF]"
              >
                <Upload className="h-14 w-14 text-[#98A2B3]" />
                <p className="mt-5 text-[20px] font-medium text-[#163B73]">
                  Click to upload images
                </p>
                <p className="mt-2 text-[16px] text-[#667085]">
                  PNG, JPG or WebP (max. 10MB per file)
                </p>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />

              {formData.image_urls.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-5 text-[20px] font-semibold text-[#163B73]">
                    Uploaded Images ({formData.image_urls.length})
                  </h3>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {formData.image_urls.map((url, index) => (
                      <div
                        key={`${url}-${index}`}
                        className="relative overflow-hidden rounded-[22px]"
                      >
                        <img
                          src={url}
                          alt={`Property ${index + 1}`}
                          className="h-[200px] w-full rounded-[22px] object-cover"
                        />

                        {index === 0 && (
                          <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-[#D4A621] px-4 py-1.5 text-[14px] font-semibold text-white">
                            Main Photo
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FF3B30] text-white shadow-lg transition hover:scale-105"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {newPhotoPreviews.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-5 text-[20px] font-semibold text-[#163B73]">
                    New Images ({newPhotoPreviews.length})
                  </h3>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {newPhotoPreviews.map((preview, index) => (
                      <div
                        key={`${preview}-${index}`}
                        className="relative overflow-hidden rounded-[22px]"
                      >
                        <img
                          src={preview}
                          alt={`New Preview ${index + 1}`}
                          className="h-[200px] w-full rounded-[22px] object-cover"
                        />

                        <button
                          type="button"
                          onClick={() => removeNewPhoto(index)}
                          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FF3B30] text-white shadow-lg transition hover:scale-105"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="sticky bottom-6 rounded-[28px] border border-[#DDE3EA] bg-white px-7 py-5 shadow-[0_12px_32px_rgba(16,24,40,0.10)]">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:gap-8">
                <button
                  type="button"
                  onClick={() => updateField("featured", !formData.featured)}
                  className="inline-flex items-center gap-3"
                >
                  <span
                    className={`relative h-8 w-14 rounded-full transition ${
                      formData.featured ? "bg-[#163B73]" : "bg-[#D0D5DD]"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-sm transition ${
                        formData.featured ? "left-7" : "left-1"
                      }`}
                    />
                  </span>
                  <span className="text-[17px] font-medium text-[#22324D]">
                    Featured Property
                  </span>
                </button>

                <div className="flex items-center gap-4">
                  <span className="text-[17px] font-medium text-[#22324D]">
                    Status:
                  </span>

                  <div className="relative">
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        updateField("status", e.target.value as StatusType)
                      }
                      className="h-[46px] appearance-none rounded-[16px] border border-[#D0D5DD] bg-white pl-4 pr-12 text-[16px] font-medium text-[#22324D] outline-none"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => router.push("/dashboard/properties")}
                  className="inline-flex h-[46px] items-center justify-center rounded-[16px] border border-[#D0D5DD] bg-[#F9FAFB] px-8 text-[16px] font-medium text-[#22324D] transition hover:bg-white"
                >
                  Cancel
                </button>

                {currentStep !== "photos" ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex h-[46px] items-center justify-center rounded-[16px] bg-[#163B73] px-8 text-[16px] font-semibold text-white shadow-[0_10px_20px_rgba(22,59,115,0.18)] transition hover:bg-[#102F5C]"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex h-[46px] items-center justify-center gap-3 rounded-[16px] bg-[#163B73] px-8 text-[16px] font-semibold text-white shadow-[0_10px_20px_rgba(22,59,115,0.18)] transition hover:bg-[#102F5C] disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Updating..." : "Update"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}