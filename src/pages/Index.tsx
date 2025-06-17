
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, Lightbulb, Target, Handshake, BookOpen, Briefcase, Megaphone, GraduationCap, Wrench } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-r from-blue-900 via-indigo-800 to-purple-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 rounded-full">
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">Empowering Communities Through Development</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Horn of Africa Consulting
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            A specialized consultancy dedicated to empowering communities across the Horn of Africa through 
            comprehensive project management, advocacy, education, and vocational training programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
              Explore Our Services
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-900 px-8 py-3">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              🌍 Who We Are
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Committed to Community Empowerment</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Horn of Africa Consulting is a specialized development consultancy focused on creating sustainable 
              impact through community-centered solutions across the Horn of Africa region.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                We are dedicated to empowering communities through comprehensive development programs that address 
                critical needs in education, vocational training, advocacy, and sustainable project implementation.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our approach combines international best practices with deep local knowledge, ensuring that our 
                interventions are culturally appropriate, sustainable, and community-driven.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="text-sm">Community-Centered</Badge>
                <Badge variant="secondary" className="text-sm">Horn of Africa Focus</Badge>
                <Badge variant="secondary" className="text-sm">Sustainable Impact</Badge>
                <Badge variant="secondary" className="text-sm">Local Expertise</Badge>
              </div>
            </div>
            
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Heart className="w-6 h-6 text-blue-600" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Community Empowerment</h4>
                    <p className="text-sm text-gray-600">Building local capacity and fostering self-reliance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Sustainable Development</h4>
                    <p className="text-sm text-gray-600">Creating lasting positive change through strategic interventions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Handshake className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Partnership Approach</h4>
                    <p className="text-sm text-gray-600">Collaborating with local stakeholders and international partners</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-indigo-100 text-indigo-800 hover:bg-indigo-200">
              🛠️ Our Services
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Comprehensive Development Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Delivering integrated services that address the multifaceted challenges facing communities in the Horn of Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                  <CardTitle className="text-lg">Project Management</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Comprehensive project lifecycle management from conception to completion, ensuring efficient 
                  resource utilization and successful delivery of development initiatives.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-indigo-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-indigo-600" />
                  <CardTitle className="text-lg">Project Implementation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Strategic execution of development programs with focus on community engagement, 
                  sustainability, and measurable impact across diverse sectors.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-purple-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Megaphone className="w-6 h-6 text-purple-600" />
                  <CardTitle className="text-lg">Advocacy</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Policy advocacy and community mobilization to address systemic challenges and 
                  promote sustainable development at local and regional levels.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-blue-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  <CardTitle className="text-lg">Education Projects</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Innovative educational programs designed to improve literacy, numeracy, and critical thinking 
                  skills while promoting cultural preservation and community values.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-indigo-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Wrench className="w-6 h-6 text-indigo-600" />
                  <CardTitle className="text-lg">Vocational Training</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Skills development programs that equip community members with marketable skills, 
                  entrepreneurship training, and pathways to economic independence.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-purple-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="w-6 h-6 text-purple-600" />
                  <CardTitle className="text-lg">Capacity Building</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Strengthening local organizations and institutions through training, mentorship, 
                  and technical assistance to ensure long-term sustainability.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-indigo-100 text-indigo-800 hover:bg-indigo-200">
              📈 Our Impact
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Creating Lasting Change</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable outcomes and sustainable improvements across communities in the Horn of Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <Card className="text-center bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-600">500+</CardTitle>
                <CardDescription>Community Members Trained</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-indigo-600">25+</CardTitle>
                <CardDescription>Projects Implemented</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-purple-600">15+</CardTitle>
                <CardDescription>Partner Organizations</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-600">8</CardTitle>
                <CardDescription>Countries Served</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-blue-900">Educational Infrastructure Development</CardTitle>
                  <Badge variant="outline" className="border-blue-300 text-blue-700">Education</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Established 12 community learning centers across rural areas, providing access to quality 
                  education for over 300 children and adult literacy programs for 150 community members.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-blue-900">Women's Economic Empowerment Initiative</CardTitle>
                  <Badge variant="outline" className="border-blue-300 text-blue-700">Vocational Training</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Trained 200+ women in entrepreneurship and vocational skills including tailoring, agriculture, 
                  and small business management, resulting in 85% increased household income.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-blue-900">Community Health Advocacy Program</CardTitle>
                  <Badge variant="outline" className="border-blue-300 text-blue-700">Advocacy</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Successfully advocated for improved healthcare access, resulting in the establishment of 
                  3 new health clinics and training of 50 community health workers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 via-indigo-800 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Partner with us to create sustainable change and empower communities across the Horn of Africa. 
            Together, we can build a brighter future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-3">
              Start a Partnership
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-gray-300">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Globe className="w-8 h-8 text-blue-400" />
            <h3 className="text-2xl font-bold text-white">Horn of Africa Consulting</h3>
          </div>
          <p className="mb-6 max-w-2xl mx-auto">
            Empowering communities through comprehensive development solutions, advocacy, education, 
            and vocational training across the Horn of Africa.
          </p>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-sm text-gray-400">
              © 2024 Horn of Africa Consulting. Building sustainable futures through community empowerment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
