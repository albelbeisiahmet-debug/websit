"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { DayPicker } from "react-day-picker";
import { CheckCircle2, Clock, Calendar, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";
import { BOOKING_TIME_SLOTS } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const meetingTypes = [
  { id: "strategy", label: "Strategy Session", duration: "30 min", desc: "Overview of your goals and how we can help" },
  { id: "audit", label: "Free Marketing Audit", duration: "45 min", desc: "We review your current digital presence live" },
  { id: "proposal", label: "Proposal Walkthrough", duration: "60 min", desc: "Detailed plan and pricing for your project" },
];

type Step = 1 | 2 | 3 | 4;
type FormState = "idle" | "sending" | "success";

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function isPast(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

export function BookingPageSection({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  const [step, setStep] = useState<Step>(1);
  const [meetingType, setMeetingType] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", company: "", notes: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    await new Promise((r) => setTimeout(r, 1600));
    setFormState("success");
  };

  const canProceed1 = !!meetingType;
  const canProceed2 = !!selectedDate && !!selectedTime;
  const canProceed3 = form.name.trim() !== "" && form.email.trim() !== "";

  const selectedMeetingType = meetingTypes.find((m) => m.id === meetingType);

  const today = new Date();
  const twoMonthsOut = new Date(today.getFullYear(), today.getMonth() + 2, today.getDate());

  const disabledDays = [
    (date: Date) => isWeekend(date) || isPast(date) || date > twoMonthsOut,
  ];

  const stepLabels = ["Meeting Type", "Date & Time", "Your Details", "Confirmed"];

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Progress steps */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex items-center justify-center gap-0 mb-12"
        >
          {stepLabels.map((label, i) => {
            const n = (i + 1) as Step;
            const done = step > n;
            const active = step === n;
            return (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={cn(
                    "w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300",
                    done ? "bg-gold border-gold text-black" :
                    active ? "border-gold text-gold bg-gold/10" :
                    "border-white/15 text-muted-foreground"
                  )}>
                    {done ? "✓" : n}
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium uppercase tracking-wider hidden sm:block whitespace-nowrap transition-colors duration-200",
                    active ? "text-gold" : "text-muted-foreground"
                  )}>{label}</span>
                </div>
                {i < stepLabels.length - 1 && (
                  <div className={cn(
                    "w-16 sm:w-24 h-px mx-2 mb-5 transition-colors duration-300",
                    step > n ? "bg-gold/60" : "bg-white/10"
                  )} />
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
          className="bg-surface border border-white/8 rounded-2xl overflow-hidden"
        >
          <AnimatePresence mode="wait">

            {/* Step 1: Meeting type */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="p-8"
              >
                <h2 className="font-display font-bold text-2xl mb-2">Choose a meeting type</h2>
                <p className="text-muted-foreground text-sm mb-8">All sessions are free. Pick what fits your current stage.</p>

                <div className="space-y-3 mb-8">
                  {meetingTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setMeetingType(type.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-5 rounded-xl border text-left transition-all duration-200 group",
                        meetingType === type.id
                          ? "border-gold/40 bg-gold/8"
                          : "border-white/8 hover:border-white/15 hover:bg-white/2"
                      )}
                    >
                      <div>
                        <div className={cn(
                          "font-semibold text-sm mb-1 transition-colors",
                          meetingType === type.id ? "text-gold" : "group-hover:text-foreground"
                        )}>
                          {type.label}
                        </div>
                        <div className="text-xs text-muted-foreground">{type.desc}</div>
                      </div>
                      <div className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0 ml-4 transition-all duration-200",
                        meetingType === type.id
                          ? "bg-gold/15 text-gold border border-gold/25"
                          : "bg-white/5 text-muted-foreground border border-white/8"
                      )}>
                        <Clock size={10} />
                        {type.duration}
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!canProceed1}
                  className={cn(
                    "w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300",
                    canProceed1
                      ? "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.01]"
                      : "bg-white/5 text-muted-foreground cursor-not-allowed border border-white/8"
                  )}
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="p-8"
              >
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="font-display font-bold text-2xl">Select date & time</h2>
                </div>
                <p className="text-muted-foreground text-sm mb-8 ml-7">All times are in GMT+3 (Istanbul / Dubai).</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Calendar */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/70 mb-4 flex items-center gap-2">
                      <Calendar size={12} /> Pick a date
                    </div>
                    <style>{`
                      .rdp-root {
                        --rdp-accent-color: #D4AF37;
                        --rdp-accent-background-color: rgba(212,175,55,0.12);
                        --rdp-day-width: 36px;
                        --rdp-day-height: 36px;
                        --rdp-month-caption-font: 600 0.875rem var(--font-syne);
                        --rdp-weekday-font: 500 0.7rem var(--font-inter);
                        --rdp-range_start-background: #D4AF37;
                        color: #F8F8F8;
                        font-family: var(--font-inter);
                      }
                      .rdp-day {
                        border-radius: 8px;
                        font-size: 0.8125rem;
                        font-weight: 500;
                        color: #F8F8F8;
                        transition: background 0.15s, color 0.15s;
                      }
                      .rdp-day:hover:not(:disabled) {
                        background: rgba(212,175,55,0.12);
                        color: #D4AF37;
                      }
                      .rdp-day[aria-disabled="true"],
                      .rdp-day_disabled {
                        opacity: 0.28;
                        cursor: not-allowed;
                      }
                      .rdp-day_selected,
                      .rdp-selected .rdp-day_button {
                        background: #D4AF37 !important;
                        color: #000 !important;
                        font-weight: 700;
                      }
                      .rdp-weekday {
                        color: #71717A;
                        font-size: 0.7rem;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                      }
                      .rdp-nav button {
                        color: #A1A1AA;
                        transition: color 0.15s;
                      }
                      .rdp-nav button:hover { color: #D4AF37; }
                      .rdp-month_caption {
                        font-family: var(--font-syne);
                        font-weight: 700;
                        font-size: 0.9rem;
                        letter-spacing: -0.01em;
                        color: #F8F8F8;
                      }
                    `}</style>
                    <DayPicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={disabledDays}
                      showOutsideDays={false}
                    />
                  </div>

                  {/* Time slots */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/70 mb-4 flex items-center gap-2">
                      <Clock size={12} /> Pick a time
                    </div>
                    {!selectedDate ? (
                      <div className="h-40 flex items-center justify-center text-sm text-muted-foreground border border-dashed border-white/8 rounded-xl">
                        Select a date first
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2">
                        {BOOKING_TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={cn(
                              "py-2.5 px-3 rounded-lg text-xs font-semibold border transition-all duration-150",
                              selectedTime === slot
                                ? "bg-gold text-black border-gold"
                                : "border-white/8 text-muted-foreground hover:border-gold/30 hover:text-gold"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {selectedDate && selectedTime && (
                  <div className="mt-6 p-4 rounded-xl bg-gold/8 border border-gold/20 text-sm flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                    <span>
                      <span className="font-semibold text-gold">{selectedMeetingType?.label}</span>
                      {" · "}
                      {formatDate(selectedDate)}{" "}
                      at <span className="font-semibold">{selectedTime}</span>
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setStep(3)}
                  disabled={!canProceed2}
                  className={cn(
                    "w-full py-4 rounded-xl font-semibold text-sm mt-6 transition-all duration-300",
                    canProceed2
                      ? "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.01]"
                      : "bg-white/5 text-muted-foreground cursor-not-allowed border border-white/8"
                  )}
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 3: Contact details */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="p-8"
              >
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setStep(2)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="font-display font-bold text-2xl">Your details</h2>
                </div>
                <p className="text-muted-foreground text-sm mb-8 ml-7">We'll send a calendar invite to your email.</p>

                {/* Summary banner */}
                <div className="mb-7 p-4 rounded-xl bg-surface-elevated border border-white/8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="text-muted-foreground mb-1 uppercase tracking-wider">Meeting</div>
                    <div className="font-semibold text-gold">{selectedMeetingType?.label}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1 uppercase tracking-wider">Date</div>
                    <div className="font-semibold">{selectedDate ? selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1 uppercase tracking-wider">Time</div>
                    <div className="font-semibold">{selectedTime} GMT+3</div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Company / Brand</label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Anything we should know beforehand?</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Current situation, goals, specific questions..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!canProceed3 || formState === "sending"}
                    className={cn(
                      "group flex items-center justify-center gap-2.5 w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300",
                      canProceed3 && formState !== "sending"
                        ? "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.01]"
                        : "bg-gold/50 text-black/60 cursor-not-allowed"
                    )}
                  >
                    {formState === "sending" ? "Booking..." : (
                      <>
                        Confirm Booking
                        <Send size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* Step 4: Success */}
            {formState === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="p-12 flex flex-col items-center text-center gap-6"
                onAnimationStart={() => setStep(4)}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, duration: 0.5, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center"
                >
                  <CheckCircle2 size={36} className="text-emerald-400" />
                </motion.div>

                <div>
                  <h2 className="font-display font-bold text-2xl mb-3">You're booked!</h2>
                  <p className="text-muted-foreground text-sm max-w-md">
                    A calendar invite has been sent to <span className="text-foreground font-medium">{form.email}</span>. We look forward to speaking with you.
                  </p>
                </div>

                <div className="w-full max-w-sm p-5 rounded-2xl bg-surface-elevated border border-white/8 text-sm grid grid-cols-1 gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Meeting</span>
                    <span className="font-semibold text-gold">{selectedMeetingType?.label}</span>
                  </div>
                  <div className="h-px bg-white/6" />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-semibold">{selectedDate ? selectedDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : ""}</span>
                  </div>
                  <div className="h-px bg-white/6" />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-semibold">{selectedTime} GMT+3</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground/60">
                  Need to reschedule?{" "}
                  <a href="mailto:info@targetagency.com.tr" className="text-gold hover:underline">
                    Email us directly
                  </a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Trust signals */}
        {step < 4 && formState !== "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-6 mt-8 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5"><span className="text-gold">✓</span> No payment required</span>
            <span className="flex items-center gap-1.5"><span className="text-gold">✓</span> No commitment</span>
            <span className="flex items-center gap-1.5"><span className="text-gold">✓</span> Cancel anytime</span>
            <span className="flex items-center gap-1.5"><span className="text-gold">✓</span> We reply within 2 hours</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
