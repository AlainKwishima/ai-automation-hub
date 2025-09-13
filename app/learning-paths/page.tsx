'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Search, BookOpen, Users, Trophy, ArrowRight } from "lucide-react";

const MotionCard = motion(Card);

interface LearningPath {
  id: number;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Specialization';
  duration: string;
  enrolled: number;
  completion_rate: number;
  topics: string[];
  url: string;
}

export default function LearningPathsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const learningPaths: LearningPath[] = [
    {
      id: 1,
      title: 'AI Automation Foundations',
      description: 'Get started with the fundamentals of AI automation. Learn the core principles, tools, and intelligent practices.',
      level: 'Beginner',
      duration: '4 weeks',
      enrolled: 1234,
      completion_rate: 85,
      topics: [
        'Introduction to AI Automation',
        'No-Code AI Tools',
        'Prompt Engineering',
        'Basic Workflow Design'
      ],
      url: '/learning-paths/devops-foundations'
    },
    {
      id: 2,
      title: 'AI Platform Essentials',
      description: 'Learn the core concepts and services offered by major AI platforms like OpenAI, Anthropic, and Google AI.',
      level: 'Beginner',
      duration: '5 weeks',
      enrolled: 2156,
      completion_rate: 78,
      topics: [
        'AI Platform Fundamentals',
        'LLM APIs and Integration',
        'Model Selection & Optimization',
        'AI Service Architecture'
      ],
      url: '/learning-paths/cloud-essentials'
    },
    {
      id: 3,
      title: 'AI Workflow Automation',
      description: 'Build intelligent automation pipelines for continuous AI processing and smart deployment.',
      level: 'Intermediate',
      duration: '6 weeks',
      enrolled: 1876,
      completion_rate: 75,
      topics: [
        'Zapier, Make.com',
        'GitHub Actions for AI',
        'Containerized AI Workflows',
        'AI Testing & Validation'
      ],
      url: '/learning-paths/cicd-implementation'
    },
    {
      id: 4,
      title: 'Advanced AI Orchestration',
      description: 'Become proficient in deploying, managing, and scaling intelligent AI agents and automation workflows.',
      level: 'Intermediate',
      duration: '8 weeks',
      enrolled: 2345,
      completion_rate: 70,
      topics: [
        'AI Agent Architecture',
        'Multi-Agent Systems',
        'AI Configuration Management',
        'Persistent AI Memory'
      ],
      url: '/learning-paths/kubernetes-mastery'
    },
    {
      id: 5,
      title: 'AI as Code',
      description: 'Learn to provision and manage AI workflows using code with tools like LangChain and AI orchestration frameworks.',
      level: 'Intermediate',
      duration: '6 weeks',
      enrolled: 1987,
      completion_rate: 82,
      topics: [
        'LangChain Fundamentals',
        'AI Workflow Templates',
        'Prompt as Code',
        'AI Automation Best Practices'
      ],
      url: '/learning-paths/infrastructure-as-code'
    },
    {
      id: 6,
      title: 'AI Security & Ethics',
      description: 'Master security and ethical best practices for AI-powered applications and intelligent systems.',
      level: 'Advanced',
      duration: '7 weeks',
      enrolled: 1432,
      completion_rate: 68,
      topics: [
        'AI Model Security',
        'Data Privacy in AI',
        'AI Bias Detection',
        'Ethical AI Automation'
      ],
      url: '/learning-paths/cloud-security'
    },
    {
      id: 7,
      title: 'AI Reliability Engineering',
      description: 'Learn the principles and practices of AI reliability to build robust and scalable intelligent systems.',
      level: 'Advanced',
      duration: '9 weeks',
      enrolled: 987,
      completion_rate: 65,
      topics: [
        'AI Performance Objectives',
        'Model Accuracy Budgets',
        'AI Monitoring and Observability',
        'AI Incident Response'
      ],
      url: '/learning-paths/sre'
    },
    {
      id: 8,
      title: 'AI-Enhanced DevOps',
      description: 'Integrate AI capabilities into your DevOps pipeline and automation practices.',
      level: 'Advanced',
      duration: '7 weeks',
      enrolled: 876,
      completion_rate: 73,
      topics: [
        'AI as Code',
        'Model Risk Management',
        'AI Compliance',
        'AI Threat Modeling'
      ],
      url: '/learning-paths/devsecops'
    },
    {
      id: 9,
      title: 'Multi-AI Platform Architecture',
      description: 'Design and implement solutions that leverage multiple AI platforms and models effectively.',
      level: 'Specialization',
      duration: '10 weeks',
      enrolled: 567,
      completion_rate: 72,
      topics: [
        'Multi-AI Strategy',
        'AI Abstraction Layers',
        'Model Management',
        'AI Cost Optimization'
      ],
      url: '/learning-paths/multi-cloud'
    }
  ];

  const getLevelBadgeClass = (level: string): string => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'Advanced':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'Specialization':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300';
      default:
        return '';
    }
  };

  const getPathCardClass = (level: string): string => {
    switch (level) {
      case 'Beginner':
        return 'border-l-4 border-green-500';
      case 'Intermediate':
        return 'border-l-4 border-blue-500';
      case 'Advanced':
        return 'border-l-4 border-purple-500';
      case 'Specialization':
        return 'border-l-4 border-amber-500';
      default:
        return '';
    }
  };

  const filteredPaths = learningPaths.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         path.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         path.topics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLevel = selectedLevel === 'all' || path.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="container px-4 mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16 pt-8 md:pt-0"
          >
            <span className="inline-block text-primary font-semibold mb-2">LEARNING PATHS</span>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
              Master AI & Automation
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Structured learning paths to guide your journey from AI beginner to automation expert
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8 md:mb-12">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">9+</div>
                <div className="text-xs md:text-sm text-muted-foreground">AI Learning Paths</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">48+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Weeks of Content</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">1000+</div>
                <div className="text-xs md:text-sm text-muted-foreground">AI Builders Enrolled</div>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="max-w-2xl mx-auto">
              <div className="relative mb-4 md:mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search AI learning paths..."
                  className="pl-10 py-4 md:py-6"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedLevel}>
                <TabsList className="grid grid-cols-3 md:grid-cols-5 gap-2">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="Beginner">
                    <span className="hidden md:inline">Beginner</span>
                    <span className="md:hidden">Begin</span>
                  </TabsTrigger>
                  <TabsTrigger value="Intermediate">
                    <span className="hidden md:inline">Intermediate</span>
                    <span className="md:hidden">Inter</span>
                  </TabsTrigger>
                  <TabsTrigger value="Advanced">
                    <span className="hidden md:inline">Advanced</span>
                    <span className="md:hidden">Adv</span>
                  </TabsTrigger>
                  <TabsTrigger value="Specialization">
                    <span className="hidden md:inline">Specialization</span>
                    <span className="md:hidden">Spec</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Paths Grid */}
      <section className="py-8 md:py-16">
        <div className="container px-4 mx-auto">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {filteredPaths.map((path) => (
              <MotionCard
                key={path.id}
                variants={item}
                className={`shadow-sm hover:shadow-md transition-all ${getPathCardClass(path.level)}`}
                whileHover={{ y: -5 }}
              >
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <Badge className={getLevelBadgeClass(path.level)}>
                      {path.level}
                    </Badge>
                    <div className="flex items-center text-muted-foreground text-xs md:text-sm">
                      <Clock className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                      <span>{path.duration}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">
                    {path.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-4">{path.description}</p>
                  
                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-2 md:gap-4 mb-4 text-xs md:text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Users className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                      {path.enrolled.toLocaleString()} enrolled
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Trophy className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                      {path.completion_rate}% completion
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-xs md:text-sm mb-2">Topics Covered:</h4>
                    <ul className="space-y-1 text-xs md:text-sm text-muted-foreground">
                      {path.topics.map((topic, index) => (
                        <li key={index} className="flex items-center">
                          <BookOpen className="h-3 w-3 mr-1 md:mr-2 text-primary" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="p-0">
                  <Link 
                    href={path.url}
                    className="w-full p-3 md:p-4 text-center font-medium text-primary hover:text-primary-foreground hover:bg-primary transition-colors rounded-b-lg flex items-center justify-center group"
                  >
                    <span className="text-sm md:text-base">Explore Path</span>
                    <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardFooter>
              </MotionCard>
            ))}
          </motion.div>

          {filteredPaths.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 md:py-12"
            >
              <h3 className="text-lg md:text-xl font-semibold mb-2">No AI learning paths found</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
} 