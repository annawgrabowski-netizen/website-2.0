import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, Lightbulb, Target, Handshake, FileText, Settings } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-r from-emerald-900 via-green-800 to-teal-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 rounded-full">
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">Advancing Humanity Through Dignity</span>
          </div>
          <div className="flex justify-center mb-6">
            <img 
              src="/lovable-uploads/1d99bc19-78e2-498d-bbd1-1d67c1908032.png" 
              alt="Utu Impact Logo" 
              className="w-24 h-24 object-contain"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Utu Impact
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto leading-relaxed">
            A female-led consultancy rooted in the values of dignity (<em>utu</em>), community resilience, 
            and human-centered solutions for displaced communities across East Africa and the Horn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3">
              Learn About Our Work
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-900 px-8 py-3">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200">
              🌍 Who We Are
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Rooted in Humanity</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              "Utu" — the Swahili word for humanity — represents our core philosophy: advancing compassionate, 
              ethical, and context-sensitive solutions for displaced communities.
            </p>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              The Utu Impact team brings together over 20 years of combined experience in international development, 
              refugee programming, mental health, and community-based advocacy. Our team includes experts in project 
              management, monitoring, evaluation, accountability, and learning (MEAL), durable solutions, and advisory 
              services. With a strong footprint in the Horn of Africa and East Africa, and additional experience 
              across Europe and North America, the team is known for its ability to lead diverse initiatives, build 
              consensus among stakeholders, and design human-centered programs that foster resilience, dignity, and 
              impact. Utu Impact also collaborates with a dynamic network of refugee leaders, technical consultants, 
              and grassroots practitioners to deliver context-responsive, equity-driven solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Utu Impact is a female-led consultancy specializing in designing and implementing refugee-focused 
                programs across East Africa and the Horn, with a strong emphasis on advocacy, mental health, 
                durable solutions, and systems change.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With deep experience in humanitarian operations, refugee programming and integration, and policy 
                engagement, we partner with NGOs, UN agencies, governments, and grassroots actors to bridge gaps 
                between vision and implementation.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                The Utu Impact team brings together over 20 years of combined experience in international development, 
                refugee programming, mental health, and community-based advocacy. Our team includes experts in project 
                management, monitoring, evaluation, accountability, and learning (MEAL), durable solutions, and advisory 
                services. With a strong footprint in the Horn of Africa and East Africa, and additional experience 
                across Europe and North America, the team is known for its ability to lead diverse initiatives, build 
                consensus among stakeholders, and design human-centered programs that foster resilience, dignity, and 
                impact. Utu Impact also collaborates with a dynamic network of refugee leaders, technical consultants, 
                and grassroots practitioners to deliver context-responsive, equity-driven solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="text-sm">15+ Years Experience</Badge>
                <Badge variant="secondary" className="text-sm">East Africa & Horn</Badge>
                <Badge variant="secondary" className="text-sm">Female-Led</Badge>
                <Badge variant="secondary" className="text-sm">Community-Centered</Badge>
              </div>
            </div>
            
            <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-900">
                  <Heart className="w-6 h-6 text-green-600" />
                  Our Foundation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Lived Experience</h4>
                    <p className="text-sm text-gray-600">Centering refugee voices and community wisdom</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Evidence-Based Practice</h4>
                    <p className="text-sm text-gray-600">Grounded in research and proven methodologies</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Handshake className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Inclusive Development</h4>
                    <p className="text-sm text-gray-600">Fostering refugee resiliency and wellbeing</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-teal-100 text-teal-800 hover:bg-teal-200">
              🛠️ What We Do
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support across the humanitarian ecosystem, from strategic design to implementation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="text-lg">Strategic Program Design & Evaluation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Co-creating trauma-informed, rights-based programs that prioritize psychosocial, economic, 
                  educational and legal wellbeing of refugees with adaptive M&E frameworks.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-emerald-500">
              <CardHeader>
                <CardTitle className="text-lg">Mental Health & Psychosocial Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Culturally grounded mental health interventions for refugees and marginalized groups, 
                  including training, facilitation, and MHPSS integration.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-teal-500">
              <CardHeader>
                <CardTitle className="text-lg">Resource Mobilization & Fundraising</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Strengthening funding proposals, identifying aligned donors, and co-creating compelling 
                  grant applications to bridge community needs with institutional funding.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-green-600">
              <CardHeader>
                <CardTitle className="text-lg">Advocacy & Durable Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Policy research, capacity building, and advocacy support for local integration, 
                  voluntary return, resettlement, and inclusion pathways.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-emerald-600">
              <CardHeader>
                <CardTitle className="text-lg">Participatory Research & Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Inclusive research methods capturing refugee lived experiences, focus groups, 
                  and participatory planning that elevates community wisdom.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-teal-600">
              <CardHeader>
                <CardTitle className="text-lg">Facilitation & Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Expert facilitation incorporating trauma-informed, decolonial, and adult learning 
                  principles to create safe, generative spaces for collective insight.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5" />
                  MEAL (Monitoring, Evaluation, Accountability & Learning)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Comprehensive MEAL frameworks that ensure accountability to affected populations, 
                  evidence-based decision making, and continuous learning for program improvement.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-emerald-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Settings className="w-5 h-5" />
                  Program Implementation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  End-to-end program implementation support, from operational planning and team coordination 
                  to quality assurance and stakeholder management across humanitarian contexts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Utu Impact in Action Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-teal-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-teal-100 text-teal-800 hover:bg-teal-200">
              🧭 Utu Impact in Action
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real partnerships, meaningful change, and lasting impact across East Africa and beyond
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-green-900">UNHCR & Local NGOs (Kenya)</CardTitle>
                  <Badge variant="outline" className="border-green-300 text-green-700">Research</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Led participatory research on refugee youth mental health and integration challenges, 
                  producing actionable recommendations for improved services and policy advocacy.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-green-900">Resettlement Support Center (East Africa)</CardTitle>
                  <Badge variant="outline" className="border-green-300 text-green-700">Durable Solutions</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Coordinated durable solutions casework for refugee families and unaccompanied minors, 
                  managed protection referrals, and facilitated stakeholder collaboration with IOM, UNHCR, and host governments.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-green-900">Community Healing Workshops (Canada & Sweden)</CardTitle>
                  <Badge variant="outline" className="border-green-300 text-green-700">MHPSS</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Designed and facilitated healing-centered, culturally anchored workshops for refugee and 
                  Indigenous men, focusing on identity, resilience, and trauma recovery.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-green-900">Resource Mobilization for Refugee-Led Initiatives</CardTitle>
                  <Badge variant="outline" className="border-green-300 text-green-700">Capacity Building</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Supported refugee-led organizations and grassroots initiatives in identifying funding opportunities, 
                  co-developing grant proposals, and securing institutional and community-based support.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-green-900">Youth Empowerment Programming (Sweden & Kenya)</CardTitle>
                  <Badge variant="outline" className="border-green-300 text-green-700">Youth Development</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Delivered workshops, training, and mentorship for refugee youth, supporting personal agency, 
                  social cohesion, and access to vocational opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-emerald-900 via-green-800 to-teal-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Create Impact Together?</h2>
          <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
            Let's work together to design compassionate, ethical, and context-sensitive solutions 
            that center dignity and human resilience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-900 hover:bg-green-50 px-8 py-3">
              Start a Conversation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-900 px-8 py-3">
              Learn More About Utu
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-gray-300">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src="/lovable-uploads/1d99bc19-78e2-498d-bbd1-1d67c1908032.png" 
              alt="Utu Impact Logo" 
              className="w-8 h-8 object-contain"
            />
            <h3 className="text-2xl font-bold text-white">Utu Impact</h3>
          </div>
          <p className="mb-6 max-w-2xl mx-auto">
            Advancing humanity through dignity, community resilience, and human-centered solutions 
            for displaced communities across East Africa and the Horn.
          </p>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-sm text-gray-400">
              © 2024 Utu Impact. Building bridges between vision and implementation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
