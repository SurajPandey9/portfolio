'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience, education } from '@/data/portfolio-data';
import Image from 'next/image';
import { FiMapPin, FiBriefcase, FiCalendar, FiAward, FiTerminal } from 'react-icons/fi';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Present';
    const [year, month] = dateString.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getInitials = (company: string) =>
    company
      .split(' ')
      .filter((w) => w.length > 0 && w[0] === w[0].toUpperCase())
      .slice(0, 2)
      .map((w) => w[0])
      .join('');

  return (
    <section id="experience" className="section bg-gray-50 dark:bg-gray-900 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Where I&apos;ve{' '}
              <span className="text-gray-400 dark:text-gray-500 font-normal">worked</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl">
              My professional journey across PeopleSoft ERP development, enterprise support, and AI engineering
            </p>
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {experience.map((exp) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                whileHover={{ y: -3 }}
                className="relative bg-white dark:bg-gray-950/80 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 rounded-xl p-4 sm:p-6 md:p-7 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden"
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/70 flex items-center justify-center">
                      {exp.logo ? (
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          fill
                          className="object-contain p-1"
                        />
                      ) : (
                        <span className="text-sm font-bold gradient-text">
                          {getInitials(exp.company)}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                          {exp.position}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-md text-xs font-mono">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-cyan-600 dark:text-cyan-400 font-medium text-sm mt-0.5">
                        {exp.company}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-gray-500 dark:text-gray-400 mt-2">
                        <span className="flex items-center space-x-1">
                          <FiCalendar className="w-3.5 h-3.5" />
                          <span>
                            {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
                          </span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FiMapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FiBriefcase className="w-3.5 h-3.5" />
                          <span>{exp.type}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/70 items-center justify-center flex-shrink-0 text-gray-500 dark:text-gray-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    <FiTerminal className="w-4 h-4" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <ul className="space-y-1.5 mb-5">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <span className="text-cyan-500 mt-0.5">▹</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills & Achievements */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-800/80">
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/70 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {exp.achievements && exp.achievements.length > 0 && (
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center space-x-1.5">
                      <span>✓</span>
                      <span>{exp.achievements[0]}</span>
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Subsection */}
          <motion.div variants={itemVariants} className="mt-20">
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Academic{' '}
                <span className="text-gray-400 dark:text-gray-500 font-normal">background</span>
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {education.map((edu) => (
                <motion.div
                  key={edu.id}
                  whileHover={{ y: -4 }}
                  className="relative bg-white dark:bg-gray-950/80 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="text-cyan-600 dark:text-cyan-400 font-medium text-sm mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 rounded-md text-xs font-mono whitespace-nowrap">
                      {edu.score}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-500 dark:text-gray-400 mb-3 mt-2">
                    <span className="flex items-center space-x-1">
                      <FiCalendar className="w-3.5 h-3.5" />
                      <span>
                        {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                      </span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <FiMapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {edu.description}
                  </p>

                  {edu.achievements.length > 0 && (
                    <div className="flex items-center space-x-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-3 border-t border-gray-100 dark:border-gray-800/80">
                      <FiAward className="w-4 h-4 flex-shrink-0" />
                      <span>{edu.achievements[0]}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
