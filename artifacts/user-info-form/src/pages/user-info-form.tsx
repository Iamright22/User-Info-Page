import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { UserInfoFormValues, userInfoFormSchema } from "@/lib/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FileDown, CheckCircle2 } from "lucide-react";

export default function UserInfoFormPage() {
  const { toast } = useToast();
  
  const form = useForm<UserInfoFormValues>({
    resolver: zodResolver(userInfoFormSchema),
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      previousLastName: "",
      birthdate: "",
      nationality: "Filipino", // Sensible default for demo
      height: "",
      weight: "",
      placeOfBirth: "",
      unitNumber: "",
      street: "",
      barangay: "",
      municipality: "",
      geographicalSetting: "",
      postalCode: "",
      contactNumber: "",
      businessAddress: "",
      businessType: "",
      occupation: "",
      monthlyIncome: "",
      mainSourceOfIncome: "",
      idType: "",
      idNumber: "",
      tin: "",
      motherMaidenFirstName: "",
      motherMaidenMiddleName: "",
      motherMaidenLastName: "",
      education: "",
      allowDuplicate: false,
    },
  });

  const onSubmit = (data: UserInfoFormValues) => {
    console.log("Form submitted:", data);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Registration Submitted",
        description: "The user information has been successfully recorded.",
        action: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      });
      form.reset();
    }, 600);
  };

  const SectionHeader = ({ title, description }: { title: string, description?: string }) => (
    <div className="mb-5 mt-8 first:mt-0">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-1 h-5 rounded-full bg-blue-500 shrink-0" />
        <h3 className="text-[15px] font-semibold text-slate-800 tracking-tight">
          {title}
        </h3>
      </div>
      {description && <p className="text-sm text-slate-500 ml-4 mb-2">{description}</p>}
      <Separator className="bg-slate-200" />
    </div>
  );

  return (
    <div className="w-full">
      {/* Page header — clean top bar with border */}
      <div className="bg-white border-b border-[#e5e7eb] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 tracking-tight">User Information Form</h1>
          <p className="mt-0.5 text-sm text-slate-500">Please fill out all required fields accurately.</p>
        </div>
        <Button variant="outline" className="gap-2 shrink-0 bg-white hover:bg-slate-50 text-slate-600 border-slate-200 text-sm h-9">
          <FileDown className="h-4 w-4" />
          Export Template
        </Button>
      </div>

      <div className="px-6 py-6">
      <div className="max-w-[900px] bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* SECTION A */}
            <section>
              <SectionHeader title="Section A - Personal Information" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">First Name <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Enter first name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="middleName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Middle Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter middle name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Last Name <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Enter last name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="previousLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Previous Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="If applicable (e.g. maiden name)" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Gender <span className="text-destructive">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthdate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Birthdate <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input type="date" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 text-slate-700" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maritalStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Marital Status <span className="text-destructive">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select marital status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Single">Single</SelectItem>
                          <SelectItem value="Married">Married</SelectItem>
                          <SelectItem value="Widowed">Widowed</SelectItem>
                          <SelectItem value="Separated">Separated</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nationality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Nationality</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter nationality" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Height</FormLabel>
                        <FormControl>
                          <Input placeholder="cm/ft" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Weight</FormLabel>
                        <FormControl>
                          <Input placeholder="kg/lbs" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="placeOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Place of Birth</FormLabel>
                      <FormControl>
                        <Input placeholder="City, Province/State" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* SECTION B */}
            <section>
              <SectionHeader title="Section B - Address Information" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <FormField
                  control={form.control}
                  name="unitNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Unit / House Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Unit 1204 / Lot 5 Block 3" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="street"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Street / Subdivision</FormLabel>
                      <FormControl>
                        <Input placeholder="Street name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="barangay"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Barangay / District</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter barangay" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="municipality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">City / Municipality</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter city or municipality" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="geographicalSetting"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Geographical Setting</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select setting" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Urban">Urban</SelectItem>
                          <SelectItem value="Rural">Rural</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Postal / Zip Code</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 1000" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* SECTION C */}
            <section>
              <SectionHeader title="Section C - Contact & Business" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <FormField
                  control={form.control}
                  name="contactNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Primary Contact Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+63 900 000 0000" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="occupation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Occupation / Livelihood</FormLabel>
                      <FormControl>
                        <Input placeholder="Current job title" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Business Type / Industry</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select industry" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Retail">Retail</SelectItem>
                          <SelectItem value="Services">Services</SelectItem>
                          <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Business / Employer Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Full business address" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="monthlyIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Estimated Monthly Income</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select range" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Below 10,000">Below 10,000</SelectItem>
                          <SelectItem value="10,000 - 30,000">10,000 - 30,000</SelectItem>
                          <SelectItem value="30,001 - 50,000">30,001 - 50,000</SelectItem>
                          <SelectItem value="50,001 - 100,000">50,001 - 100,000</SelectItem>
                          <SelectItem value="Above 100,000">Above 100,000</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mainSourceOfIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Main Source of Income</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select source" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Salary">Salary</SelectItem>
                          <SelectItem value="Business">Business</SelectItem>
                          <SelectItem value="Remittance">Remittance</SelectItem>
                          <SelectItem value="Pension">Pension</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* SECTION D */}
            <section>
              <SectionHeader title="Section D - Identification" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                <FormField
                  control={form.control}
                  name="idType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Type of ID</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select ID" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Passport">Passport</SelectItem>
                          <SelectItem value="Driver's License">Driver's License</SelectItem>
                          <SelectItem value="National ID">National ID</SelectItem>
                          <SelectItem value="UMID">UMID</SelectItem>
                          <SelectItem value="Voter's ID">Voter's ID</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="idNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">ID Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter ID number" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Tax ID Number (TIN)</FormLabel>
                      <FormControl>
                        <Input placeholder="000-000-000-000" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* SECTION E */}
            <section>
              <SectionHeader title="Section E - Family Information" description="Mother's Maiden Name details for verification purposes." />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-5">
                <FormField
                  control={form.control}
                  name="motherMaidenFirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Mother's first name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="motherMaidenMiddleName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Middle Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Mother's middle name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="motherMaidenLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Mother's maiden last name" className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            {/* SECTION F */}
            <section>
              <SectionHeader title="Section F - Other Details" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FormField
                  control={form.control}
                  name="education"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700 font-medium">Highest Educational Attainment</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-slate-50/50 border-[#d1d5db] focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500">
                            <SelectValue placeholder="Select education level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="High School">High School</SelectItem>
                          <SelectItem value="Vocational">Vocational / Trade</SelectItem>
                          <SelectItem value="College Undergraduate">College Undergraduate</SelectItem>
                          <SelectItem value="College Graduate">College Graduate</SelectItem>
                          <SelectItem value="Post Graduate">Post Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="allowDuplicate"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border border-slate-200/60 bg-slate-50/50 p-4 mt-2">
                      <div className="space-y-0.5">
                        <FormLabel className="text-slate-800 font-medium text-base">
                          Allow System Duplicate
                        </FormLabel>
                        <FormDescription className="text-slate-500">
                          Permit registration even if similar records exist in the database.
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-primary"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <div className="pt-5 mt-8 border-t border-[#e5e7eb] flex items-center justify-end gap-3">
              <Button type="button" variant="ghost" className="text-slate-600 hover:bg-slate-100 px-6 h-9 text-sm">
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-7 h-9 text-sm font-medium transition-colors"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Submitting..." : "Submit Registration"}
              </Button>
            </div>

          </form>
        </Form>
      </div>
      </div>
    </div>
  );
}
