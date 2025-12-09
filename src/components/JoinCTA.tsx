import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const JoinCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 bg-brand-red transform -skew-y-2 scale-110 origin-top-left z-0 translate-y-1/2 md:translate-y-1/3"></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2 text-white">
                    <span className="bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-widest mb-4 inline-block">Careers</span>
                    <h2 className="text-5xl font-display font-bold uppercase italic mb-6">Join The <br/> Elite Roster</h2>
                    <p className="text-lg opacity-90 mb-8 max-w-md">
                        We are always looking for coaches who live and breathe performance. If you have the credentials and the passion, we have the platform.
                    </p>
                    <Link href="/contact" className="inline-block bg-black text-white px-10 py-4 font-display font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors skew-btn border border-white/10">
                        <span className="skew-btn-content flex items-center gap-2">Apply Now <ArrowRight size={20}/></span>
                    </Link>
                </div>
                <div className="md:w-1/2 flex justify-center">
                    <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop" alt="Coach" className="w-full max-w-md h-[400px] object-cover border-4 border-black shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 filter grayscale hover:grayscale-0" />
                </div>
            </div>
        </div>
      </section>
  )
}

export default JoinCTA
