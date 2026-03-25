import { z } from "zod";

export const userInfoFormSchema = z.object({
  // Section A - Personal Information
  firstName: z.string().min(1, "First Name is required").max(100),
  middleName: z.string().max(100).optional(),
  lastName: z.string().min(1, "Last Name is required").max(100),
  previousLastName: z.string().max(100).optional(),
  gender: z.enum(["Male", "Female", "Prefer not to say"], {
    required_error: "Please select a gender",
  }),
  birthdate: z.string().min(1, "Birthdate is required"),
  maritalStatus: z.enum(["Single", "Married", "Widowed", "Separated"], {
    required_error: "Please select a marital status",
  }),
  nationality: z.string().max(100).optional(),
  height: z.string().max(20).optional(),
  weight: z.string().max(20).optional(),
  placeOfBirth: z.string().max(200).optional(),

  // Section B - Address Information
  unitNumber: z.string().max(50).optional(),
  street: z.string().max(200).optional(),
  barangay: z.string().max(100).optional(),
  municipality: z.string().max(100).optional(),
  geographicalSetting: z.string().max(100).optional(),
  postalCode: z.string().max(20).optional(),

  // Section C - Contact & Business
  contactNumber: z.string().max(50).optional(),
  businessAddress: z.string().max(200).optional(),
  businessType: z.string().max(100).optional(),
  occupation: z.string().max(100).optional(),
  monthlyIncome: z.string().max(50).optional(),
  mainSourceOfIncome: z.string().max(100).optional(),

  // Section D - Identification
  idType: z.string().max(100).optional(),
  idNumber: z.string().max(100).optional(),
  tin: z.string().max(50).optional(),

  // Section E - Family Information
  motherMaidenFirstName: z.string().max(100).optional(),
  motherMaidenMiddleName: z.string().max(100).optional(),
  motherMaidenLastName: z.string().max(100).optional(),

  // Section F - Other
  education: z.string().max(100).optional(),
  allowDuplicate: z.boolean().default(false),
});

export type UserInfoFormValues = z.infer<typeof userInfoFormSchema>;
