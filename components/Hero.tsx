"use client";

import Link from "next/link";
import React from "react";
import { Leaf, HeartPulse, Activity, Stethoscope } from "lucide-react";


export default function DiseaseCarousel() {

  const careItems = [
  {
    label: "Ayurvedic Care",
    title: "Ayurveda",
    desc: "Traditional Ayurvedic care focused on balance, wellness and root-cause management.",
    icon: Leaf,
    color: "#831843",
    bg: "#FDF2F8",
  },
  {
    label: "Individual Care",
    title: "Personalized Care",
    desc: "Treatment plans thoughtfully tailored to your individual health needs and goals.",
    icon: HeartPulse,
    color: "#831843",
    bg: "#FDF2F8",
  },
  {
    label: "Integrated Care",
    title: "Integrated Healthcare",
    desc: "Ayurvedic and modern approaches brought together under professional doctor guidance.",
    icon: Activity,
    color: "#B45309",
    bg: "#FFFBEB",
  },
  {
    label: "Medical Care",
    title: "Modern Medicine",
    desc: "Modern medical guidance supporting appropriate diagnosis and comprehensive care.",
    icon: Stethoscope,
    color: "#047857",
    bg: "#ECFDF5",
  },
];

  return (
    <section className="relative overflow-hidden bg-[#FDF2F8]">

      {/* Soft decorative background */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#831843]/5 blur-3xl" />
      <div className="absolute -bottom-40 right-0 w-96 h-96 rounded-full bg-[#047857]/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-2 sm:px-8 lg:px-5">

        <div className="min-h-[200px] lg:min-h-[200px] grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">

          {/* =====================================================
              Left CONTENT
          ====================================================== */}

          <div className="lg:col-span-12 py-20 lg:py-16 z-10">

            {/* Small badge */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#047857]" />

              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#047857]">
                Suman Arogya
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-black leading-[1.05] tracking-tight text-[#1F2937]">
              Complete Care.

              <span className="block text-[#831843]">
                Root Cause Treatment.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-[#4B5563]">
              Personalized healthcare combining the wisdom of{" "}
              <strong className="text-[#047857]">
                Ayurveda
              </strong>{" "}
              with the precision of{" "}
              <strong className="text-[#831843]">
                modern medicine
              </strong>{" "}
              for comprehensive care and long-term wellness.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">

              <Link
                href="/consultation"
                className="inline-flex items-center justify-center rounded-xl bg-[#831843] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#831843]/20 transition-all duration-300 hover:bg-[#9D174D] hover:-translate-y-0.5"
              >
                Book a Consultation
                <span className="ml-2">→</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border-2 border-[#047857] bg-white px-6 py-3.5 text-sm font-bold text-[#047857] transition-all duration-300 hover:bg-[#047857] hover:text-white"
              >
                Explore Treatments
              </Link>

            </div>

            {/* Mini trust line */}
            <div className="mt-6 flex items-center gap-3">

              <div className="flex -space-x-2">
                <span className="h-7 w-7 rounded-full bg-[#831843] border-2 border-white" />
                <span className="h-7 w-7 rounded-full bg-[#047857] border-2 border-white" />
                <span className="h-7 w-7 rounded-full bg-[#F59E0B] border-2 border-white" />
              </div>

              <p className="text-xs sm:text-sm text-[#4B5563]">
                Compassionate care with a personalized approach
              </p>

            </div>

          </div>


      </div>
</div>

  {/* =====================================================
    BOTTOM SERVICE STRIP
====================================================== */}

<section className="relative bg-[#FAFAF9] py-12 sm:py-16 lg:py-20">
  <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">

    <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

      {careItems.map(
        ({ label, title, desc, icon: Icon, color, bg }) => (
          <div
            key={title}
            className="
              group relative overflow-hidden
              flex items-center gap-4
              rounded-2xl bg-white
              px-6 py-7 sm:px-7 sm:py-8
              text-left
              shadow-[0_1px_4px_rgba(0,0,0,0.05)]
              ring-1 ring-gray-100
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]
              hover:ring-gray-200
            "
          >

            {/* Vertical accent strip attached strictly to the left border */}
            <div
              className="
                absolute left-0 top-0 bottom-0
                w-[3px]
                opacity-80
                transition-all duration-300
                group-hover:opacity-100 group-hover:w-[4px]
              "
              style={{ backgroundColor: color }}
            />

            {/* Small circular Icon aligned to the vertical center of the text block */}
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full
                transition-all duration-300
                group-hover:scale-110
              "
              style={{ backgroundColor: bg }}
            >
              <Icon
                size={20}
                color={color}
                strokeWidth={1.7}
              />
            </div>

            {/* Text Content Block */}
            <div className="min-w-0 flex-1">

              {/* Label */}
              <p
                className="
                  text-[9px] sm:text-[10px]
                  font-bold uppercase
                  tracking-[0.16em]
                "
                style={{ color }}
              >
                {label}
              </p>

              {/* Title */}
              <h3
                className="
                  mt-1
                  text-[14px] sm:text-[16px] lg:text-[17px]
                  font-semibold
                  leading-snug
                  text-[#172033]
                "
              >
                {title}
              </h3>

              {/* Accent bar */}
              <div
                className="
                  mt-2
                  h-[2px] w-7
                  rounded-full
                  transition-all duration-300
                  group-hover:w-10
                "
                style={{ backgroundColor: color }}
              />

              {/* Description */}
              <p
                className="
                  mt-2
                  text-[11px] sm:text-[12px]
                  leading-5
                  text-gray-500
                "
              >
                {desc}
              </p>

            </div>

          </div>
        )
      )}

    </div>
  </div>
</section>

      {/* =====================================================
          FLOATING WHATSAPP BUTTON — DESKTOP
      ====================================================== */}

      <a
        href="https://wa.me/918700693622?text=Hello%20Suman%20Arogya%2C%20I%20would%20like%20to%20book%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Suman Arogya on WhatsApp"
        className="
          fixed
          right-5
          top-1/1
          -translate-y-1/1
          z-50
          hidden
          sm:flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-[#25D366]
          text-white
          shadow-xl
          shadow-green-900/20
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-2xl
        "
      >

        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.55 0 .23 5.32.23 11.85c0 2.09.55 4.13 1.59 5.93L.13 24l6.36-1.67a11.86 11.86 0 0 0 5.59 1.42h.01c6.53 0 11.85-5.32 11.85-11.85 0-3.17-1.23-6.15-3.42-8.42ZM12.09 21.75h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.99 2.9 9.84 9.84 0 0 1 2.89 7c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>

        {/* Notification Dot */}
        <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-white" />

      </a>


      {/* =====================================================
          FLOATING WHATSAPP BUTTON — MOBILE
      ====================================================== */}

      <a
        href="https://wa.me/918700693622?text=Hello%20Suman%20Arogya%2C%20I%20would%20like%20to%20book%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Suman Arogya on WhatsApp"
        className="
          fixed
          right-4
          bottom-5
          z-50
          flex
          sm:hidden
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-[#25D366]
          text-white
          shadow-xl
          shadow-green-900/20
          transition-all
          duration-300
          active:scale-95
        "
      >

        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.55 0 .23 5.32.23 11.85c0 2.09.55 4.13 1.59 5.93L.13 24l6.36-1.67a11.86 11.86 0 0 0 5.59 1.42h.01c6.53 0 11.85-5.32 11.85-11.85 0-3.17-1.23-6.15-3.42-8.42ZM12.09 21.75h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.99 2.9 9.84 9.84 0 0 1 2.89 7c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>

        {/* Notification Dot */}
        <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#831843] border-2 border-white" />

      </a>

    </section>
  );
}