'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '@/data/portfolio-data';
import { ReactNode } from 'react';
import {
  SiPython,
  SiDjango,
  SiJavascript,
  SiHtml5,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiDocker,
  SiLinux,
  SiPytorch,
  SiNumpy,
} from 'react-icons/si';
import {
  FiDatabase,
  FiCode,
  FiCpu,
  FiLayers,
  FiTool,
  FiSearch,
  FiZap,
  FiSettings,
  FiSliders,
} from 'react-icons/fi';

interface SkillVisual {
  icon?: ReactNode;
  monogram?: string;
}

const getSkillVisual = (name: string): SkillVisual => {
  const key = name.toLowerCase();

  if (key === 'python') return { icon: <SiPython className="w-7 h-7 text-[#3776AB]" /> };
  if (key === 'django') return { icon: <SiDjango className="w-7 h-7 text-[#092E20] dark:text-[#44B78B]" /> };
  if (key === 'javascript') return { icon: <SiJavascript className="w-7 h-7 text-[#F7DF1E]" /> };
  if (key.includes('html5')) return { icon: <SiHtml5 className="w-7 h-7 text-[#E34F26]" /> };
  if (key === 'postgresql') return { icon: <SiPostgresql className="w-7 h-7 text-[#4169E1]" /> };
  if (key === 'sqlite') return { icon: <SiSqlite className="w-7 h-7 text-[#003B57] dark:text-[#44A8E0]" /> };
  if (key.includes('git')) return { icon: <SiGit className="w-7 h-7 text-[#F05032]" /> };
  if (key === 'docker') return { icon: <SiDocker className="w-7 h-7 text-[#2496ED]" /> };
  if (key === 'linux') return { icon: <SiLinux className="w-7 h-7 text-gray-800 dark:text-[#FCC624]" /> };
  if (key.includes('pytorch')) return { icon: <SiPytorch className="w-7 h-7 text-[#EE4C2C]" /> };
  if (key.includes('numpy')) return { icon: <SiNumpy className="w-7 h-7 text-[#4DABCF]" /> };
  if (key === 'sql') return { icon: <FiDatabase className="w-7 h-7 text-cyan-400" /> };
  if (key.includes('sql & query')) return { icon: <FiDatabase className="w-7 h-7 text-cyan-400" /> };
  if (key.includes('peoplecode')) return { monogram: 'PC' };
  if (key.includes('application engine')) return { monogram: 'AE' };
  if (key.includes('fluid')) return { monogram: 'FP' };
  if (key.includes('delivered')) return { icon: <FiSliders className="w-6 h-6 text-cyan-400" /> };
  if (key.includes('erp')) return { monogram: 'ERP' };
  if (key.includes('debugging')) return { icon: <FiSearch className="w-6 h-6 text-emerald-400" /> };
  if (key.includes('enhancement')) return { icon: <FiZap className="w-6 h-6 text-amber-400" /> };
  if (key.includes('preprocessing')) return { icon: <FiSettings className="w-6 h-6 text-purple-400" /> };
  if (key.includes('anomaly')) return { icon: <FiCpu className="w-6 h-6 text-pink-400" /> };

  const words = name.split(/\s+/);
  const monogram = words.length >= 2 ? `${words[0][0]}${words[1][0]}` : name.slice(0, 2);
  return { monogram: monogram.toUpperCase() };
};

const getCategoryAccent = (category: string) => {
  const key = category.toLowerCase();
  if (key.includes('peoplesoft')) {
    return {
      titleColor: 'text-cyan-500 dark:text-cyan-400',
      badgeBg: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-500 dark:text-cyan-400',
      icon: <FiLayers className="w-4 h-4" />,
    };
  }
  if (key.includes('language') || key.includes('development')) {
    return {
      titleColor: 'text-emerald-500 dark:text-emerald-400',
      badgeBg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-500 dark:text-emerald-400',
      icon: <FiCode className="w-4 h-4" />,
    };
  }
  if (key.includes('database') || key.includes('tool')) {
    return {
      titleColor: 'text-blue-500 dark:text-blue-400',
      badgeBg: 'bg-blue-500/15 border-blue-500/30 text-blue-500 dark:text-blue-400',
      icon: <FiTool className="w-4 h-4" />,
    };
  }
  return {
    titleColor: 'text-purple-500 dark:text-purple-400',
    badgeBg: 'bg-purple-500/15 border-purple-500/30 text-purple-500 dark:text-purple-400',
    icon: <FiCpu className="w-4 h-4" />,
  };
};

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="section bg-white dark:bg-gray-950 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Tools & <span className="gradient-text">Technologies</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Core platforms, languages, and technologies I work with across PeopleSoft ERP, software development, and AI
            </p>
          </motion.div>

          {/* Skills Categories */}
          <div className="max-w-5xl mx-auto space-y-8">
            {skills.map((category) => {
              const accent = getCategoryAccent(category.category);

              return (
                <motion.div
                  key={category.category}
                  variants={itemVariants}
                  className="bg-gray-50/90 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center ${accent.badgeBg}`}
                      >
                        {accent.icon}
                      </div>
                      <h3 className={`text-lg md:text-xl font-semibold ${accent.titleColor}`}>
                        {category.category}
                      </h3>
                    </div>
                    <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">
                      {category.items.length} tools
                    </span>
                  </div>

                  {/* Icon Tiles Grid */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-5">
                    {category.items.map((skill) => {
                      const visual = getSkillVisual(skill.name);

                      return (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -4, scale: 1.04 }}
                          transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                          className="group flex flex-col items-center"
                          title={skill.name}
                        >
                          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/80 group-hover:border-cyan-500/60 shadow-sm group-hover:shadow-md group-hover:shadow-cyan-500/10 flex items-center justify-center transition-all duration-200 mb-2">
                            {visual.icon ? (
                              visual.icon
                            ) : (
                              <span className="text-lg font-bold tracking-tight text-gray-800 dark:text-gray-100">
                                {visual.monogram}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white text-center leading-tight line-clamp-2 transition-colors">
                            {skill.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
