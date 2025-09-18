"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, ProfileFormValues } from "@/lib/validation/ProfileSchema";
import { createClient } from "@/lib/supabase/client"; // pastikan ini instance Supabase
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

interface FormProfileProps {
  userId: string;
  role: "USER" | "VENDOR" | "ADMIN";
  initialData?: Partial<ProfileFormValues>;
}

export default function FormProfile({ userId, role, initialData }: FormProfileProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialData || {}
  });

  useEffect(() => {
    if (initialData) {
      Object.entries(initialData).forEach(([key, value]) => {
        setValue(key as keyof ProfileFormValues, value as any);
      });
    }
  }, [initialData, setValue]);

  const onSubmit = async (data: ProfileFormValues) => {
    setLoading(true);
    const { error } = await createClient()
      .from("profiles")
      .update(data)
      .eq("id", userId);
    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto p-6 border rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-6">Lengkapi Profil</h1>

      <div>
        <label className="block mb-1">Nama</label>
        <Input {...register("nama")} placeholder="Nama lengkap" />
        {errors.nama && <p className="text-red-500 text-sm">{errors.nama.message}</p>}
      </div>

      <div>
        <label className="block mb-1">No HP</label>
        <Input {...register("no_hp")} placeholder="0812xxxxxxx" />
      </div>

      <div>
        <label className="block mb-1">Alamat</label>
        <Input {...register("alamat")} placeholder="Alamat lengkap" />
      </div>

      <div>
        <label className="block mb-1">Foto URL</label>
        <Input {...register("foto_url")} placeholder="https://example.com/foto.jpg" />
        {errors.foto_url && <p className="text-red-500 text-sm">{errors.foto_url.message}</p>}
      </div>

      {role === "VENDOR" && (
        <div>
          <label className="block mb-1">Vendor Tipe</label>
          <Select
            onValueChange={(value) =>
              setValue("vendor_tipe", value as "JEEP" | "RESTO" | "VILLA" | "DESTINATION")
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih vendor tipe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="JEEP">Jeep</SelectItem>
              <SelectItem value="RESTO">Resto</SelectItem>
              <SelectItem value="VILLA">Villa</SelectItem>
              <SelectItem value="DESTINATION">Destination</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Menyimpan..." : "Simpan Profil"}
      </Button>
    </form>
  );
}
