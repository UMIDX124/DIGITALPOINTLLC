'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  ArrowRight, CheckCircle, User, Mail, Linkedin, Send, Loader2 
} from 'lucide-react';
import { Section, Container, FadeUp, GlassCard } from '@/components/ui-dp/AnimatedElements';
import { trackFormStart, trackFormSubmit, trackFormSuccess, trackFormError } from '@/lib/analytics';

interface FormData {
  name: string;
  email: string;
  message: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export function FounderFormSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [formStarted, setFormStarted] = useState(false);

  // Track form start
  useEffect(() => {
    if (!formStarted) {
      const hasData = formData.name || formData.email || formData.message;
      if (hasData) {
        setFormStarted(true);
        trackFormStart('founder_contact');
      }
    }
  }, [formData, formStarted]);

  // Get UTM params from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFormData(prev => ({
      ...prev,
      utmSource: params.get('utm_source') || undefined,
      utmMedium: params.get('utm_medium') || undefined,
      utmCampaign: params.get('utm_campaign') || undefined,
    }));
  }, []);

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Please tell us a bit more';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      trackFormError('founder_contact', 'validation');
      return;
    }
    
    setIsSubmitting(true);
    trackFormSubmit('founder_contact');
    
    try {
      const response = await fetch('/api/founder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        trackFormSuccess('founder_contact');
        setIsSubmitted(true);
      } else {
        trackFormError('founder_contact', 'server');
        setErrors({ message: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      trackFormError('founder_contact', 'network');
      setErrors({ message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#13091e] via-[#1a0a2e] to-[#0d0815]" />
        
        <Container className="relative z-10 py-20">
          <FadeUp>
            <GlassCard className="max-w-xl mx-auto p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-7 h-7 text-green-400" />
              </div>
              
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                Message Sent!
              </h3>
              
              <p className="text-[#b794c7] mb-6">
                Thank you for reaching out. A founder will get back to you within 24 hours.
              </p>

              <a
                href="mailto:hello@digitalpointllc.com"
                className="inline-flex items-center gap-2 text-[#c77dff] hover:text-[#e0aaff] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                hello@digitalpointllc.com
              </a>
            </GlassCard>
          </FadeUp>
        </Container>
      </Section>
    );
  }

  return (
    <Section className="relative overflow-hidden">
      {/* Cosmic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#13091e] via-[#1a0a2e] to-[#0d0815]" />
      
      {/* Glow effect */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
        style={{
          background: 'radial-gradient(ellipse, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
        }}
      />
      
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Left - Info */}
            <FadeUp>
              <div className="mb-8 md:mb-0">
                {/* Avatar */}
                <div 
                  className="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center mb-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.4) 0%, rgba(123, 44, 191, 0.2) 100%)',
                    border: '2px solid rgba(199, 125, 255, 0.3)',
                  }}
                >
                  <span 
                    className="text-3xl font-display font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #e0aaff 0%, #c77dff 50%, #ff6b9d 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    DP
                  </span>
                </div>
                
                <div 
                  className="text-xs font-medium uppercase tracking-wider mb-2"
                  style={{
                    background: 'linear-gradient(90deg, #e0aaff, #c77dff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Founder-Led
                </div>
                
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                  Talk directly to a founder.
                </h2>
                
                <p className="text-[#b794c7] leading-relaxed mb-6">
                  No sales team. No handoffs. Every conversation starts with someone who understands what's at stake for your business.
                </p>
                
                <div className="space-y-3">
                  <a 
                    href="mailto:hello@digitalpointllc.com"
                    className="flex items-center gap-2 text-[#c77dff] hover:text-[#e0aaff] transition-colors text-sm"
                  >
                    <Mail className="w-4 h-4" />
                    hello@digitalpointllc.com
                  </a>
                  <a 
                    href="https://linkedin.com/company/digitalpointllc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#c77dff] hover:text-[#e0aaff] transition-colors text-sm"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </FadeUp>
            
            {/* Right - Form */}
            <FadeUp delay={0.1}>
              <GlassCard className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <Label htmlFor="founder-name" className="text-white mb-2 block">
                      Name <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="founder-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="bg-[#1a0a2e]/50 border-[#3d1a5e] focus:border-[#c77dff] text-white"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="founder-email" className="text-white mb-2 block">
                      Email <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="founder-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="bg-[#1a0a2e]/50 border-[#3d1a5e] focus:border-[#c77dff] text-white"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="founder-message" className="text-white mb-2 block">
                      Message <span className="text-red-400">*</span>
                    </Label>
                    <Textarea
                      id="founder-message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="What's on your mind?"
                      rows={3}
                      className="bg-[#1a0a2e]/50 border-[#3d1a5e] focus:border-[#c77dff] text-white resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 text-base font-semibold group"
                    style={{
                      background: 'linear-gradient(135deg, #7b2cbf 0%, #9d4edd 50%, #c77dff 100%)',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>
              </GlassCard>
            </FadeUp>
          </div>
        </div>
      </Container>
    </Section>
  );
}
