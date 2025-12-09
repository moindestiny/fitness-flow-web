import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="Get In Touch" subtitle="Contact Us" bgImage="https://images.unsplash.com/photo-1552821081-7a9d7b708058?q=80&w=2070&auto=format&fit=crop" />

      {/* Contact Info Grid */}
      <section className="py-24 bg-brand-dark">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {/* Phone */}
            <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group skew-y-1 hover:skew-y-0">
              <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                <Phone className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white uppercase mb-4 italic text-center">Phone</h3>
              <p className="text-gray-500 text-sm leading-relaxed text-center">+1 (555) 123-4567</p>
              <p className="text-gray-600 text-xs uppercase tracking-wider text-center mt-4">Mon - Fri: 9AM - 6PM</p>
            </div>

            {/* Email */}
            <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group -skew-y-1 hover:skew-y-0 relative z-10 shadow-2xl">
              <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                <Mail className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white uppercase mb-4 italic text-center">Email</h3>
              <p className="text-gray-500 text-sm leading-relaxed text-center">hello@fitnessflow.com</p>
              <p className="text-gray-600 text-xs uppercase tracking-wider text-center mt-4">Response within 24 hours</p>
            </div>

            {/* Location */}
            <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group skew-y-1 hover:skew-y-0">
              <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                <MapPin className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white uppercase mb-4 italic text-center">Visit Us</h3>
              <p className="text-gray-500 text-sm leading-relaxed text-center">123 Iron Avenue<br />Muscle Beach, CA 90210</p>
              <p className="text-gray-600 text-xs uppercase tracking-wider text-center mt-4">Open Daily: 5AM - 10PM</p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Send Us A Message</span>
              <h2 className="text-4xl font-display font-bold text-white uppercase">Have a Question?</h2>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent mx-auto mt-6"></div>
            </div>

            <form className="space-y-6 p-10 border border-white/10 bg-white/[0.02] hover:bg-white/[0.03] transition-all">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">First Name</label>
                  <input 
                    type="text" 
                    placeholder="Your First Name"
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Last Name"
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">Phone</label>
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">Subject</label>
                <input 
                  type="text" 
                  placeholder="What is this about?"
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-white font-bold uppercase tracking-wider text-sm mb-3">Message</label>
                <textarea 
                  placeholder="Tell us everything..."
                  rows={6}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>

              <button className="w-full bg-brand-red text-white py-4 font-bold uppercase font-display hover:bg-white hover:text-brand-dark transition-colors skew-btn group flex items-center justify-center gap-3">
                <span className="block skew-btn-content flex items-center gap-3">
                  <Send className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Send Message
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Quick Answers</span>
            <h2 className="text-4xl font-display font-bold text-white uppercase">Frequently Asked</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* FAQ Item 1 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:border-brand-red transition-all group">
              <div className="flex gap-4 mb-4">
                <MessageSquare className="w-6 h-6 text-brand-red shrink-0 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-display font-bold text-white uppercase italic">How do I join?</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">Visit our pricing page or contact us directly. We'll get you set up with a tour and membership plan that works for you.</p>
            </div>

            {/* FAQ Item 2 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:border-brand-red transition-all group">
              <div className="flex gap-4 mb-4">
                <Clock className="w-6 h-6 text-brand-red shrink-0 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-display font-bold text-white uppercase italic">What are your hours?</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">We're open daily from 5AM to 10PM. Our team is here to help you achieve your fitness goals every single day.</p>
            </div>

            {/* FAQ Item 3 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:border-brand-red transition-all group">
              <div className="flex gap-4 mb-4">
                <MessageSquare className="w-6 h-6 text-brand-red shrink-0 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-display font-bold text-white uppercase italic">Do you offer trials?</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">Absolutely! We offer a free 1-week trial to experience FitnessFlow. Come in and feel the difference.</p>
            </div>

            {/* FAQ Item 4 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:border-brand-red transition-all group">
              <div className="flex gap-4 mb-4">
                <Clock className="w-6 h-6 text-brand-red shrink-0 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-display font-bold text-white uppercase italic">Personal training?</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">Yes! Check out our trainers page or reach out to book a session with one of our elite coaches.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-dark text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase italic mb-6">Ready to Transform?</h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed">Don't wait for tomorrow. Reach out today and let's start your journey to becoming the best version of yourself.</p>
          <a href="mailto:hello@fitnessflow.com" className="inline-block bg-brand-red text-white px-10 py-4 font-bold uppercase font-display hover:bg-white hover:text-brand-dark transition-colors skew-btn">
            <span className="block skew-btn-content">Contact Us Today</span>
          </a>
        </div>
      </section>
    </div>
  );
}
