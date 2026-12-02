"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const items = [
  { title: "Projects", desc: "Ongoing and upcoming residences", href: "/projects" },
  { title: "About", desc: "Our story, team and track record", href: "/about" },
  { title: "Contact", desc: "Book a visit and calculate your EMI", href: "/contact" },
];

export default function ExploreSiteStrip() {
  return (
    <section className="bg-[#FBF8F2] border-b border-[#0A1628]/10 py-7 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] pb-3 mb-4 lg:pb-4 lg:mb-6 border-b border-[#1F3A5F]/20">
          Explore the site
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full items-center justify-between gap-3 px-4 py-3 bg-[#F3EEE4] border border-[#1F3A5F]/20 hover:border-[#B8924A] active:bg-[#B8924A]/15 transition-colors lg:flex-col lg:items-stretch lg:justify-between lg:min-h-[150px] lg:p-4"
              >
                <span className="min-w-0">
                  <span className="block font-serif text-xl leading-tight text-[#0A1628] group-hover:text-[#7A5A22] transition-colors">
                    {item.title}
                  </span>
                  <span className="block mt-0.5 text-xs text-[#0A1628]/70 truncate lg:whitespace-normal">
                    {item.desc}
                  </span>
                </span>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-[#B8924A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:order-first lg:self-end" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
