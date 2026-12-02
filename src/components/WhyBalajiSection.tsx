"use client";

import React from "react";
import Reveal from "@/components/Reveal";
import GoldLine from "@/components/GoldLine";
import { site } from "@/lib/site";

export default function WhyBalajiSection() {
  const points = site.whyChooseUs.slice(0, 4);

  return (
    <section
      id="about"
      className="relative bg-[#F3EEE4] py-12 text-[#0A1628] lg:py-16"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-20 lg:px-16">
        {/* Left: sticky heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="font-sans text-sm uppercase tracking-[0.18em] text-[#7A5A22]">
              Why {site.companyName}
            </p>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="mt-5 font-serif text-5xl font-normal leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-5xl"
            >
              Four things <br />
              <span className="italic font-light text-[#7A5A22]">we never compromise on.</span>
            </Reveal>
            <GoldLine delay={0.3} className="mt-5" />
            <p className="mt-8 max-w-sm font-sans text-lg leading-relaxed text-[#0A1628]/70">
              We reject cosmetic plaster and superficial veneer. Every development is built to
              last for generations.
            </p>
          </div>
        </div>

        {/* Right: staggered, uneven rows instead of equal cards */}
        <ol className="lg:col-span-7">
          {points.map((pt, i) => (
            <li
              key={pt.code ?? i}
              className={`group border-t border-[#0A1628]/15 py-6 last:border-b lg:py-8 ${i % 2 === 1 ? "lg:pl-20" : ""
                }`}
            >
              <div className="flex items-start gap-6 sm:gap-10">
                <span
                  className="font-serif text-6xl font-light leading-none text-transparent transition-colors duration-500 group-hover:text-[#B8924A] sm:text-6xl lg:text-6xl"
                  style={{ WebkitTextStroke: "1px #B8924A" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    className={`font-serif font-normal leading-tight ${i === 0 ? "text-4xl lg:text-5xl" : "text-3xl lg:text-4xl"
                      }`}
                  >
                    {pt.title}
                  </h3>
                  <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#0A1628]/70 lg:text-lg">
                    {pt.description}
                  </p>
                  <p className="mt-5 inline-block border-b border-[#B8924A] pb-1 font-sans text-sm tracking-wide text-[#7A5A22]">
                    {pt.metric}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}