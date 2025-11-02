import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, Lightbulb, Target, Handshake, FileText, Settings, DollarSign, TrendingUp } from "lucide-react";

const Index = () => {
  const scrollToImpactSection = () => {
    const impactSection = document.getElementById('our-impact');
    if (impactSection) {
      impactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openEmailClient = () => {
    window.location.href = 'mailto:hello@utuimpact.com';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div></div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</a>
              <a href="#our-impact" className="text-gray-600 hover:text-gray-900 transition-colors">Impact</a>
              <Button 
                size="sm" 
                className="bg-primary hover:bg-green-700 text-white"
                onClick={openEmailClient}
              >
                Partner With Us
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-green-900 via-green-800 to-green-700">
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/20">
              <Globe className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Advancing Humanity Through Dignity</span>
            </div>
            
            <div className="flex items-center justify-center gap-12 mb-8">
              <img 
                src="/lovable-uploads/050eba0b-0c05-463f-81c2-3198a2ba8fd8.png" 
                alt="Utu Impact Logo" 
                className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 object-contain"
              />
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-light text-white leading-tight">
                Making
                <br />
                <span className="text-green-100 font-medium">Communities</span>
                <br />
                More Meaningful
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
              A female-led consultancy rooted in the values of dignity (<em className="text-green-100">utu</em>), community resilience, 
              and human-centered solutions for communities across East Africa, the Horn of Africa, and beyond.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-gray-900 hover:bg-gray-50 px-8 py-4 text-lg font-medium"
                onClick={scrollToImpactSection}
              >
                Learn About Our Work
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-medium"
                onClick={openEmailClient}
              >
                Partner With Us
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section id="about" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <span>Who We Are</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
                Rooted in{" "}
                <span className="text-green-600 font-medium">Humanity</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                "Utu" — the Swahili word for humanity — represents our core philosophy: advancing compassionate, 
                ethical, and context-sensitive solutions for communities. We translate our expertise into practical insights, tools, and strategies that help our partners design and implement impactful solutions. Utu Impact advises NGOs, international organizations, companies, foundations, and governments on how to foster meaningful change—strengthening communities, advancing equity, and creating systems that reflect our shared humanity.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-2xl"></div>
            </div>
          </div>
          
          <div className="mt-16 space-y-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Lived Experience</h3>
                <p className="text-gray-600">Centering community voices and local wisdom in every solution</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Evidence-Based Practice</h3>
                <p className="text-gray-600">Grounded in research and proven methodologies that work</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Inclusive Development</h3>
                <p className="text-gray-600">Fostering community resiliency and wellbeing through dignity</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Utu Impact is a female-led consultancy that delivers innovative, people-centered solutions across diverse sectors. We specialize in business strategy, finance, program design, MEAL, and organizational development, with a strong emphasis on social impact, mental health, and systems change. With extensive experience spanning humanitarian operations, community development, and corporate consulting, we advise NGOs, UN agencies, governments, companies, and foundations on how to align vision with effective implementation.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">20+ Years Experience</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">East Africa & Horn</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">Female-Led</Badge>
                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">Community-Centered</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="services" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              <span>What We Do</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
              Our <span className="text-green-600 font-medium">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive support across the humanitarian ecosystem, from strategic design to implementation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Strategy & Organizational Development</h3>
                <p className="text-gray-600 leading-relaxed">
                  Designing adaptive strategies that align vision with practice, we help organizations clarify priorities, strengthen governance, and improve operational efficiency. Through co-created roadmaps, change management, and strategic foresight, we support partners to innovate, scale impact, and build systems that are both values-driven and results-oriented.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Financial Management & Sustainability</h3>
                <p className="text-gray-600 leading-relaxed">
                  Building resilient financial systems for organizations and community initiatives through transparent budgeting, financial planning, and risk management. We support partners with grant compliance, financial reporting, and sustainable resource allocation strategies that ensure long-term impact and accountability.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Lightbulb className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Strategic Program Design & Evaluation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Co-creating trauma-informed, rights-based programs that prioritize psychosocial, economic, 
                  educational and legal wellbeing of communities with adaptive M&E frameworks.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Heart className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Mental Health & Psychosocial Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  Culturally grounded mental health interventions for communities and marginalized groups, 
                  including training, facilitation, and MHPSS integration.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Resource Mobilization & Fundraising</h3>
                <p className="text-gray-600 leading-relaxed">
                  Strengthening funding proposals, identifying aligned donors, and co-creating compelling 
                  grant applications to bridge community needs with institutional funding.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Participatory Research & Engagement</h3>
                <p className="text-gray-600 leading-relaxed">
                  Inclusive research methods capturing community lived experiences, focus groups, 
                  and participatory planning that elevates local wisdom and knowledge.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Handshake className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Capacity Building</h3>
                <p className="text-gray-600 leading-relaxed">
                  Expert facilitation incorporating trauma-informed, decolonial, and adult, children, and youth tailored learning 
                  principles to create safe, generative spaces for collective insight.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">MEAL (Monitoring, Evaluation, Accountability & Learning)</h3>
                <p className="text-gray-600 leading-relaxed">
                  Comprehensive MEAL frameworks that ensure accountability to affected populations, 
                  evidence-based decision making, and continuous learning for program improvement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Utu Impact in Action Section */}
      <section id="our-impact" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              <span>Utu Impact in Action</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
              Our <span className="text-green-600 font-medium">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real partnerships, meaningful change, and lasting impact across East Africa and beyond
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Local NGOs (Kenya)</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">Research</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Led participatory research on youth mental health and community integration challenges, 
                producing actionable recommendations for improved services and policy advocacy.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Refugee Resettlement (East Africa)</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">Durable Solutions</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Coordinated durable solutions casework for vulnerable families and unaccompanied minors, 
                managed protection referrals, and facilitated stakeholder collaboration with international organizations and governments.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Community Healing Workshops (Canada & Sweden)</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">MHPSS</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Designed and facilitated healing-centered, culturally anchored workshops for marginalized and 
                Indigenous men, focusing on identity, resilience, and trauma recovery.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Resource Mobilization for Community-Led Initiatives</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">Capacity Building</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Supported community-led organizations and grassroots initiatives in identifying funding opportunities, 
                co-developing grant proposals, and securing institutional and community-based support.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Youth Empowerment Programming (Sweden & Kenya)</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">Youth Development</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Delivered workshops, training, and mentorship for marginalized youth, supporting personal agency, 
                social cohesion, and access to vocational opportunities.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Strategic Advising & Finance</h3>
                <Badge className="bg-green-100 text-green-800 border-green-200">Strategic Advising</Badge>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Provide strategic advising to NGOs and social enterprises to holistically strengthen finance and operations. 
                Developed frameworks and tools to align finance functions with organizational objectives, enhance donor compliance, 
                and optimize resource allocation for long-term sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-green-900 via-green-800 to-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-light mb-8 leading-tight">
            Ready to Create 
            <span className="block text-green-100 font-medium">Impact Together?</span>
          </h2>
          <p className="text-xl mb-12 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Let's work together to design compassionate, ethical, and context-sensitive solutions 
            that center dignity and human resilience.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-gray-900 hover:bg-gray-50 px-8 py-4 text-lg font-medium"
              onClick={openEmailClient}
            >
              Start a Conversation
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-medium"
            >
              Learn More About Utu
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <img 
                src="/lovable-uploads/1d99bc19-78e2-498d-bbd1-1d67c1908032.png" 
                alt="Utu Impact Logo" 
                className="w-12 h-12 object-contain"
              />
              <h3 className="text-2xl font-medium text-gray-900">Utu Impact</h3>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Advancing humanity through dignity, community resilience, and human-centered solutions 
              for communities across East Africa, the Horn, and beyond.
            </p>
            <p className="text-gray-900 font-medium mt-4">
              Contact us: <a href="mailto:hello@utuimpact.com" className="text-green-600 hover:text-green-700 transition-colors">hello@utuimpact.com</a>
            </p>
          </div>
          <div className="pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              © 2024 Utu Impact. Building bridges between vision and implementation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
