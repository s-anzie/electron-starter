"use client"
import React, { useState, useEffect } from 'react';
import { ChevronRight, Download, Github, Zap, Code, Palette, Package, Monitor, Star, Check, ArrowRight, Sparkles } from 'lucide-react';

export default function ElectronNextJsLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleMouseMove = (e: any) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Electron + Next.js",
      description: "Stack moderne combinant la puissance d'Electron avec les performances de Next.js",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Shadcn/ui + Tailwind",
      description: "Interface utilisateur élégante avec des composants pré-construits et un styling moderne",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Window Framing Custom",
      description: "Contrôle total sur l'apparence de vos fenêtres avec un design personnalisé",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Packaging Optimisé",
      description: "Configuration complète pour packager et distribuer votre application facilement",
      color: "from-orange-500 to-red-500"
    }
  ];

  const techStack = [
    { name: "Electron", version: "Latest", description: "Framework desktop" },
    { name: "Next.js", version: "14+", description: "React framework" },
    { name: "Shadcn/ui", version: "Latest", description: "Composants UI" },
    { name: "Tailwind CSS", version: "3.x", description: "CSS framework" },
    { name: "TypeScript", version: "5.x", description: "Type safety" },
    { name: "ESLint", version: "Latest", description: "Code quality" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gradient-to-r from-cyan-600/10 to-purple-600/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-pink-600/10 to-orange-600/10 blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <nav className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              ElectronNext
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-gray-300 hover:text-white transition-colors">
              Documentation
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center space-x-2">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              Starter Code Prêt à l'Emploi
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Electron
              </span>
              <br />
              <span className="text-white">+ Next.js</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent text-4xl md:text-6xl">
                Starter Kit
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Créez des applications desktop modernes en quelques minutes avec notre starter code complet. 
              <span className="text-purple-300"> Electron, Next.js, Shadcn/ui, Tailwind</span> et bien plus !
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center space-x-3">
                <Download className="w-5 h-5" />
                <span>Télécharger le Starter</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group px-8 py-4 border-2 border-gray-600 hover:border-purple-500 rounded-xl text-lg font-semibold hover:bg-purple-500/10 transition-all flex items-center space-x-3">
                <Github className="w-5 h-5" />
                <span>Voir sur GitHub</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="flex items-center justify-center space-x-8 mt-12 text-gray-400">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span>Production Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-400" />
                <span>TypeScript Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-blue-400" />
                <span>Hot Reload</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Fonctionnalités
              </span>
              <span className="text-white"> Incluses</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour développer des applications desktop modernes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                  isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-purple-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible['tech-stack'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Stack </span>
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                Technologique
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Technologies modernes et éprouvées pour une productivité maximale
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className={`group p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 ${
                  isVisible['tech-stack'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-purple-300 transition-colors">
                    {tech.name}
                  </h3>
                  <span className="text-sm text-purple-400 bg-purple-500/10 px-2 py-1 rounded-md">
                    {tech.version}
                  </span>
                </div>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              <span className="text-white">Prêt à </span>
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Commencer
              </span>
              <span className="text-white"> ?</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Téléchargez le starter code et lancez votre prochain projet desktop en quelques minutes
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <button className="group px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-xl text-xl font-bold hover:shadow-2xl hover:shadow-purple-500/25 transition-all transform hover:scale-105 flex items-center space-x-3">
                <Download className="w-6 h-6" />
                <span>Télécharger Maintenant</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group px-10 py-5 border-2 border-gray-600 hover:border-purple-500 rounded-xl text-xl font-bold hover:bg-purple-500/10 transition-all flex items-center space-x-3">
                <Github className="w-6 h-6" />
                <span>Documentation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              ElectronNext Starter
            </span>
          </div>
          <p className="text-gray-400 mb-6">
            Créé avec ❤️ pour la communauté des développeurs
          </p>
          <div className="flex items-center justify-center space-x-6 text-gray-500">
            <a href="#" className="hover:text-purple-400 transition-colors">MIT License</a>
            <span>•</span>
            <a href="#" className="hover:text-purple-400 transition-colors">Documentation</a>
            <span>•</span>
            <a href="#" className="hover:text-purple-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}