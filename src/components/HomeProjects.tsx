"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { projects } from "@/lib/projects";
import type { Project } from "@/lib/types";

const GROUPS: { status: Project["status"]; title: string; note: string }[] = [
  { status: "Ongoing", title: "Under construction", note: "Homes rising now" },
  { status: "Upcoming", title: "Launching soon", note: "Be the first to know" },
  { status: "Completed", title: "Delivered", note: "Keys handed over" },
];

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#0A1628]/50">{label}</span>
      <span className="block mt-1 text-sm text-[#0A1628]">{value}</span>
    </div>
  );
}

/**
 * The ONLY place on the home page that lists projects.
 * The first project is shown large (flagship); every card opens that
 * project's own page, which holds photos, floor plans, flats, price, location.
 */
export default function HomeProjects() {
  const flagship = projects.find((p) => p.status === "Ongoing") ?? projects[0];

  return (
    <section id="projects" className="scroll-mt-20 relative bg-[#F3EEE4] py-8 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-5xl">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A5A22]">
            <span className="w-12 h-px bg-[#B8924A]" />
            Our portfolio
          </div>
          <h2 className="mt-3 lg:mt-5 font-serif text-[30px] sm:text-4xl lg:text-5xl leading-[1.08] text-[#0A1628]">
            Residences designed for{" "}
            <span className="italic font-light text-[#7A5A22]">the way you live</span>
          </h2>
          <p className="hidden sm:block mt-5 text-base sm:text-lg font-light text-[#0A1628]/70 max-w-2xl">
            Open any project to see its photos, floor plans, available flats, price and location, all on one page.
          </p>
        </div>

        {/* Flagship */}
        {flagship && (
          <Link
            href={`/projects/${flagship.id}`}
            className="group mt-5 lg:mt-16 grid lg:grid-cols-12 bg-[#0A1628] text-[#F3EEE4] overflow-hidden"
          >
            <div className="relative lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[400px] overflow-hidden">
              <Image
                src={flagship.images[0]}
                alt={flagship.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 lg:top-5 lg:left-5 px-2.5 py-1 lg:px-3 lg:py-1.5 bg-[#B8924A] text-[#0A1628] font-mono text-[11px] tracking-[0.18em] uppercase font-bold">
                Flagship
              </span>
            </div>
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
              <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#D4AF67]">
                {flagship.status} &middot; {flagship.city}
              </span>
              <h3 className="mt-2.5 lg:mt-4 font-serif text-[28px] sm:text-5xl leading-[1.05]">{flagship.name}</h3>
              <p className="mt-2 lg:mt-4 italic font-light text-base lg:text-lg text-[#D4AF67]">{flagship.tagline}</p>
              <p className="hidden sm:block mt-5 text-[15px] leading-relaxed font-light text-[#F3EEE4]/75 line-clamp-3">
                {flagship.shortDescription}
              </p>
              <div className="mt-4 lg:mt-8 pt-4 lg:pt-6 border-t border-[#F3EEE4]/15 grid grid-cols-2 gap-4 lg:gap-6">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#F3EEE4]/50">Starting from</span>
                  <span className="block mt-1 font-serif text-lg sm:text-2xl lg:text-3xl whitespace-nowrap text-[#D4AF67]">{flagship.price}</span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#F3EEE4]/50">Configurations</span>
                  <span className="block mt-1 text-base lg:text-lg">{flagship.bhkOptions}</span>
                </div>
              </div>
              <span className="mt-4 lg:mt-8 inline-flex items-center gap-2 self-start border-b border-[#D4AF67] pb-1 text-sm tracking-[0.16em] uppercase group-hover:gap-4 transition-all">
                View full details <ArrowUpRight className="w-4 h-4 text-[#D4AF67]" />
              </span>
            </div>
          </Link>
        )}

        {/* The rest, grouped */}
        <div className="mt-8 lg:mt-16 space-y-10 lg:space-y-14">
          {GROUPS.map(({ status, title, note }) => {
            const list = projects.filter((p) => p.status === status && p.id !== flagship?.id);
            if (!list.length) return null;
            return (
              <div key={status}>
                <div className="flex items-end justify-between gap-4 pb-3 mb-6 lg:pb-4 lg:mb-8 border-b border-[#1F3A5F]/20">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628]">{title}</h3>
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7A5A22]">{note}</span>
                </div>
                <ul className={`grid gap-x-6 gap-y-7 lg:gap-y-10 sm:grid-cols-2 ${list.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                  {list.map((p, i) => (
                    <li key={p.id}>
                      <Link href={`/projects/${p.id}`} className="group block">
                        <div className="relative aspect-[16/9] sm:aspect-[16/10] overflow-hidden bg-[#0A1628]">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 lg:top-4 lg:left-4 font-serif text-2xl lg:text-3xl text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.7)]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="absolute bottom-3 left-3 right-3 lg:bottom-4 lg:left-4 lg:right-4 flex items-center gap-1.5 text-xs text-[#F3EEE4]/90">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#D4AF67]" />
                            <span className="truncate">{p.location}</span>
                          </span>
                        </div>
                        <div className="pt-4 lg:pt-5">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-serif text-xl lg:text-2xl leading-snug text-[#0A1628] group-hover:text-[#7A5A22] transition-colors">
                              {p.name}
                            </h4>
                            <ArrowUpRight className="w-5 h-5 mt-1.5 shrink-0 text-[#B8924A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                          <div className="mt-3 pt-3 lg:mt-4 lg:pt-4 border-t border-[#1F3A5F]/20 grid grid-cols-2 gap-4">
                            <Meta label="Configurations" value={p.bhkOptions} />
                            <Meta label="From" value={p.price} />
                          </div>
                          <span className="block mt-3.5 lg:mt-4 h-px w-full bg-[#1F3A5F]/15 relative overflow-hidden">
                            <span className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[#B8924A] transition-all duration-700" />
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#0A1628] text-[#0A1628] text-sm tracking-[0.16em] uppercase hover:bg-[#0A1628] hover:text-[#F3EEE4] transition-colors"
          >
            <span className="sm:hidden">View all projects</span>
            <span className="hidden sm:inline">Filter &amp; compare all projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
