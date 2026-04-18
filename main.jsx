import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, ChevronDown, Loader2 } from "lucide-react";

const colleges = ["KIIT"];
const years = ["First", "Second", "Third", "Fourth"];
const paymentRanges = ["500-600", "1000-1200", "2000+"];

const initialForm = {
  name: "",
  phone: "",
  collegeName: "KIIT",
  year: "",
  collegeEmail: "",
  personalEmail: "",
  reason: "",
  willPay: "",
  howMuchPay: "",
};

export default function DesignBootcampForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const scriptUrl = useMemo(
    () => "https://script.google.com/macros/s/AKfycbzOTv9rBBHr4KJpQUamziibkd9lAvWHg_kvmbbwPHTXIdGNwz0smn1KtFJBhT5Nr__t0g/exec",
    []
  );

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!form.collegeName) nextErrors.collegeName = "Select a college";
    if (!form.year) nextErrors.year = "Select your year";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.collegeEmail.trim())) {
      nextErrors.collegeEmail = "Enter a valid college email";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.personalEmail.trim())) {
      nextErrors.personalEmail = "Enter a valid personal email";
    }
    if (!form.reason.trim()) nextErrors.reason = "Please share your reason";
    if (!form.willPay) nextErrors.willPay = "Please choose an option";
    if (form.willPay === "Yes" && !form.howMuchPay) {
      nextErrors.howMuchPay = "Select a payment range";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        ...form,
        submittedAt: new Date().toISOString(),
      };

      const response = await fetch(scriptUrl, {
        method: "POST",
        mode: "cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || data.result !== "success") {
        throw new Error(data.message || "Submission failed");
      }

      setForm(initialForm);
      setShowSuccess(true);
    } catch (error) {
      alert(error.message || "Something went wrong while submitting the form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070b] text-white relative overflow-hidden px-4 py-10 md:px-8">
      <div className="absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="rounded-[32px] border border-white/12 bg-white/8 backdrop-blur-2xl shadow-2xl shadow-black/40 overflow-hidden"
        >
          <div className="border-b border-white/10 bg-white/5 px-6 py-5 md:px-8">
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">
              Momentum
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
              Apply to join Momentum Bootcamp
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65 md:text-base">
              A modern application form by Momentum, built with a dark glass aesthetic inspired by premium Apple-like UI patterns.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 p-6 md:grid-cols-2 md:gap-6 md:p-8">
            <Field label="Full Name" error={errors.name}>
              <Input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter your name"
              />
            </Field>

            <Field label="Phone Number" error={errors.phone}>
              <Input
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit number"
                maxLength={10}
              />
            </Field>

            <Field label="College Name" error={errors.collegeName}>
              <Select
                value={form.collegeName}
                onChange={(e) => updateField("collegeName", e.target.value)}
                options={colleges}
                placeholder="Select your college"
              />
            </Field>

            <Field label="Year" error={errors.year}>
              <Select
                value={form.year}
                onChange={(e) => updateField("year", e.target.value)}
                options={years}
                placeholder="Choose your year"
              />
            </Field>

            <Field label="College Email ID" error={errors.collegeEmail}>
              <Input
                type="email"
                value={form.collegeEmail}
                onChange={(e) => updateField("collegeEmail", e.target.value)}
                placeholder="name@kiit.ac.in"
              />
            </Field>

            <Field label="Personal Email ID" error={errors.personalEmail}>
              <Input
                type="email"
                value={form.personalEmail}
                onChange={(e) => updateField("personalEmail", e.target.value)}
                placeholder="name@gmail.com"
              />
            </Field>

            <Field label="Why do you want to study design?" error={errors.reason} className="md:col-span-2">
              <TextArea
                value={form.reason}
                onChange={(e) => updateField("reason", e.target.value)}
                placeholder="Tell us what motivates you..."
              />
            </Field>

            <Field label="Will you pay for the bootcamp?" error={errors.willPay} className="md:col-span-2">
              <div className="grid grid-cols-2 gap-3">
                {['Yes', 'No'].map((option) => {
                  const active = form.willPay === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        updateField("willPay", option);
                        if (option === "No") updateField("howMuchPay", "");
                      }}
                      className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                        active
                          ? "border-white/30 bg-white/20 text-white"
                          : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </Field>

            <AnimatePresence>
              {form.willPay === "Yes" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="md:col-span-2"
                >
                  <Field label="How much will you pay?" error={errors.howMuchPay}>
                    <Select
                      value={form.howMuchPay}
                      onChange={(e) => updateField("howMuchPay", e.target.value)}
                      options={paymentRanges}
                      placeholder="Choose a range"
                    />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="md:col-span-2 flex items-center justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white text-sm font-semibold text-black px-6 py-3.5 transition hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              className="w-full max-w-md rounded-[28px] border border-white/12 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Submitted successfully</h2>
                    <p className="mt-1 text-sm text-white/70">
                      Your response is submitted successfully and our team will connect with you for further process.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSuccess(false)}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowSuccess(false)}
                  className="rounded-full border border-white/15 bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.01]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, children, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-medium text-white/80">{label}</label>
      {children}
      {error ? <p className="mt-2 text-xs text-red-300">{error}</p> : null}
    </div>
  );
}

function Input({ type = "text", ...props }) {
  return (
    <input
      type={type}
      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/35 backdrop-blur-xl transition focus:border-white/25 focus:bg-white/10"
      {...props}
    />
  );
}

function TextArea(props) {
  return (
    <textarea
      rows={5}
      className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/35 backdrop-blur-xl transition focus:border-white/25 focus:bg-white/10"
      {...props}
    />
  );
}

function Select({ options, placeholder, ...props }) {
  return (
    <div className="relative">
      <select
        className="w-full appearance-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 pr-11 text-sm text-white outline-none backdrop-blur-xl transition focus:border-white/25 focus:bg-white/10"
        {...props}
      >
        <option value="" className="bg-[#0b0d12] text-white/60">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-[#0b0d12] text-white">
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
    </div>
  );
}
