"use client";

import useConsultationForm from "@/hooks/useConsultationForm";
import { CallIcon, MailIcon, UserIcon } from "@/utils/icons";
import React from "react";
import { MdArrowOutward } from "react-icons/md";
import CountryCodeOptions from "./CountryCodeOptions";
import FormShield from "@/components/forms/FormShield";

// Hero enquiry form: a vertical card (name, phone, email, button), one field per row at every width.
const fieldBox =
  "flex items-center gap-3 rounded-xl border border-white/25 bg-black/30 px-3.5 h-[52px] text-white transition-colors focus-within:border-white focus-within:bg-black/45";
const inputClass =
  "w-full min-w-0 bg-transparent text-[15px] text-white placeholder:text-white/70 no-spinner focus:outline-none";

const Form = () => {
  const { formData, isSubmitting, handleSubmit, handleChange, errors, setFieldValue } = useConsultationForm({
    includeMessage: false,
    onSubmitSuccess: () => {},
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // digits only
    if (value.length <= (formData.countryCode === "+91" ? 10 : 15)) setFieldValue("phone", value);
  };

  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`hero-${name}-error`} className="mt-1.5 text-[13px] text-[#ffb4a1]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Get a quote"
      className="relative flex flex-col gap-3 rounded-[22px] border border-white/20 bg-white/10 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md"
    >
      <FormShield />
      <div className="mb-1 text-white text-left">
        <p className="text-xl font-semibold">Get a quote</p>
        <p className="mt-1 text-sm text-white/80">Share your details and our team will get back to you.</p>
      </div>

      <div>
        <label className={fieldBox}>
          <span className="sr-only">Full name</span>
          <UserIcon />
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name*"
            required
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "hero-name-error" : undefined}
            className={inputClass}
          />
        </label>
        {errorText("name")}
      </div>

      <div>
        <div className={fieldBox}>
          <span className="shrink-0 text-white">
            <CallIcon />
          </span>
          <select
            id="countryCode"
            name="countryCode"
            value={formData.countryCode}
            onChange={(e) => setFieldValue("countryCode", e.target.value)}
            className="shrink-0 bg-transparent text-[15px] text-white focus:outline-none"
            style={{ inlineSize: `${formData.countryCode.length + 2.5}ch` }}
            aria-label="Country code"
          >
            <CountryCodeOptions value={formData.countryCode} optionClassName="text-black" />
          </select>
          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-white/30" />
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Phone number*"
            aria-label="Phone number"
            required
            value={formData.phone}
            onChange={handlePhoneChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "hero-phone-error" : undefined}
            className={inputClass}
          />
        </div>
        {errorText("phone")}
      </div>

      <div>
        <label className={fieldBox}>
          <span className="sr-only">Email</span>
          <MailIcon />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email address*"
            required
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "hero-email-error" : undefined}
            className={inputClass}
          />
        </label>
        {errorText("email")}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-black transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          "Sending…"
        ) : (
          <>
            Get a Quote!
            <span className="flex aspect-square w-7 items-center justify-center rounded-full bg-black text-white">
              <MdArrowOutward />
            </span>
          </>
        )}
      </button>
    </form>
  );
};

export default Form;
