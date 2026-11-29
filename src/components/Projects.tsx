'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects, ProjectItem } from '@/data/portfolio-data';
import Image from 'next/image';
import { FiGithub, FiExternalLink, FiX, FiTerminal } from 'react-icons/fi';

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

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
    <section id="projects" className="section bg-gray-50 dark:bg-gray-950 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  Things I&apos;ve{' '}
                  <span className="text-gray-400 dark:text-gray-500 font-normal">built</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl">
                  PeopleSoft ERP customizations, Application Engine pipelines, full-stack web apps, and applied AI systems
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`px-4 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                      filter === category
                        ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-600 dark:text-cyan-400'
                        : 'bg-white dark:bg-gray-900/70 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-6"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  className="relative bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Top Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                  {/* Relative Project Image */}
                  {project.image && (
                    <div className="relative h-48 w-full overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-gray-900">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-gray-950/75 backdrop-blur-sm border border-gray-700/70 text-[11px] font-mono text-cyan-300">
                        {project.category} · {project.year}
                      </span>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="font-mono text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {project.subtitle}
                          </p>
                        )}
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/70 flex items-center justify-center flex-shrink-0 text-gray-500 dark:text-gray-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                        <FiTerminal className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 mb-5 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/70 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Links */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800/80">
                      <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 group-hover:underline">
                        View case study →
                      </span>
                      <div className="flex items-center space-x-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 hover:text-cyan-500 transition-colors"
                          >
                            <FiGithub className="w-4 h-4" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 hover:text-cyan-500 transition-colors"
                          >
                            <FiExternalLink className="w-4 h-4" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-gray-200 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shadow-md cursor-pointer"
              >
                <FiX className="w-6 h-6" />
              </button>

              {/* Modal Image */}
              {selectedProject.image && (
                <div className="relative h-64 md:h-80 bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover rounded-t-2xl"
                  />
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-cyan-500 font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    {selectedProject.year}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h3>

                {selectedProject.subtitle && (
                  <p className="font-mono text-xs text-gray-500 dark:text-gray-400 mb-4">
                    {selectedProject.subtitle}
                  </p>
                )}

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3 text-gray-900 dark:text-white">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-md font-medium text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                {(selectedProject.demoUrl || selectedProject.githubUrl) && (
                  <div className="flex flex-col sm:flex-row gap-4">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                      >
                        <FiExternalLink className="w-5 h-5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiGithub className="w-5 h-5" />
                        <span>View Source</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
