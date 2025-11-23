import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const ContactSchema = z.object({
  email: z.string().nonempty("Email is required").email("Invalid email"),
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 chars").max(500),
});

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(data) {
    alert("Thanks! We will get to you soon.");
    reset();
  }

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 720 }}>
      <h3 className="mb-3">Contact Us</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            {...register("email")}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email.message}</div>
          )}
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">First Name</label>
            <input
              className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <div className="invalid-feedback">{errors.firstName.message}</div>
            )}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Last Name</label>
            <input
              className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
              {...register("lastName")}
            />
            {errors.lastName && (
              <div className="invalid-feedback">{errors.lastName.message}</div>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Phone (optional)</label>
          <input className="form-control" {...register("phone")} />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            rows={6}
            className={`form-control ${errors.message ? "is-invalid" : ""}`}
            {...register("message")}
          ></textarea>
          {errors.message && (
            <div className="invalid-feedback">{errors.message.message}</div>
          )}
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-success">Send</button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => reset()}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
