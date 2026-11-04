import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  general?: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptMessage, setReceiptMessage] = useState('');

  // Auto-detect client platform (Android, iOS, or Web)
  const detectPlatform = (): 'android' | 'ios' | 'web' => {
    if (typeof navigator === 'undefined') return 'web';
    const userAgent = navigator.userAgent || navigator.vendor || '';
    if (/android/i.test(userAgent)) return 'android';
    if (/iPad|iPhone|iPod/.test(userAgent)) return 'ios';
    return 'web';
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please provide a name of at least 2 characters.';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a message of at least 10 characters.';
    } else if (formData.message.length > 2000) {
      newErrors.message = 'Message cannot exceed 2000 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Platform': detectPlatform(),
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          platform: detectPlatform(),
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSuccess(true);
        setReceiptMessage(result.data.message || 'Your inquiry was delivered securely.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const errorMsg = result?.error?.message || 'Failed to submit inquiry. Please try again.';
        setErrors({ general: errorMsg });
      }
    } catch {
      setErrors({
        general: 'Network error or server unavailable. You can reach out directly via WhatsApp or email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glow-card rounded-2xl p-4 sm:p-6 lg:p-8 bg-white border-slate-200/80 shadow-card-light">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
          Send a Direct Inquiry
        </h3>
        <span className="font-mono text-[9px] sm:text-[10px] text-blue-700 px-2 sm:px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 font-medium shrink-0">
          SECURE·API
        </span>
      </div>
      <p className="text-xs text-slate-500 mb-4 sm:mb-6 leading-relaxed">
        Protected with sliding-window rate limiting, strict payload sanitization, and OWASP defense-in-depth.
      </p>

      {isSuccess ? (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 sm:p-6 text-center space-y-3 animate-fade-in">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900">Inquiry Received</h4>
          <p className="text-xs text-emerald-800 leading-relaxed max-w-sm mx-auto">
            {receiptMessage}
          </p>
          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="mt-3 sm:mt-4 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 interactive-touch active:scale-95 transition-transform shadow-xs"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
          {errors.general && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-fade-in">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Name Field */}
          <div>
            <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 mb-1 sm:mb-1.5 font-mono">
              Your Name <span className="text-blue-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Alex Morgan"
              className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-50/70 text-slate-900 text-xs sm:text-sm border focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all ${
                errors.name ? 'border-red-400 bg-red-50/20' : 'border-slate-200 hover:border-slate-300'
              }`}
            />
            {errors.name && (
              <p className="text-[10px] sm:text-[11px] text-red-600 mt-1 font-mono">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1 sm:mb-1.5 font-mono">
              Email Address <span className="text-blue-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. alex@company.com"
              className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-50/70 text-slate-900 text-xs sm:text-sm border focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all ${
                errors.email ? 'border-red-400 bg-red-50/20' : 'border-slate-200 hover:border-slate-300'
              }`}
            />
            {errors.email && (
              <p className="text-[10px] sm:text-[11px] text-red-600 mt-1 font-mono">{errors.email}</p>
            )}
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 mb-1 sm:mb-1.5 font-mono">
              Project Details or Message <span className="text-blue-600">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={3}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe your project, timeline, or technologies of interest..."
              className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-50/70 text-slate-900 text-xs sm:text-sm border focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none ${
                errors.message ? 'border-red-400 bg-red-50/20' : 'border-slate-200 hover:border-slate-300'
              }`}
            />
            {errors.message && (
              <p className="text-[10px] sm:text-[11px] text-red-600 mt-1 font-mono">{errors.message}</p>
            )}
          </div>

          {/* Submit Button with Designer Shimmer */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-blue-500/25 active:scale-[0.98] disabled:opacity-50 interactive-touch"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
                <span>Verifying & Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-white" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
