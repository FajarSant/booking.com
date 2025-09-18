import { z } from "zod";

// Schema Zod untuk profil
export const profileSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Email tidak valid").optional(),
  role: z.enum(["USER", "VENDOR", "ADMIN"]).optional(),
  vendor_tipe: z.enum(["JEEP", "RESTO", "VILLA", "DESTINATION"]).optional(),
  no_hp: z.string().optional(),
  alamat: z.string().optional(),
  foto_url: z.string().url("URL tidak valid").optional(),
});

// TypeScript type dari schema
export type ProfileFormValues = z.infer<typeof profileSchema>;
