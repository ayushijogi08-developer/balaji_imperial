"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { Calculator, MessageSquare, RefreshCw, Percent, IndianRupee, Clock } from "lucide-react";
import { getWhatsAppUrl, site } from "@/lib/site";

interface HomeLoanCalculatorProps {
  compact?: boolean;
  className?: string;
  initialAmount?: number;
  initialRate?: number;
  initialTenure?: number;
}

// Indian currency formatter: ₹ 1,23,456
function formatINR(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

// Format numbers in Lakhs & Crores for sliders
function formatAmountLabel(val: number): string {
  if (val >= 10000000) {
    const cr = (val / 10000000).toFixed(2).replace(/\.00$/, "");
    return `₹${cr} Cr`;
  }
  const lakh = (val / 100000).toFixed(1).replace(/\.0$/, "");
  return `₹${lakh} L`;
}

// Smooth animated number hook
function useAnimatedNumber(target: number, duration: number = 400): number {
  const [displayValue, setDisplayValue] = useState(target);
  const currentValRef = useRef(target);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = currentValRef.current;
    const difference = target - startValue;

    if (difference === 0) return;

    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startValue + difference * easeProgress);
      currentValRef.current = nextVal;
      setDisplayValue(nextVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [target, duration]);

  return displayValue;
}

export default function HomeLoanCalculator({
  compact = false,
  className = "",
  initialAmount = 7500000,
  initialRate = 8.5,
  initialTenure = 20,
}: HomeLoanCalculatorProps) {
  const [amount, setAmount] = useState<number>(initialAmount);
  const [rate, setRate] = useState<number>(initialRate);
  const [tenureYears, setTenureYears] = useState<number>(initialTenure);

  // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const { monthlyEmi, totalInterest, totalPayment, principalRatio } = useMemo(() => {
    const P = amount;
    const annualRate = rate;
    const monthlyRate = annualRate / 12 / 100;
    const months = tenureYears * 12;

    if (monthlyRate === 0) {
      const emi = P / months;
      return {
        monthlyEmi: Math.round(emi),
        totalInterest: 0,
        totalPayment: Math.round(P),
        principalRatio: 100,
      };
    }

    const compound = Math.pow(1 + monthlyRate, months);
    const emi = (P * monthlyRate * compound) / (compound - 1);
    const total = emi * months;
    const interest = total - P;
    const ratio = Math.round((P / total) * 100);

    return {
      monthlyEmi: Math.round(emi),
      totalInterest: Math.round(interest),
      totalPayment: Math.round(total),
      principalRatio: ratio,
    };
  }, [amount, rate, tenureYears]);

  // Smooth animated output numbers
  const animatedMonthlyEmi = useAnimatedNumber(monthlyEmi);
  const animatedTotalInterest = useAnimatedNumber(totalInterest);
  const animatedTotalPayment = useAnimatedNumber(totalPayment);

  const handleWhatsAppWithQuote = () => {
    const msg = `Hello ${site.companyName},\n\nI calculated a Home Loan EMI on your website:\n• Loan Amount: ${formatINR(amount)}\n• Interest Rate: ${rate}% p.a.\n• Tenure: ${tenureYears} Years\n• Estimated Monthly EMI: ${formatINR(monthlyEmi)}\n\nPlease tell me which banks you work with for home loans and what documents I need.`;
    window.open(getWhatsAppUrl(msg), "_blank");
  };

  const handleReset = () => {
    setAmount(initialAmount);
    setRate(initialRate);
    setTenureYears(initialTenure);
  };

  return (
    <div
      className={`border border-[#1F3A5F]/30 bg-[#F3EEE4]/95 text-[#0A1628] backdrop-blur-md relative overflow-hidden ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      } ${className}`}
      data-cursor="CALC"
    >
      {/* CAD Decorative Corner Crosses */}
      <div className="hidden absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
      <div className="hidden absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
      <div className="hidden absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
      <div className="hidden absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-[#1F3A5F]/25 pb-4 mb-6">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-none border border-[#B8924A]/60 bg-[#B8924A]/10 flex items-center justify-center text-[#7A5A22]">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <span className="font-mono text-xs tracking-[0.16em] text-[#7A5A22] uppercase block font-semibold">
              LOAN ESTIMATE
            </span>
            <h3 className="font-serif text-lg sm:text-xl text-[#0A1628] font-medium leading-tight">
              Home Loan EMI Calculator
            </h3>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="text-[#0A1628]/50 hover:text-[#B8924A] transition-colors p-1"
          title="Reset to Defaults"
          aria-label="Reset Calculator"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Sliders Grid */}
      <div className="space-y-6">
        {/* 1. Loan Amount Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#7A5A22]" />
              Loan Amount
            </span>
            <span className="font-mono font-bold text-sm sm:text-base text-[#7A5A22]">
              {formatINR(amount)}
            </span>
          </div>

          <input
            type="range"
            min={1000000}
            max={50000000}
            step={250000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-1.5 bg-[#1F3A5F]/60 rounded-none appearance-none cursor-pointer accent-[#B8924A]"
            aria-label="Loan Amount Slider"
          />

          {/* Quick preset buttons */}
          <div className="flex items-center justify-between text-xs font-mono text-[#0A1628]/50 pt-1">
            <span className="hidden sm:inline">₹10 L</span>
            <div className="flex w-full sm:w-auto gap-1.5">
              {[4000000, 7500000, 12500000, 25000000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`flex-1 sm:flex-none px-1.5 py-1.5 sm:py-0.5 border text-xs text-center whitespace-nowrap transition-colors ${
                    amount === preset
                      ? "border-[#B8924A] text-[#7A5A22] bg-[#B8924A]/10 font-bold"
                      : "border-[#1F3A5F]/25 hover:border-[#B8924A]/60 text-[#0A1628]/60"
                  }`}
                >
                  {formatAmountLabel(preset)}
                </button>
              ))}
            </div>
            <span className="hidden sm:inline">₹5 Cr</span>
          </div>
        </div>

        {/* 2. Interest Rate Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-[#7A5A22]" />
              Interest Rate (p.a.)
            </span>
            <span className="font-mono font-bold text-sm sm:text-base text-[#7A5A22]">
              {rate.toFixed(2)}%
            </span>
          </div>

          <input
            type="range"
            min={6.5}
            max={14.0}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-1.5 bg-[#1F3A5F]/60 rounded-none appearance-none cursor-pointer accent-[#B8924A]"
            aria-label="Interest Rate Slider"
          />

          <div className="flex items-center justify-between text-xs font-mono text-[#0A1628]/50 pt-1">
            <span className="hidden sm:inline">6.5%</span>
            <div className="flex w-full sm:w-auto gap-1.5">
              {[7.5, 8.25, 8.5, 9.0].map((pRate) => (
                <button
                  key={pRate}
                  type="button"
                  onClick={() => setRate(pRate)}
                  className={`flex-1 sm:flex-none px-1.5 py-1.5 sm:py-0.5 border text-xs text-center whitespace-nowrap transition-colors ${
                    Math.abs(rate - pRate) < 0.01
                      ? "border-[#B8924A] text-[#7A5A22] bg-[#B8924A]/10 font-bold"
                      : "border-[#1F3A5F]/25 hover:border-[#B8924A]/60 text-[#0A1628]/60"
                  }`}
                >
                  {pRate}%
                </button>
              ))}
            </div>
            <span className="hidden sm:inline">14.0%</span>
          </div>
        </div>

        {/* 3. Tenure Years Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#7A5A22]" />
              Tenure (Years)
            </span>
            <span className="font-mono font-bold text-sm sm:text-base text-[#7A5A22]">
              {tenureYears} Years ({tenureYears * 12} Mos)
            </span>
          </div>

          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full h-1.5 bg-[#1F3A5F]/60 rounded-none appearance-none cursor-pointer accent-[#B8924A]"
            aria-label="Tenure Years Slider"
          />

          <div className="flex items-center justify-between text-xs font-mono text-[#0A1628]/50 pt-1">
            <span className="hidden sm:inline">1 Yr</span>
            <div className="flex w-full sm:w-auto gap-1.5">
              {[10, 15, 20, 25, 30].map((pTenure) => (
                <button
                  key={pTenure}
                  type="button"
                  onClick={() => setTenureYears(pTenure)}
                  className={`flex-1 sm:flex-none px-1.5 py-1.5 sm:py-0.5 border text-xs text-center whitespace-nowrap transition-colors ${
                    tenureYears === pTenure
                      ? "border-[#B8924A] text-[#7A5A22] bg-[#B8924A]/10 font-bold"
                      : "border-[#1F3A5F]/25 hover:border-[#B8924A]/60 text-[#0A1628]/60"
                  }`}
                >
                  {pTenure}Y
                </button>
              ))}
            </div>
            <span className="hidden sm:inline">30 Yrs</span>
          </div>
        </div>
      </div>

      {/* Animated Results Block */}
      <div className="mt-7 pt-5 border-t border-[#1F3A5F]/25 space-y-4">
        {/* Big Highlighted Monthly EMI */}
        <div className="p-4 bg-[#FBF8F2]/90 border border-[#B8924A]/40 text-center relative overflow-hidden">
          <div className="font-mono text-xs text-[#7A5A22] uppercase tracking-[0.16em] mb-1">
            ESTIMATED MONTHLY INSTALLMENT (EMI)
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-semibold tracking-tight">
            {formatINR(animatedMonthlyEmi)}
            <span className="font-mono text-xs font-normal text-[#0A1628]/60 ml-1.5">/ mo</span>
          </div>
        </div>

        {/* Visual Proportion Bar (Principal vs Interest) */}
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-[#1F3A5F]/40 flex overflow-hidden">
            <div
              style={{ width: `${principalRatio}%` }}
              className="bg-[#B8924A] transition-all duration-300"
              title={`Principal: ${principalRatio}%`}
            />
            <div
              style={{ width: `${100 - principalRatio}%` }}
              className="bg-[#2C5282] transition-all duration-300"
              title={`Interest: ${100 - principalRatio}%`}
            />
          </div>
          <div className="flex justify-between items-center font-mono text-xs text-[#0A1628]/60">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#B8924A] inline-block" />
              Principal: {principalRatio}% ({formatINR(amount)})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#2C5282] inline-block" />
              Interest: {100 - principalRatio}% ({formatINR(animatedTotalInterest)})
            </span>
          </div>
        </div>

        {/* Metric Summary Breakdown */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="border border-[#1F3A5F]/25 bg-[#F3EEE4]/60 p-2.5">
            <span className="font-mono text-xs text-[#0A1628]/50 uppercase block">
              Total Interest Payable
            </span>
            <span className="font-mono text-xs sm:text-sm text-[#0A1628] font-semibold">
              {formatINR(animatedTotalInterest)}
            </span>
          </div>
          <div className="border border-[#1F3A5F]/25 bg-[#F3EEE4]/60 p-2.5">
            <span className="font-mono text-xs text-[#0A1628]/50 uppercase block">
              Total Payable (P + I)
            </span>
            <span className="font-mono text-xs sm:text-sm text-[#7A5A22] font-semibold">
              {formatINR(animatedTotalPayment)}
            </span>
          </div>
        </div>

        {/* Action Button: WhatsApp or Inquire with Quote */}
        <button
          type="button"
          onClick={handleWhatsAppWithQuote}
          className="w-full py-2.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(184,146,74,0.2)]"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Send This Plan on WhatsApp</span>
        </button>

        <p className="font-mono text-xs text-[#0A1628]/40 text-center leading-tight">
          Estimate only. Your actual rate, processing fees, stamp duty, registration and GST (where applicable) depend on your bank and the property.
        </p>
      </div>
    </div>
  );
}
