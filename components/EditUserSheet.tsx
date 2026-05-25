"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const formSchema = z.object({
  fullName: z
    .string()
    .min(5, { message: "Full name must be at least 5 characters" })
    .max(20, { message: "Full name must be at most 20 characters" }),
  email: z.string().email({ message: "Enter a valid email address" }),
  phone: z
    .string()
    .min(5, { message: "Phone must be at least 5 characters" })
    .max(15, { message: "Phone must be at most 15 characters" }),
  address: z.string().min(10, { message: "Address must be at least 10 characters" }),
  city: z.string().max(20, { message: "City must be at most 20 characters" }),
});

type EditUserFormValues = z.infer<typeof formSchema>;

const EditUserSheet = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EditUserFormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "John Doe",
      email: "johndoe@gmail.com",
      phone: "+123456789",
      address: "Crenshaw Boulevard",
      city: "Los Angeles",
    },
  });

  const onSubmit = (values: EditUserFormValues) => {
    console.log("Form submitted:", values);
    alert("User updated successfully!");
  };

  return (
    <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
      <SheetHeader className="border-b px-6 py-5">
        <SheetTitle className="text-xl font-semibold">
          Edit User Information
        </SheetTitle>
        <SheetDescription>
          Update profile details and save your changes.
        </SheetDescription>
      </SheetHeader>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col">
        <div className="grid gap-5 px-6 py-6">
          <Field data-invalid={Boolean(errors.fullName)}>
            <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
            <Input id="fullName" placeholder="John Doe" {...register("fullName")} />
            <FieldDescription>Name shown on the user profile.</FieldDescription>
            <FieldError errors={errors.fullName ? [errors.fullName] : undefined} />
          </Field>

          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register("email")}
            />
            <FieldDescription>Used for account notifications.</FieldDescription>
            <FieldError errors={errors.email ? [errors.email] : undefined} />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field data-invalid={Boolean(errors.phone)}>
              <FieldLabel htmlFor="phone">Phone</FieldLabel>
              <Input id="phone" placeholder="+123456789" {...register("phone")} />
              <FieldError errors={errors.phone ? [errors.phone] : undefined} />
            </Field>

            <Field data-invalid={Boolean(errors.city)}>
              <FieldLabel htmlFor="city">City</FieldLabel>
              <Input id="city" placeholder="Los Angeles" {...register("city")} />
              <FieldError errors={errors.city ? [errors.city] : undefined} />
            </Field>
          </div>

          <Field data-invalid={Boolean(errors.address)}>
            <FieldLabel htmlFor="address">Address</FieldLabel>
            <Input
              id="address"
              placeholder="Crenshaw Boulevard"
              {...register("address")}
            />
            <FieldDescription>Street address or primary location.</FieldDescription>
            <FieldError errors={errors.address ? [errors.address] : undefined} />
          </Field>
        </div>

        <SheetFooter className="mt-auto border-t px-6 py-4 sm:flex-row sm:justify-end">
          <SheetClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </SheetClose>
          <Button type="submit" disabled={isSubmitting}>
            Save Changes
          </Button>
        </SheetFooter>
      </form>
    </SheetContent>
  );
};

export default EditUserSheet;
