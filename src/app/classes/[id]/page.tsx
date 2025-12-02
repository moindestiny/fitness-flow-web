import React from 'react';
import Link from 'next/link';
import { Clock, BarChart, Calendar, CheckCircle, ChevronLeft } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { CLASSES_DATA } from '@/lib/data';

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // In Next.js 15+, params is a Promise that needs to be awaited
  const { id } = await params;
  const classItem = CLASSES_DATA.find(c => c.id === Number(id));

  if (!classItem) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center text-white">
        <h2 className="text-4xl font-display font-bold mb-4">Class Not Found</h2>
        <Link href="/classes" className="text-brand-red hover:text-white uppercase font-bold tracking-widest">
          Back to Classes
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-dark min-h-screen pb-20">
      <PageHeader 
        title={classItem.title} 
        subtitle="Class Details" 
        bgImage={classItem.image}
      />
      
      <div className="container mx-auto px-6 py-12">
        <Link href="/classes" className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-red uppercase text-xs font-bold tracking-widest mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Classes
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white uppercase italic mb-6">
              About The <span className="text-brand-red">Session</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              {classItem.longDescription}
            </p>

            <div className="mb-12">
              <h3 className="text-xl font-display font-bold text-white uppercase mb-6 border-l-4 border-brand-red pl-4">
                Key Benefits
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {classItem.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/5 p-4 rounded-sm border border-white/5">
                    <CheckCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-64 md:h-80 w-full overflow-hidden border border-white/10 group">
              <img 
                src={classItem.image} 
                alt={classItem.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-red/10 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-brand-gray border border-white/10 p-8 sticky top-32">
              <h3 className="text-2xl font-display font-bold text-white uppercase mb-6 text-center">
                Class <span className="text-outline-red">Info</span>
              </h3>

              <div className="space-y-6 mb-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 text-gray-400">
                    <Clock className="w-5 h-5 text-brand-red" />
                    <span className="uppercase text-xs font-bold tracking-wider">Duration</span>
                  </div>
                  <span className="text-white font-bold">{classItem.duration}</span>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 text-gray-400">
                    <BarChart className="w-5 h-5 text-brand-red" />
                    <span className="uppercase text-xs font-bold tracking-wider">Intensity</span>
                  </div>
                  <span className={`font-bold ${
                    classItem.intensity === 'Extreme' ? 'text-brand-red' : 
                    classItem.intensity === 'High' ? 'text-orange-500' : 'text-green-500'
                  }`}>
                    {classItem.intensity}
                  </span>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 text-gray-400 mb-4">
                    <Calendar className="w-5 h-5 text-brand-red" />
                    <span className="uppercase text-xs font-bold tracking-wider">Schedule</span>
                  </div>
                  <ul className="space-y-2 pl-8">
                    {classItem.schedule.map((slot, idx) => (
                      <li key={idx} className="text-white text-sm list-disc marker:text-brand-red">
                        {slot}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link 
                href="/pricing"
                className="w-full block bg-brand-red text-white py-4 font-display font-bold uppercase tracking-widest text-center hover:bg-white hover:text-black transition-colors skew-btn group"
              >
                <span className="block skew-btn-content group-hover:scale-105 transition-transform">Book Now</span>
              </Link>
              
              <p className="text-center text-xs text-gray-500 mt-4">
                *Included in Pro & Elite memberships
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}