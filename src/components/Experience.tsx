'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience, education } from '@/data/portfolio-data';
import Image from 'next/image';
import { FiMapPin, FiBriefcase, FiCalendar, FiAward } from 'react-icons/fi';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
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
    <section id="experience" className="section bg-gray-50 dark:bg-gray-800 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-8"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              My professional journey, key responsibilities, and technical contributions
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-5xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500 transform md:-translate-x-1/2"></div>

            {/* Experience Items */}
            <div className="space-y-12">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-5 md:left-1/2 top-6 md:top-1/2 w-4 h-4 bg-cyan-500 rounded-full transform -translate-x-1/2 md:-translate-y-1/2 shadow-lg shadow-cyan-500/50 z-10">
                    {exp.current && (
                      <div className="absolute inset-0 bg-cyan-500 rounded-full animate-ping opacity-75"></div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div
                    className={`w-[calc(100%-3rem)] md:w-5/12 ml-12 md:ml-0 ${
                      index % 2 === 0 ? 'md:pr-10' : 'md:pl-10'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-l-4 border-cyan-500"
                    >
                      {/* Company Logo & Header */}
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                          {exp.logo ? (
                            <Image
                              src={exp.logo}
                              alt={exp.company}
                              fill
                              className="object-contain p-1"
                            />
                          ) : (
                            <span className="text-lg font-bold gradient-text">
                              {getInitials(exp.company)}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                            {exp.position}
                          </h3>
                          <p className="text-cyan-500 font-semibold mb-2">{exp.company}</p>
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <FiCalendar className="w-4 h-4 flex-shrink-0" />
                              <span>
                                {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FiMapPin className="w-4 h-4 flex-shrink-0" />
                              <span>{exp.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FiBriefcase className="w-4 h-4 flex-shrink-0" />
                              <span>{exp.type}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">
                          Key Responsibilities:
                        </h4>
                        <ul className="space-y-1.5">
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
                      </div>

                      {/* Technologies */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">
                          Technologies:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      {exp.achievements && exp.achievements.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">
                            Achievements:
                          </h4>
                          <ul className="space-y-1">
                            {exp.achievements.map((achievement, idx) => (
                              <li
                                key={idx}
                                className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400"
                              >
                                <span className="text-green-500">✓</span>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Current Badge */}
                      {exp.current && (
                        <div className="mt-4">
                          <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold">
                            Current Position
                          </span>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Subsection */}
          <motion.div variants={itemVariants} className="mt-24 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900 dark:text-white">
                <span className="gradient-text">Education</span>
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {education.map((edu) => (
                <motion.div
                  key={edu.id}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-t-4 border-cyan-500"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-cyan-500 font-semibold text-sm">{edu.institution}</p>
                    </div>
                    <span className="px-3 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-full text-xs font-bold whitespace-nowrap">
                      {edu.score}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center space-x-1">
                      <FiCalendar className="w-3.5 h-3.5" />
                      <span>
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <FiMapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {edu.description}
                  </p>

                  {edu.achievements.length > 0 && (
                    <div className="flex items-center space-x-2 text-xs text-green-600 dark:text-green-400 font-medium">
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
