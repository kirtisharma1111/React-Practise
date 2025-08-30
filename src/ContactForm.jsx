import React from "react";
import { useForm } from "react-hook-form";

function ContactForm() {
  // react-hook-form ka hook
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Submit handler
  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    alert(`Form Submitted!\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`);
  };

  return (
    <div style={{ maxWidth: "450px", margin: "20px auto" }}>
      <h2>Contact Form (React Hook Form)</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name Input */}
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            {...register("name", { required: "Name is required" })} // validation rule
            style={{ width: "100%", padding: "8px" }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
        </div>

        {/* Email Input */}
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // simple regex for email
                message: "Enter a valid email address",
              },
            })}
            style={{ width: "100%", padding: "8px" }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
        </div>

        {/* Message Input */}
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 50,
                message: "Message must be at least 50 characters long",
              },
            })}
            style={{ width: "100%", padding: "8px", minHeight: "100px" }}
          />
          {errors.message && <p style={{ color: "red" }}>{errors.message.message}</p>}
        </div>

        {/* Submit Button */}
        <button type="submit" style={{ padding: "10px 20px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
