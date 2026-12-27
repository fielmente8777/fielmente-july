"use client";
import { countries } from "@/utils/countryCode";
import CountryCodeOptions from "@/components/forms/CountryCodeOptions";
import FormShield from "@/components/forms/FormShield";
import { submitLead } from "@/lib/submitLead";
import { phoneError } from "@/lib/leadGuard";
import { useOnVisitorCountry } from "@/hooks/useVisitorCountry";
import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";

const OtaForm = () => {
  // When the form appeared: forms sent within a few seconds are bots (checked by /api/lead).
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const router = useRouter();
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    userMessage: "",
    userPhone: "",
  });
  const [countryCode, setCountryCode] = useState("+91");
  // Start with the visitor's own country code, unless they have already picked another one.
  const pickedCode = useRef(false);
  const visitorCountry = useOnVisitorCountry(({ code }) => {
    if (!pickedCode.current) setCountryCode(code);
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user types
    if (name === "userEmail" && errors.email) {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
    if (name === "userPhone" && errors.phone) {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= (countryCode === "+91" ? 10 : 15)) {
      setFormData((prev) => ({ ...prev, userPhone: value }));
      setErrors((prev) => ({
        ...prev,
        phone: phoneError(countryCode, value) ?? "",
      }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { ...errors };

    if (!emailRegex.test(formData.userEmail)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    const phoneProblem = phoneError(countryCode, formData.userPhone);
    if (phoneProblem) {
      newErrors.phone = phoneProblem;
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Goes through /api/lead, which drops bot submissions before they reach the CRM.
      const result = await submitLead({
        form: e.currentTarget,
        startedAt: startedAt.current,
        name: formData.userName,
        email: formData.userEmail,
        countryCode: countryCode,
        phone: formData.userPhone,
        description: formData.userMessage ? `Message: ${formData.userMessage}` : "",
      });
      const data = { Status: result.ok, message: result.message };
      console.log("API Response:", data);
      if (data.Status){
      // if (data.success) {
        // Reset form
        setFormData({
          userName: "",
          userEmail: "",
          userMessage: "",
          userPhone: "",
        });
        setCountryCode(visitorCountry?.code ?? "+91");
        window.open("/thank-you/", "_blank");
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formFields = [
    {
      id: "userName",
      type: "text",
      placeholder: "Your Name*",
      value: formData.userName,
      onChange: handleChange,
    },
    {
      id: "phone",
      customContent: (
        <div className="flex gap-2 w-full text-lg divide-x divide-[#D7D7D7]">
          <select
            value={countryCode}
            onChange={(e) => {
              pickedCode.current = true;
              setCountryCode(e.target.value);
            }}
            className="bg-transparent ps-2 w-fit text-[#333333] focus:outline-none"
            style={{ inlineSize: `${countryCode.length + 6.5}ch` }}
            aria-label="Country Code"
          >
            <CountryCodeOptions value={countryCode} optionClassName="text-black bg-gray-100 p-0" />
          </select>
          <input
            type="tel"
            id="userPhone"
            name="userPhone"
            max={"9999999999"}
            placeholder="Your Phone*"
            value={formData.userPhone}
            onChange={handlePhoneChange}
            className="w-full bg-transparent py-4 px-2 placeholder:text-black-primary text-black no-spinner focus:outline-none"
          />
        </div>
      ),
    },
    {
      id: "userEmail",
      type: "email",
      placeholder: "Your Email*",
      value: formData.userEmail,
      onChange: handleChange,
    },
    {
      id: "userMessage",
      type: "textarea",
      placeholder: "Your Message*",
      value: formData.userMessage,
      onChange: handleChange,
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 max-md:p-4 px-4 py-6  rounded-xl w-full bg-[#FFFFFF]"
      noValidate
    >
      <FormShield />
      <p className="text-2xl  font-semibold text-primary2">
        Get A Consultation!
      </p>

      {formFields.map((field) => (
        <div key={field.id} className="flex flex-col gap-1">
          <div className="flex gap-2 text-gray-700 border bg-white border-[#D7D7D7] rounded-lg">
            {field.customContent ? (
              field.customContent
            ) : field.type === "textarea" ? (
              <textarea
                id={field.id}
                name={field.id}
                value={field.value}
                onChange={field.onChange}
                placeholder={field.placeholder}
                required
                rows={3}
                className="w-full bg-transparent no-spinner p-4 resize-none focus:outline-none rounded-md valid:outline-blue-primary invalid:outline-Saffron-primary"
              />
            ) : (
              <input
                id={field.id}
                type={field.type}
                name={field.id}
                value={field.value}
                onChange={field.onChange}
                placeholder={field.placeholder}
                required
                className="w-full bg-transparent no-spinner p-4 focus:outline-none rounded-md valid:outline-blue-primary invalid:outline-Saffron-primary"
              />
            )}
          </div>
          {errors[field.id as keyof typeof errors] && (
            <p className="text-sm text-red-500 mt-2">
              {errors[field.id as keyof typeof errors]}
            </p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full text-center bg-[#f26633] text-white justify-center border-orange-primary text-xl px-8 py-2 font-semibold rounded-md hover:bg-white hover:text-orange-primary duration-300 active:scale-75 hover:scale-105 border border-blue-primary disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default OtaForm;
