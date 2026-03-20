"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEventSchema, type CreateEventFormValues } from "@/schemas";
import { EVENT_CATEGORIES } from "@/services/events.service";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

interface EventFormProps {
  onSubmit: (data: CreateEventFormValues) => Promise<void>;
  defaultValues?: Partial<CreateEventFormValues>;
  isLoading?: boolean;
  submitLabel?: string;
}

export default function EventForm({
  onSubmit,
  defaultValues,
  isLoading,
  submitLabel = "Create Event",
}: EventFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateEventFormValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      waitListedEnabled: false,
      status: "PENDING",
      ...defaultValues,
    },
  });

  const categoryOptions = EVENT_CATEGORIES.map((c) => ({ label: c, value: c }));
  const statusOptions = [
    { label: "Pending", value: "PENDING" },
    { label: "Approved", value: "APPROVED" },
    { label: "Rejected", value: "REJECTED" },
    { label: "Cancelled", value: "CANCELLED" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Event Title"
        placeholder="e.g., Annual Tech Conference 2025"
        error={errors.title?.message}
        {...register("title")}
      />

      <Textarea
        label="Description"
        placeholder="Describe the event in detail..."
        error={errors.description?.message}
        className="min-h-[120px]"
        {...register("description")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select
          label="Category"
          options={categoryOptions}
          placeholder="Select a category"
          error={errors.category?.message}
          {...register("category")}
        />
        <Input
          label="Venue"
          placeholder="e.g., Main Auditorium"
          error={errors.venue?.message}
          {...register("venue")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Input
          type="date"
          label="Date"
          error={errors.date?.message}
          {...register("date")}
        />
        <Input
          type="datetime-local"
          label="Start Time"
          error={errors.startTime?.message}
          {...register("startTime")}
        />
        <Input
          type="datetime-local"
          label="End Time"
          error={errors.endTime?.message}
          {...register("endTime")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          type="number"
          label="Max Capacity"
          placeholder="e.g., 200"
          error={errors.maxCapacity?.message}
          {...register("maxCapacity", { valueAsNumber: true })}
        />
        <Select
          label="Status"
          options={statusOptions}
          error={errors.status?.message}
          {...register("status")}
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="waitListedEnabled"
          className="w-4 h-4 rounded accent-violet-600"
          {...register("waitListedEnabled")}
        />
        <label htmlFor="waitListedEnabled" className="text-sm text-white/70 cursor-pointer">
          Enable waitlist when event is full
        </label>
      </div>

      <Button type="submit" loading={isLoading} size="lg" className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
