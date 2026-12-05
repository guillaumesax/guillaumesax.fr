/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import type { SimulationDetails } from "../types";
import { 
  Instagram, 
  Mail, 
  Phone, 
  Globe, 
  Calendar, 
  MapPin, 
  FileText, 
  Send, 
  Check, 
  Copy, 
  Lock
} from "lucide-react";

interface ContactFormProps {
  totalPrice: number;
  simulationDetails: SimulationDetails | null;
}

export default function ContactForm({ totalPrice, simulationDetails }: ContactFormProps) {
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  // Prefill the message when a formula is configured
  useEffect(() => {
    if (simulationDetails?.formule) {
      setMessage((currentMessage) =>
        currentMessage ||
        `Hello Guillaume, we are planning our wedding and would love to hear about your availability. We are interested in live saxophone for our celebration. Looking forward to hearing from you!`
      );
    }
  }, [simulationDetails?.formule]);

  // Handle Copy details
  const handleCopy = async () => {
    const text = `WEDDING ENQUIRY - GUILLAUME SAX
---------------------------------
Names: ${names}
Email : ${email}
Phone: ${phone}
Date : ${date}
Venue: ${location}

SELECTED PACKAGE
- ${simulationDetails?.formule || 'To be confirmed'}
- Travel expenses are additional and will be added to the personalised quote.
- Starting estimate: €${totalPrice} incl. tax, excluding travel expenses

Your message
"${message}"
---------------------------------
Prepared via guillaumesax.fr/portfolio-en`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium submission micro-delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1200);
  };

  // Pre-fill email body for Gmail or Outlook
  const getMailtoLink = () => {
    const subject = encodeURIComponent(`Wedding saxophone enquiry - ${names} - ${date}`);
    const body = encodeURIComponent(
`Hello Guillaume,
We are planning our wedding on ${date} at ${location} and would love to have live saxophone at our celebration.

Our selected package
- ${simulationDetails?.formule || 'To be confirmed'}
- Starting estimate: €${totalPrice} incl. tax, excluding travel expenses
- We understand that travel expenses are additional and will be included in the personalised quote.

Our contact details
- Names: ${names}
- Phone: ${phone}
- Email: ${email}

Additional details
"${message}"

We look forward to hearing from you!`);

    return `mailto:contact@guillaumesax.fr?subject=${subject}&body=${body}`;
  };

  return (
    <div id="contact-container" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      {/* Column 1: Elegant Info with social media handles */}
      <div className="lg:col-span-4 flex flex-col justify-between space-y-8 bg-[#1D1B19] border border-white/5 rounded-none p-6 md:p-8 relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-gold-400/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-[0.15em] block">
              Get in Touch
            </span>
            <h3 className="font-serif text-2xl text-white tracking-wide font-light">
              Let's talk about your wedding
            </h3>
            <p className="text-sm text-white/50 leading-relaxed font-sans font-light">
              Tell me about your plans. I will get back to you within 24 to 48 hours to discuss availability and a personalised proposal.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <a 
              id="contact-email-link"
              href="mailto:contact@guillaumesax.fr" 
              className="flex items-center gap-3 text-white/70 hover:text-gold-300 transition-colors group cursor-pointer"
            >
              <div className="p-3.5 rounded-none bg-charcoal-950/20 border border-white/5 group-hover:bg-gold-500/10 group-hover:border-gold-300/30 transition-colors">
                <Mail className="h-4 w-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 block tracking-wider">Email</span>
                <span className="text-sm font-sans">contact@guillaumesax.fr</span>
              </div>
            </a>

            <a 
              id="contact-phone-link"
              href="tel:+33659448834" 
              className="flex items-center gap-3 text-white/70 hover:text-gold-300 transition-colors group cursor-pointer"
            >
              <div className="p-3.5 rounded-none bg-charcoal-950/20 border border-white/5 group-hover:bg-gold-500/10 group-hover:border-gold-300/30 transition-colors">
                <Phone className="h-4 w-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 block tracking-wider">Phone</span>
                <span className="text-sm font-sans">+33 6 59 44 88 34</span>
              </div>
            </a>

            <a 
              id="contact-insta-link"
              href="https://instagram.com/guillaumesaxophone" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 text-white/70 hover:text-gold-300 transition-colors group cursor-pointer"
            >
              <div className="p-3.5 rounded-none bg-charcoal-950/20 border border-white/5 group-hover:bg-gold-500/10 group-hover:border-gold-300/30 transition-colors">
                <Instagram className="h-4 w-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 block tracking-wider">Instagram</span>
                <span className="text-sm font-sans">@guillaumesaxophone</span>
              </div>
            </a>

            <a 
              id="contact-globe-link"
              href="https://guillaumesax.fr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 text-white/70 hover:text-gold-300 transition-colors group cursor-pointer"
            >
              <div className="p-3.5 rounded-none bg-charcoal-950/20 border border-white/5 group-hover:bg-gold-500/10 group-hover:border-gold-300/30 transition-colors">
                <Globe className="h-4 w-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 block tracking-wider">Website</span>
                <span className="text-sm font-sans">guillaumesax.fr</span>
              </div>
            </a>
          </div>
        </div>

        <div className="bg-charcoal-950/20 border border-white/5 p-4 rounded-none space-y-1.5">
          <div className="flex items-center gap-2 text-gold-300">
            <Lock className="h-4 w-4" />
            <span className="text-[10px] font-mono font-medium tracking-wide uppercase">Your Details</span>
          </div>
          <p className="text-[11px] text-white/40 leading-relaxed font-sans font-light">
            Your contact details are used to prepare your quote and discuss your wedding arrangements.
          </p>
        </div>
      </div>

      {/* Column 2: Form */}
      <div className="lg:col-span-8 bg-[#24211F] border border-white/5 rounded-none p-6 md:p-8 shadow-2xl relative">
        
        {/* Success Dialog overlay */}
        {success && (
          <div className="absolute inset-0 bg-charcoal-950/95 backdrop-blur-md rounded-none flex flex-col justify-center items-center p-6 text-center z-10 animate-fade-in">
            <div className="h-16 w-16 bg-gold-400/10 border border-gold-300 rounded-none flex items-center justify-center text-gold-300 mb-6 shrink-0">
              <Check className="h-8 w-8" />
            </div>
            
            <h4 className="font-serif text-2xl text-white mb-2 font-light">
              Your enquiry is ready!
            </h4>
            
            <p className="text-sm text-white/60 max-w-lg mb-8 leading-relaxed font-sans font-light">
              Open the pre-filled email below to send your enquiry with your chosen package ({totalPrice} € incl. tax, plus travel expenses).
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <a
                id="success-send-email-btn"
                href={getMailtoLink()}
                className="flex-1 py-4 px-6 rounded-none bg-gold-500 text-[#1D1B19] hover:bg-gold-600 hover:text-white font-sans font-medium text-xs uppercase tracking-[0.15em] transition-colors flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" /> Send by email
              </a>
              <button
                id="success-copy-proposal-btn"
                type="button"
                onClick={handleCopy}
                className="flex-1 py-4 px-6 rounded-none bg-white/5 border border-white/10 hover:bg-white/10 text-white font-sans font-medium text-xs uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy your enquiry
                  </>
                )}
              </button>
            </div>

            <button
              id="modify-request-btn"
              type="button"
              onClick={() => setSuccess(false)}
              className="text-xs text-white/40 hover:text-white underline mt-6 font-mono cursor-pointer"
            >
              Edit my details
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Display live estimate status if active */}
          {simulationDetails?.formule && (
            <div className="bg-white/5 border border-gold-500/20 rounded-none p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-none bg-gold-500/10 text-gold-300 border border-gold-500/20">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-white/40 block tracking-wider">Selected package</span>
                  <span className="text-sm font-sans text-white/90">
                    {simulationDetails.formule} 
                    {simulationDetails.options?.length > 0 && ` + ${simulationDetails.options.length} Option(s)`}
                  </span>
                </div>
              </div>
              <div className="text-right self-start sm:self-center">
                <span className="text-[9px] font-mono uppercase text-white/40 block tracking-wider">Starting estimate, excluding travel</span>
                <span className="text-base font-serif font-medium text-gold-300">From €{totalPrice} incl. tax + travel</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label htmlFor="client-names" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 font-semibold">
                Your names *
              </label>
              <input
                id="client-names"
                type="text"
                required
                placeholder="e.g. Emma and James"
                value={names}
                onChange={(e) => setNames(e.target.value)}
                className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors font-sans font-light"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="client-email" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 font-semibold">
                Email address *
              </label>
              <input
                id="client-email"
                type="email"
                required
                placeholder="e.g. you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors font-sans font-light"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone */}
            <div>
              <label htmlFor="client-phone" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 font-semibold">
                Phone number
              </label>
              <input
                id="client-phone"
                type="tel"
                placeholder="e.g. +44 7700 900000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors font-sans font-light"
              />
            </div>

            {/* Wedding Date */}
            <div>
              <label htmlFor="client-wedding-date" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 flex items-center gap-1 font-semibold">
                <Calendar className="h-3.5 w-3.5 text-gold-300/60" /> Wedding date *
              </label>
              <input
                id="client-wedding-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors font-mono"
              />
            </div>
          </div>

          {/* Wedding Location */}
          <div>
            <label htmlFor="client-wedding-location" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 flex items-center gap-1 font-semibold">
              <MapPin className="h-3.5 w-3.5 text-gold-300/60" /> Wedding venue / location
            </label>
            <input
              id="client-wedding-location"
              type="text"
              placeholder="e.g. your venue name and town"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors font-sans font-light"
            />
          </div>

          {/* Context Message */}
          <div>
            <label htmlFor="client-wedding-message" className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1.5 font-semibold">
              Tell me about your plans, timings and musical wishes
            </label>
            <textarea
              id="client-wedding-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-charcoal-950/40 border border-white/5 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-white transition-colors resize-none leading-relaxed font-sans font-light"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-2">
            <button
              id="submit-rfq-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-none bg-gold-500 text-[#1D1B19] hover:bg-gold-600 hover:text-white font-sans font-medium text-xs uppercase tracking-[0.2em] disabled:opacity-55 active:scale-98 transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin border-2 border-[#1D1B19] border-t-transparent rounded-full h-4 w-4"></span>
                  Preparing your enquiry...
                </>
              ) : (
                <>
                  Prepare my enquiry <Send className="h-4 w-4" />
                </>
              )}
            </button>
            <p className="text-center text-[10px] text-white/30 mt-3 font-mono">
              Your enquiry will be prepared for you to send using your email app.
            </p>
          </div>

        </form>

      </div>
    </div>
  );
}
