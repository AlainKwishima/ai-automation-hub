'use client';

import { useTheme } from '../context/ThemeContext';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LightbulbIcon, Users, BookOpen, Code, Target, Rocket, ArrowRight, Globe, Award, Coffee } from "lucide-react";
import { motion } from "framer-motion";
import Link from 'next/link';

export default function AboutPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const stats = [
    { label: 'AI Automations Built', value: '100+', icon: Code },
    { label: 'AI Builders', value: '15,000+', icon: Users },
    { label: 'Countries Reached', value: '50+', icon: Globe },
    { label: 'Success Stories', value: '500+', icon: Award },
  ];

  const values = [
    {
      title: 'Practical AI Knowledge',
      description: 'We believe in learning by building. All our resources are designed to provide hands-on experience with real-world AI applications.',
      icon: <LightbulbIcon className="h-6 w-6" />,
      color: 'blue'
    },
    {
      title: 'AI Builder Community',
      description: 'We foster a collaborative environment where AI builders can share knowledge, contribute to intelligent projects, and grow together.',
      icon: <Users className="h-6 w-6" />,
      color: 'green'
    },
    {
      title: 'Continuous AI Innovation',
      description: "We're committed to staying current with evolving AI technologies and continuously updating our resources to reflect the latest automation best practices.",
      icon: <BookOpen className="h-6 w-6" />,
      color: 'purple'
    }
  ];

  const focusPoints = [
    {
      title: 'Real-time AI & Automation Projects',
      description: 'OpenAI, Anthropic, LangChain, Zapier, Make.com & more',
      icon: <Code className="h-5 w-5" />
    },
    {
      title: 'AI Workflow Templates',
      description: 'Pre-built automation templates & intelligent configurations',
      icon: <Rocket className="h-5 w-5" />
    },
    {
      title: 'AI Case Studies & Templates',
      description: 'Real-world AI implementations and prompt libraries',
      icon: <Target className="h-5 w-5" />
    },
    {
      title: 'AI Learning Paths',
      description: 'Curated paths from AI beginner to automation expert',
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      title: 'AI Open Source',
      description: 'Collaborative space for AI project contributions',
      icon: <Users className="h-5 w-5" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 overflow-x-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px] -z-10" />
      <div className="absolute inset-0 flex items-center justify-center -z-10 bg-background">
        <div className="absolute inset-auto w-full max-w-[50rem] h-[40rem] bg-primary/30 opacity-20 blur-[128px] rounded-full animate-pulse" />
      </div>

      <section className="relative pt-28 md:pt-32 pb-16">
        <div className="container px-4 mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16 pt-8 md:pt-0"
          >
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center px-4 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4"
            >
              ABOUT US
            </motion.span>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-200 via-primary to-gray-400">
              About ProDevOpsGuy Tech
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              A passionate community built for AI builders, automation enthusiasts, and intelligent productivity professionals.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg bg-muted/50 backdrop-blur-sm"
                  >
                    <Icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="text-xl md:text-2xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                )}
              )}
            </div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 mb-16"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60">
                Our Mission
              </h2>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Our mission at ProDevOpsGuy Tech is to empower individuals by providing hands-on, real-world AI projects, practical automation learning paths, intelligent workflow resources, and AI implementation guides tailored for modern productivity and automation practices.
                </p>
                <p className="text-muted-foreground">
                  We believe that learning by building is the most effective approach to mastering AI and automation technologies. That's why we focus on creating practical, real-world AI projects and resources that help you build valuable skills for your career.
                </p>
                <p className="text-muted-foreground">
                  Whether you're just getting started or leveling up your AI journey, ProDevOpsGuy Tech is here to guide you with practical resources and a supportive AI builder community.
                </p>
                <div className="pt-4">
                  <Link href="/get-started">
                    <Button className="group">
                      Start Your AI Journey
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="bg-card border shadow-sm backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-6">What We Focus On</h3>
                  <div className="space-y-6">
                    {focusPoints.map((point, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 group"
                      >
                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                          {point.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                            {point.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {point.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-muted/50 backdrop-blur-sm py-8 sm:py-16 px-4 sm:px-8 rounded-lg"
          >
            <div className="text-center mb-12">
              <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">
                OUR VALUES
              </span>
              <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-200 via-primary to-gray-400">
                What Drives Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="bg-card border shadow-sm h-full backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-8 text-center">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`w-12 h-12 mx-auto rounded-lg flex items-center justify-center mb-4 ${
                          value.color === 'blue' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' :
                          value.color === 'green' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' :
                          'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400'
                        }`}
                      >
                        {value.icon}
                      </motion.div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-3xl mx-auto text-center mt-16"
          >
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
              <Coffee className="h-5 w-5" />
              <span>Let's build something amazing together</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/get-started">
                <Button size="lg" className="group">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/community">
                  <Button variant="outline" size="lg">
                    Join AI Builders
                  </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 