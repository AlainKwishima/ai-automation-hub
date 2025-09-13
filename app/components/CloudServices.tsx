'use client';

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Cloud, 
  Database, 
  Shield, 
  Cpu, 
  Network, 
  Lock,
  CheckCircle2} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CloudServices() {
  const cloudMetrics = [
    { label: "AI Workflows", value: "150+", icon: Cloud },
    { label: "Success Rate", value: "99.9%", icon: CheckCircle2 },
    { label: "AI Builders", value: "50+", icon: Database },
    { label: "Automations", value: "200+", icon: Shield }
  ];

  const services = [
    {
      icon: Cloud,
      title: "AI Workflow Automation",
      description: "Build intelligent automation workflows that adapt and learn from your business processes.",
      color: "blue",
      url: "/services/ai-workflow-automation"
    },
    {
      icon: Database,
      title: "Smart Data Processing",
      description: "Implement AI-powered data analysis and intelligent database management solutions.",
      color: "green",
      url: "/services/smart-data-processing"
    },
    {
      icon: Shield,
      title: "AI Security & Ethics",
      description: "Ensure your AI implementations meet security standards and ethical guidelines.",
      color: "red",
      url: "/services/ai-security-ethics"
    },
    {
      icon: Cpu,
      title: "No-Code AI Tools",
      description: "Deploy AI-powered applications without coding using visual automation builders.",
      color: "purple",
      url: "/services/nocode-ai-tools"
    },
    {
      icon: Network,
      title: "Intelligent Integration",
      description: "Connect AI systems across platforms with smart API management and orchestration.",
      color: "orange",
      url: "/services/intelligent-integration"
    },
    {
      icon: Lock,
      title: "AI Access Control",
      description: "Manage AI model access with intelligent authentication and permission systems.",
      color: "yellow",
      url: "/services/ai-access-control"
    }
  ];

  const cloudProviders = [
    {
      name: "OpenAI",
      logo: "/images/cloud-logos/aws-logo.svg",
      width: 120,
      height: 48,
      url: "https://openai.com"
    },
    {
      name: "Anthropic",
      logo: "/images/cloud-logos/azure-logo.svg",
      width: 120,
      height: 48,
      url: "https://anthropic.com"
    },
    {
      name: "Google AI",
      logo: "/images/cloud-logos/gcp-logo.svg",
      width: 140,
      height: 48,
      url: "https://ai.google"
    },
    {
      name: "Microsoft AI",
      logo: "/images/cloud-logos/alibaba-logo.svg",
      width: 120,
      height: 80,
      url: "https://microsoft.com/ai"
    },
    {
      name: "Hugging Face",
      logo: "/images/cloud-logos/digitalocean-logo.svg",
      width: 120,
      height: 48,
      url: "https://huggingface.co"
    },
    {
      name: "Replicate",
      logo: "/images/cloud-logos/ibm-logo.svg",
      width: 120,
      height: 48,
      url: "https://replicate.com"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="py-16 md:py-24 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/5 to-transparent" />
      </div>
      <div className="absolute left-0 right-0 top-1/2 -z-10 h-[400px] w-full">
        <div className="absolute left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] opacity-50 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] opacity-50 -translate-y-1/2 animate-pulse delay-700"></div>
      </div>

      <div className="container px-4 mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-4">
            <Cloud className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI & Automation Solutions</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/80 to-foreground/50">
            Enterprise-Grade AI & Automation Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            Build and deploy intelligent automation solutions with our comprehensive AI services and expertise
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {cloudMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div key={metric.label} variants={fadeInUp}>
                <Card className="group relative overflow-hidden p-6 text-center bg-background/60 backdrop-blur-sm border-border/50 hover:border-primary hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="mb-4 mx-auto size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 mb-2">
                      {metric.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <Card 
                className="group relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm p-8 hover:border-primary hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className={`size-12 rounded-lg bg-${service.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`h-6 w-6 text-${service.color}-500`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{service.description}</p>
                  <Link href={service.url} className="inline-flex">
                    <Button variant="ghost" className="group/btn p-0 hover:bg-transparent">
                      <span className="text-muted-foreground group-hover:text-primary transition-colors">Learn more</span>
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Cloud Platform Logos */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-4">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Platform Partners</span>
            </span>
            <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/80 to-foreground/50">
              Trusted AI Platforms
            </h3>
            <p className="text-lg text-muted-foreground">We support and integrate with all major AI platforms and automation tools</p>
          </div>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center"
          >
            {cloudProviders.map((provider, index) => (
              <motion.div key={provider.name} variants={fadeInUp}>
                <a 
                  href={provider.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full no-underline"
                >
                  <div 
                    className="relative group bg-background/60 backdrop-blur-sm rounded-lg p-6 hover:bg-background/80 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/5 border border-border/50 hover:border-primary w-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                    <div className="relative w-full flex flex-col items-center justify-center gap-3">
                      <Image
                        src={provider.logo}
                        alt={provider.name}
                        width={provider.width}
                        height={provider.height}
                        className="opacity-60 group-hover:opacity-100 transition-opacity"
                      />
                      <span className="text-sm text-muted-foreground text-center font-medium group-hover:text-primary transition-colors">
                        {provider.name}
                      </span>
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 