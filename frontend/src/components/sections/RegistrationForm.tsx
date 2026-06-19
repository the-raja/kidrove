"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, ChevronRight, ChevronLeft, Check, Loader2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

const formSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),
  phone: z
    .string()
    .min(1, { message: "Phone number is required" })
    .regex(/^\d{10}$/, { message: "Phone must be exactly 10 digits" }),
});

type FormData = z.infer<typeof formSchema>;

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
  });

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(["name", "email"]);
    } else if (step === 2) {
      isValid = await trigger("phone");
    }

    if (isValid) {
      setStep((prev) => prev + 1);
      setApiError(null);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
    setApiError(null);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setApiError(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/enquiry";

    try {
      const response = await axios.post(apiUrl, data);
      
      if (response.data.success) {
        setIsSuccess(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#FF5500", "#00E5FF", "#A3E635"],
        });
      } else {
        setApiError(response.data.message || "Failed to submit registration.");
      }
    } catch (err: any) {
      console.error("API submission error:", err);
      const serverMessage = err.response?.data?.message;
      setApiError(serverMessage || "Could not connect to registration server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formValues = getValues();

  return (
    <section id="register" className="relative py-24 px-6 sm:px-8 bg-gradient-to-b from-bg-card/10 to-bg-main border-t border-white/[0.03]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-accent-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        
        {/* Checkout widget */}
        <div className="p-8 sm:p-10 rounded-[32px] bg-white/[0.01] border border-white/[0.04] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form-content"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Heading */}
                <div className="text-center mb-8 space-y-2">
                  <div className="inline-flex px-3 py-1 rounded-full bg-accent-orange/10 border border-accent-orange/20 text-accent-orange font-bold text-[10px] uppercase tracking-wider mb-2">
                    RESERVE YOUR SEAT
                  </div>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    Registration Portal
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-xs mx-auto">
                    Fill out the quick 3-step form to register your child.
                  </p>
                </div>

                {/* Progress Indicators */}
                <div className="flex items-center justify-between mb-10 max-w-xs mx-auto">
                  {[1, 2, 3].map((num) => (
                    <React.Fragment key={num}>
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs border transition-all duration-300 ${
                            step >= num
                              ? "bg-accent-orange text-white border-accent-orange shadow-[0_0_15px_rgba(255,85,0,0.3)]"
                              : "bg-bg-main text-slate-500 border-white/[0.05]"
                          }`}
                        >
                          {step > num ? <Check className="h-4 w-4" /> : num}
                        </div>
                      </div>
                      {num < 3 && (
                        <div
                          className={`h-[1px] flex-grow mx-4 rounded-full transition-all duration-300 ${
                            step > num ? "bg-accent-orange" : "bg-white/[0.04]"
                          }`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  
                  {/* STEP 1: Name and Email */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                          Parent / Child Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            placeholder="Enter full name"
                            {...register("name")}
                            className={`w-full pl-12 pr-4 py-3.5 bg-bg-main border rounded-2xl text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-accent-orange transition-all duration-300 ${
                              errors.name ? "border-red-500/50 focus:ring-red-500" : "border-white/[0.04]"
                            }`}
                          />
                        </div>
                        {errors.name && (
                          <span className="text-xs text-red-500 font-semibold block pl-2">
                            {errors.name.message}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="email"
                            placeholder="parent@example.com"
                            {...register("email")}
                            className={`w-full pl-12 pr-4 py-3.5 bg-bg-main border rounded-2xl text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-accent-orange transition-all duration-300 ${
                              errors.email ? "border-red-500/50 focus:ring-red-500" : "border-white/[0.04]"
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <span className="text-xs text-red-500 font-semibold block pl-2">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Phone */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                          Phone Number (10 Digits)
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="tel"
                            maxLength={10}
                            placeholder="9876543210"
                            {...register("phone")}
                            className={`w-full pl-12 pr-4 py-3.5 bg-bg-main border rounded-2xl text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-accent-orange transition-all duration-300 ${
                              errors.phone ? "border-red-500/50 focus:ring-red-500" : "border-white/[0.04]"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] text-text-muted pl-2 block">We will use this to send batch details and class instructions.</span>
                        {errors.phone && (
                          <span className="text-xs text-red-500 font-semibold block pl-2">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Summary details */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="rounded-2xl bg-bg-main border border-white/[0.04] p-5 space-y-4">
                        <div className="flex items-center space-x-3.5">
                          <div className="w-8 h-8 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange">
                            <User className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider block">Full Name</span>
                            <p className="text-xs sm:text-sm font-bold text-white leading-tight mt-0.5">{formValues.name}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3.5">
                          <div className="w-8 h-8 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                            <Mail className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider block">Email Address</span>
                            <p className="text-xs sm:text-sm font-bold text-white leading-tight mt-0.5">{formValues.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3.5">
                          <div className="w-8 h-8 rounded-xl bg-accent-lime/10 flex items-center justify-center text-accent-lime">
                            <Phone className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider block">Phone Number</span>
                            <p className="text-xs sm:text-sm font-bold text-white leading-tight mt-0.5">{formValues.phone}</p>
                          </div>
                        </div>
                      </div>

                      {apiError && (
                        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-500 text-xs font-semibold text-center leading-normal">
                          {apiError}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Buttons Navigation */}
                  <div className="flex items-center justify-between pt-4 gap-4">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-5 py-3 rounded-xl text-xs font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-200 flex items-center"
                      >
                        <ChevronLeft className="mr-1.5 h-4 w-4" />
                        Back
                      </button>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="ml-auto px-5 py-3 rounded-xl text-xs font-bold bg-white text-bg-main hover:bg-slate-100 transition-all duration-200 flex items-center"
                      >
                        Next
                        <ChevronRight className="ml-1.5 h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="ml-auto w-full px-5 py-3.5 rounded-xl text-xs font-bold bg-accent-lime text-bg-main hover:bg-slate-200 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin mr-2 h-4 w-4" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Registration
                            <Check className="ml-1.5 h-4 w-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                </form>
              </motion.div>
            ) : (
              // Success Screen Receipt
              <motion.div
                key="success-content"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-16 h-16 bg-accent-lime/10 border border-accent-lime/20 text-accent-lime rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Check className="h-8 w-8 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    🎉 Registration Successful
                  </h3>
                  <p className="text-accent-blue text-xs sm:text-sm font-bold flex items-center justify-center space-x-1.5">
                    <Sparkles className="h-4 w-4 animate-pulse" />
                    <span>Welcome to AI & Robotics Summer Workshop</span>
                  </p>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                  Our team will contact you shortly via email and WhatsApp with your confirmation receipt and preparation checklist.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
