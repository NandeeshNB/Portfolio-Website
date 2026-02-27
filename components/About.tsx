
import React, { useRef, useEffect } from 'react';
import SectionHeader from './SectionHeader';
import Animated from './Animated';

const About: React.FC = () => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        };

        card.addEventListener('mousemove', handleMouseMove);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

  return (
    <Animated as="section" animationType="fade-in-up">
        <SectionHeader id="about" title="About Me" />
        <div ref={cardRef} className="card-spotlight mt-8 bg-light-bg dark:bg-dark-bg rounded-lg p-6 sm:p-8 border border-gray-200 dark:border-brand-purple/30 transition-all duration-300 hover:border-gray-300 dark:hover:border-brand-purple/50 hover:shadow-lg dark:hover:shadow-2xl dark:hover:shadow-brand-purple/20">
            <div className="card-spotlight-effect" />
            <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1 flex justify-center p-4">
                    <img 
                        src="https://media.giphy.com/media/QssGEmpkyEOhBCb7e1/giphy.gif"
                        alt="Developer coding animation"
                        loading="lazy"
                        className="w-48 h-48 rounded-lg object-cover"
                    />
                </div>
                <div className="md:col-span-2 space-y-4 text-gray-700 dark:text-white/80 text-base md:text-lg">
                    <p>
                        I am a Computer Science and Engineering student at Dayananda Sagar University with a strong academic foundation (9.09 GPA). My technical journey is fueled by a fascination with Artificial Intelligence and Cloud Infrastructure, specifically Oracle Cloud (OCI).
                    </p>
                    <p>
                        I balance my engineering skills with a dynamic career as a professional EMCEE. Hosting large-scale college fests and celebrity movie promotions has refined my communication and leadership abilities, allowing me to bridge the gap between complex technology and public engagement.
                    </p>
                    <p>
                        From winning hackathons like CRACK-A-THON to delivering AI-powered healthcare assistants, I strive for excellence in every project. I am fluent in English, Kannada, Telugu, and Hindi, enabling me to collaborate effectively in diverse global environments.
                    </p>
                </div>
            </div>
        </div>
    </Animated>
  );
};

export default About;
