import { ClassItem } from './types';

export const CLASSES_DATA: ClassItem[] = [
  { 
    id: 1, 
    title: 'Power Lifting', 
    description: 'Build pure strength with heavy compound movements.', 
    image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?q=80&w=1000&auto=format&fit=crop', 
    time: 'Mon-Wed-Fri: 7pm',
    intensity: 'High',
    duration: '90 min',
    schedule: ['Monday 19:00', 'Wednesday 19:00', 'Friday 19:00'],
    longDescription: 'Our Power Lifting class is designed for those looking to push their absolute limits. Focus on the big three: Squat, Bench Press, and Deadlift. Under the guidance of expert strength coaches, you will learn proper technique, safety protocols, and progressive overload strategies to maximize your 1RM.',
    benefits: ['Increase absolute strength', 'Improve bone density', 'Master compound movements', 'Boost confidence']
  },
  { 
    id: 2, 
    title: 'Cardio Blast', 
    description: 'High intensity interval training to burn fat fast.', 
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop', 
    time: 'Tue-Thu: 6am',
    intensity: 'Extreme',
    duration: '45 min',
    schedule: ['Tuesday 06:00', 'Thursday 06:00'],
    longDescription: 'Get ready to sweat. Cardio Blast uses High Intensity Interval Training (HIIT) principles to spike your heart rate and burn calories long after the workout is over. Expect a mix of sprinting, rowing, burpees, and bodyweight drills designed to test your endurance.',
    benefits: ['Maximum calorie burn', 'Improved cardiovascular health', 'Metabolic conditioning', 'Time-efficient workout']
  },
  { 
    id: 3, 
    title: 'Yoga Flow', 
    description: 'Improve flexibility and mindfulness with expert guidance.', 
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop', 
    time: 'Daily: 8am',
    intensity: 'Low',
    duration: '60 min',
    schedule: ['Monday 08:00', 'Wednesday 08:00', 'Friday 08:00', 'Sunday 09:00'],
    longDescription: 'Find your center with Yoga Flow. This vinyasa-style class links breath with movement, helping you build strength, flexibility, and mental clarity. Suitable for all levels, our instructors provide modifications to ensure everyone gets a safe and effective practice.',
    benefits: ['Enhanced flexibility', 'Stress reduction', 'Core strength', 'Better posture']
  },
  { 
    id: 4, 
    title: 'CrossFit', 
    description: 'Functional movements performed at high intensity.', 
    image: '/crossfit.webp', 
    time: 'Mon-Wed: 5pm',
    intensity: 'High',
    duration: '60 min',
    schedule: ['Monday 17:00', 'Wednesday 17:00', 'Saturday 10:00'],
    longDescription: 'The sport of fitness. Our CrossFit program combines weightlifting, gymnastics, and metabolic conditioning. Every workout is different, keeping your body guessing and your mind engaged. Scalable for all fitness levels but designed to forge elite fitness.',
    benefits: ['Functional strength', 'Community atmosphere', 'Diverse workouts', 'Total body conditioning']
  },
  { 
    id: 5, 
    title: 'Boxing', 
    description: 'Learn technique while getting an incredible workout.', 
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1000&auto=format&fit=crop', 
    time: 'Tue-Thu: 7pm',
    intensity: 'Medium',
    duration: '60 min',
    schedule: ['Tuesday 19:00', 'Thursday 19:00'],
    longDescription: 'Step into the ring. This class focuses on boxing fundamentals including footwork, punches, and defensive maneuvers, combined with intense conditioning drills. Great for stress relief and building lean muscle.',
    benefits: ['Self-defense skills', 'Stress relief', 'Upper body strength', 'Coordination & Agility']
  },
  { 
    id: 6, 
    title: 'Pilates', 
    description: 'Core strength and stability focus for all levels.', 
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1000&auto=format&fit=crop', 
    time: 'Sat-Sun: 9am',
    intensity: 'Medium',
    duration: '50 min',
    schedule: ['Saturday 09:00', 'Sunday 09:00'],
    longDescription: 'Build a bulletproof core. Pilates focuses on small, controlled movements to target the deep stabilizing muscles of the abdomen and back. Ideal for injury prevention and improving athletic performance in other sports.',
    benefits: ['Core stability', 'Injury prevention', 'Muscle toning', ' improved balance']
  },
];