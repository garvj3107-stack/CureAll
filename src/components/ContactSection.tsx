"use client";

import { useSearchParams } from "next/navigation";
import { animate } from "animejs";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_DETAILS, MEDICINES } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const ENQUIRY_TYPES = [
  "Business Enquiries",
  "Product Enquiries",
  "Investor / Partnership Enquiries",
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export function ContactSection() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") ?? "";
  const enquiryParam = searchParams.get("enquiry");
  const sectionRef = useRef<HTMLElement>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    enquiryParam === "Investor / Partnership Enquiries" ||
      enquiryParam === "Investor / Partnership Enquiry"
      ? "Investor / Partnership Enquiries"
      : productParam
        ? "Product Enquiries"
        : "Business Enquiries"
  );
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    productParam ? `Enquiry regarding ${productParam}: ` : ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullAddress = `${CONTACT_DETAILS.officeAddressLine1}, ${CONTACT_DETAILS.officeAddressLine2}, ${CONTACT_DETAILS.cityStatePin}, ${CONTACT_DETAILS.country}`;

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-contact-reveal"), {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (submitted && receiptRef.current) {
      animate(receiptRef.current, {
        opacity: [0, 1],
        scale: [0.96, 1],
        duration: 450,
        ease: "outBack",
      });
    }
  }, [submitted]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#090211] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="js-contact-reveal max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
            08 — Contact CUREALL
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Connect With{" "}
            <span className="two-tone-gradient-text">
              CUREALL PHARMACEUTICALS
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
            Reach out for business enquiries, product literature, stockist
            distribution, or investor and partnership discussions.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="js-contact-reveal space-y-5 lg:col-span-5">
            <div className="two-tone-card rounded-3xl p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#67C6ED]/40 bg-[#67C6ED]/15 text-[#9CE6F8]">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-[#A56CFF]/40 bg-[#A56CFF]/15 px-3 py-1 text-xs font-semibold text-[#D8C2FF]">
                  Corporate Office
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white">
                {CONTACT_DETAILS.companyName}
              </h3>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[#C2B6DC]">
                <p>{CONTACT_DETAILS.officeAddressLine1}</p>
                <p>{CONTACT_DETAILS.officeAddressLine2}</p>
                <p className="font-medium text-white">
                  {CONTACT_DETAILS.cityStatePin}
                </p>
                <p>{CONTACT_DETAILS.country}</p>
              </address>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={CONTACT_DETAILS.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="two-tone-pill-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5 text-[#67C6ED]" />
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#A56CFF]/30 bg-[#090211]/75 px-4 py-2 text-xs font-semibold text-[#C2B6DC] transition hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#9CE6F8]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="two-tone-card space-y-3.5 rounded-3xl p-6">
              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#67C6ED]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9B9F2]/75">
                    Websites Listed in Brochures
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#9CE6F8]">
                    {CONTACT_DETAILS.websites.join(" · ")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C59BFF]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9B9F2]/75">
                    Email (Placeholder — Update Official Desk)
                  </p>
                  <p className="mt-1 text-xs text-[#C2B6DC]">
                    {CONTACT_DETAILS.emailPlaceholder}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#C59BFF]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9B9F2]/75">
                    Phone (Placeholder — Update Official Number)
                  </p>
                  <p className="mt-1 text-xs text-[#C2B6DC]">
                    {CONTACT_DETAILS.phonePlaceholder}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#67C6ED]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9B9F2]/75">
                    Business Hours
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#C2B6DC]">
                    {CONTACT_DETAILS.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="js-contact-reveal lg:col-span-7">
            {submitted ? (
              <div
                ref={receiptRef}
                className="two-tone-card flex h-full flex-col justify-center rounded-3xl border-[#67C6ED]/45 p-8"
              >
                <CheckCircle2 className="h-10 w-10 text-[#9CE6F8]" />
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  Enquiry Prepared
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2B6DC]">
                  Thank you, <strong className="text-white">{name || "Partner"}</strong>. Your{" "}
                  <strong className="text-[#9CE6F8]">{enquiryType}</strong> summary has
                  been captured in this session. You can reach our CBD Belapur,
                  Navi Mumbai office directly using the contact card alongside.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="two-tone-pill-btn px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="two-tone-card rounded-3xl p-7 shadow-2xl sm:p-8"
              >
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEnquiryType(type)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        enquiryType === type
                          ? "bg-gradient-to-r from-[#A56CFF] to-[#67C6ED] text-white shadow-sm"
                          : "border border-[#A56CFF]/25 bg-[#090211]/75 text-[#C2B6DC] hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Company / Clinic
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Enquiry Type *
                    </label>
                    <select
                      id="contact-enquiry-type"
                      value={enquiryType}
                      onChange={(e) =>
                        setEnquiryType(e.target.value as EnquiryType)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    >
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                    >
                      Product Reference
                    </label>
                    <select
                      id="contact-product"
                      defaultValue={productParam}
                      onChange={(e) => {
                        if (e.target.value && !message.includes(e.target.value)) {
                          setMessage(
                            (prev) =>
                              `Enquiry regarding ${e.target.value}${prev ? `\n${prev}` : ""}`
                          );
                        }
                      }}
                      className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                    >
                      <option value="">General Enquiry</option>
                      {MEDICINES.map((m) => (
                        <option key={m.slug} value={m.brandName}>
                          {m.brandName} ({m.packSize})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your business, product, or partnership enquiry..."
                    className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#C2B6DC]/70">
                    Informational &amp; business enquiry desk
                  </p>
                  <button
                    type="submit"
                    className="two-tone-pill-btn px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
