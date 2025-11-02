import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, Lightbulb, Target, Handshake, FileText, Settings, DollarSign, TrendingUp, Menu, X } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToImpactSection = () => {
    const impactSection = document.getElementById('our-impact');
    if (impactSection) {
      impactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const openEmailClient = () => {
    window.location.href = 'mailto:hello@utuimpact.com';
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-['Poppins']">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/98 backdrop-blur-md border-b border-gray-100/50 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/1d99bc19-78e2-498d-bbd1-1d67c1908032.png" 
                alt="Utu Impact Logo" 
                className="w-8 h-8 lg:w-10 lg:h-10 object-contain"
              />
              <span className="text-lg lg:text-xl font-semibold text-gray-900 tracking-tight">Utu Impact</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <button 
                onClick={() => scrollToSection('about')}
                className="px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium text-sm"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium text-sm"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('our-impact')}
                className="px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium text-sm"
              >
                Impact
              </button>
              <Button 
                size="sm" 
                className="ml-4 bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 text-white font-medium"
                onClick={openEmailClient}
              >
                Partner With Us
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-smooth"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top duration-200">
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="px-4 py-3 text-left text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="px-4 py-3 text-left text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('our-impact')}
                  className="px-4 py-3 text-left text-gray-700 hover:text-green-600 hover:bg-green-50/50 rounded-lg transition-smooth font-medium"
                >
                  Impact
                </button>
                <Button 
                  className="mt-2 bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 text-white font-medium w-full"
                  onClick={openEmailClient}
                >
                  Partner With Us
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700">
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left side - Content */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 lg:px-5 lg:py-2.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 shadow-lg">
                <Globe className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                <span className="text-xs lg:text-sm font-semibold text-white tracking-wide">Advancing Humanity Through Dignity</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.15]">
                Making
                <br />
                <span className="font-semibold text-green-50">Communities</span>
                <br />
                More Meaningful
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-white/95 leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
                A female-led consultancy rooted in the values of dignity (<em className="text-green-50 font-semibold">utu</em>), community resilience, 
                and human-centered solutions for communities across East Africa, the Horn of Africa, and beyond.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2 lg:pt-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-white text-gray-900 hover:bg-gray-100 text-sm sm:text-base font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto"
                  onClick={scrollToImpactSection}
                >
                  Learn About Our Work
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/50 text-white hover:bg-white/10 backdrop-blur-sm text-sm sm:text-base font-medium hover:-translate-y-1 w-full sm:w-auto"
                  onClick={openEmailClient}
                >
                  Partner With Us
                </Button>
              </div>
            </div>
            
            {/* Right side - Logo/Image */}
            <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl"></div>
                <img 
                  src="/lovable-uploads/050eba0b-0c05-463f-81c2-3198a2ba8fd8.png" 
                  alt="Utu Impact Logo" 
                  className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-6 lg:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 lg:w-7 lg:h-11 border-2 border-white/60 rounded-full flex justify-center p-1">
            <div className="w-1 lg:w-1.5 h-2 lg:h-3 bg-white/80 rounded-full mt-1"></div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section id="about" className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 mb-4 lg:mb-6 px-4 py-2 bg-gradient-to-r from-green-100 to-green-50 text-green-800 rounded-full text-sm font-semibold shadow-sm">
                <span>Who We Are</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 lg:mb-8 leading-tight">
                Rooted in{" "}
                <span className="text-green-600 font-semibold">Humanity</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-6 lg:mb-8 font-light">
                "Utu" — the Swahili word for humanity — represents our core philosophy: advancing compassionate, 
                ethical, and context-sensitive solutions for communities. We translate our expertise into practical insights, tools, and strategies that help our partners design and implement impactful solutions. Utu Impact advises NGOs, international organizations, companies, foundations, and governments on how to foster meaningful change—strengthening communities, advancing equity, and creating systems that reflect our shared humanity.
              </p>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop"
                  alt="Community gathering representing humanity and connection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 w-24 h-24 lg:w-32 lg:h-32 bg-green-600/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 w-32 h-32 lg:w-40 lg:h-40 bg-green-400/10 rounded-full blur-3xl"></div>
            </div>
          </div>
          
          <div className="mt-16 lg:mt-24 space-y-12 lg:space-y-16">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="text-center group hover-lift bg-white p-6 lg:p-8 rounded-2xl border border-gray-100">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 lg:mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Users className="w-8 h-8 lg:w-10 lg:h-10 text-green-600" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2 lg:mb-3">Lived Experience</h3>
                <p className="text-sm lg:text-base text-gray-600 leading-relaxed font-light">Centering community voices and local wisdom in every solution</p>
              </div>
              <div className="text-center group hover-lift bg-white p-6 lg:p-8 rounded-2xl border border-gray-100">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 lg:mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Target className="w-8 h-8 lg:w-10 lg:h-10 text-green-600" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2 lg:mb-3">Evidence-Based Practice</h3>
                <p className="text-sm lg:text-base text-gray-600 leading-relaxed font-light">Grounded in research and proven methodologies that work</p>
              </div>
              <div className="text-center group hover-lift bg-white p-6 lg:p-8 rounded-2xl border border-gray-100 sm:col-span-2 md:col-span-1">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 lg:mb-6 group-hover:shadow-lg transition-all duration-300">
                  <Handshake className="w-8 h-8 lg:w-10 lg:h-10 text-green-600" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2 lg:mb-3">Inclusive Development</h3>
                <p className="text-sm lg:text-base text-gray-600 leading-relaxed font-light">Fostering community resiliency and wellbeing through dignity</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 lg:p-10 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <p className="text-base lg:text-lg text-gray-700 leading-relaxed mb-6 lg:mb-8 font-light">
                Utu Impact is a female-led consultancy that delivers innovative, people-centered solutions across diverse sectors. We specialize in business strategy, finance, program design, MEAL, and organizational development, with a strong emphasis on social impact, mental health, and systems change. With extensive experience spanning humanitarian operations, community development, and corporate consulting, we advise NGOs, UN agencies, governments, companies, and foundations on how to align vision with effective implementation.
              </p>
              <div className="flex flex-wrap gap-2 lg:gap-3">
                <Badge variant="secondary" className="bg-green-50 text-green-700 border border-green-200 px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium">20+ Years Experience</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border border-green-200 px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium">East Africa & Horn</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border border-green-200 px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium">Female-Led</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border border-green-200 px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium">Community-Centered</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="services" className="py-16 sm:py-24 lg:py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center gap-2 mb-4 lg:mb-6 px-4 py-2 bg-gradient-to-r from-green-100 to-green-50 text-green-800 rounded-full text-sm font-semibold shadow-sm">
              <span>What We Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 lg:mb-8 leading-tight">
              Our <span className="text-green-600 font-semibold">Services</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Comprehensive support across the humanitarian ecosystem, from strategic design to implementation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Business Strategy & Organizational Development</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Designing adaptive strategies that align vision with practice, we help organizations clarify priorities, strengthen governance, and improve operational efficiency. Through co-created roadmaps, change management, and strategic foresight, we support partners to innovate, scale impact, and build systems that are both values-driven and results-oriented.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <DollarSign className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Financial Management & Sustainability</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Building resilient financial systems for organizations and community initiatives through transparent budgeting, financial planning, and risk management. We support partners with grant compliance, financial reporting, and sustainable resource allocation strategies that ensure long-term impact and accountability.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <Lightbulb className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Strategic Program Design & Evaluation</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Co-creating trauma-informed, rights-based programs that prioritize psychosocial, economic, 
                  educational and legal wellbeing of communities with adaptive M&E frameworks.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Mental Health & Psychosocial Support</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Culturally grounded mental health interventions for communities and marginalized groups, 
                  including training, facilitation, and MHPSS integration.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <Target className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Resource Mobilization & Fundraising</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Strengthening funding proposals, identifying aligned donors, and co-creating compelling 
                  grant applications to bridge community needs with institutional funding.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <Users className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Participatory Research & Engagement</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Inclusive research methods capturing community lived experiences, focus groups, 
                  and participatory planning that elevates local wisdom and knowledge.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <Handshake className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">Capacity Building</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Expert facilitation incorporating trauma-informed, decolonial, and adult, children, and youth tailored learning 
                  principles to create safe, generative spaces for collective insight.
                </p>
              </div>
            </div>

            <div className="group sm:col-span-2 lg:col-span-1">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                  <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 leading-tight">MEAL (Monitoring, Evaluation, Accountability & Learning)</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  Comprehensive MEAL frameworks that ensure accountability to affected populations, 
                  evidence-based decision making, and continuous learning for program improvement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Utu Impact in Action Section */}
      <section id="our-impact" className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center gap-2 mb-4 lg:mb-6 px-4 py-2 bg-gradient-to-r from-green-100 to-green-50 text-green-800 rounded-full text-sm font-semibold shadow-sm">
              <span>Utu Impact in Action</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 lg:mb-8 leading-tight">
              Our <span className="text-green-600 font-semibold">Impact</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Real partnerships, meaningful change, and lasting impact across East Africa and beyond
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Local NGOs (Kenya)</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">Research</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Led participatory research on youth mental health and community integration challenges, 
                producing actionable recommendations for improved services and policy advocacy.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Refugee Resettlement (East Africa)</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">Durable Solutions</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Coordinated durable solutions casework for vulnerable families and unaccompanied minors, 
                managed protection referrals, and facilitated stakeholder collaboration with international organizations and governments.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Community Healing Workshops (Canada & Sweden)</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">MHPSS</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Designed and facilitated healing-centered, culturally anchored workshops for marginalized and 
                Indigenous men, focusing on identity, resilience, and trauma recovery.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Resource Mobilization for Community-Led Initiatives</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">Capacity Building</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Supported community-led organizations and grassroots initiatives in identifying funding opportunities, 
                co-developing grant proposals, and securing institutional and community-based support.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Youth Empowerment Programming (Sweden & Kenya)</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">Youth Development</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Delivered workshops, training, and mentorship for marginalized youth, supporting personal agency, 
                social cohesion, and access to vocational opportunities.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 lg:mb-6 gap-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Strategic Advising & Finance</h3>
                <Badge className="bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold shrink-0">Strategic Advising</Badge>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Provide strategic advising to NGOs and social enterprises to holistically strengthen finance and operations. 
                Developed frameworks and tools to align finance functions with organizational objectives, enhance donor compliance, 
                and optimize resource allocation for long-term sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="relative py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-6 lg:mb-8 leading-tight">
            Ready to Create 
            <span className="block text-green-50 font-semibold mt-2">Impact Together?</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-8 lg:mb-12 text-white/95 max-w-2xl mx-auto leading-relaxed font-light px-4">
            Let's work together to design compassionate, ethical, and context-sensitive solutions 
            that center dignity and human resilience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 lg:gap-5 justify-center px-4">
            <Button 
              size="lg" 
              className="bg-white text-gray-900 hover:bg-gray-100 text-sm sm:text-base font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto"
              onClick={openEmailClient}
            >
              Start a Conversation
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/50 text-white hover:bg-white/10 backdrop-blur-sm text-sm sm:text-base font-medium hover:-translate-y-1 w-full sm:w-auto"
            >
              Learn More About Utu
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 sm:py-16 lg:py-20 px-4 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 lg:mb-16">
            <div className="flex items-center justify-center gap-3 lg:gap-4 mb-4 lg:mb-6">
              <img 
                src="/lovable-uploads/1d99bc19-78e2-498d-bbd1-1d67c1908032.png" 
                alt="Utu Impact Logo" 
                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
              />
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">Utu Impact</h3>
            </div>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light mb-4 lg:mb-6 px-4">
              Advancing humanity through dignity, community resilience, and human-centered solutions 
              for communities across East Africa, the Horn, and beyond.
            </p>
            <div className="inline-flex flex-col sm:flex-row items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-50 rounded-xl border border-green-100">
              <span className="text-sm sm:text-base text-gray-700 font-medium">Contact us:</span>
              <a 
                href="mailto:hello@utuimpact.com" 
                className="text-sm sm:text-base text-green-600 hover:text-green-700 transition-colors font-semibold"
              >
                hello@utuimpact.com
              </a>
            </div>
          </div>
          <div className="pt-6 lg:pt-8 border-t border-gray-200 text-center">
            <p className="text-xs sm:text-sm text-gray-500 font-light px-4">
              © 2024 Utu Impact. Building bridges between vision and implementation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
