import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Users,
  Award,
  Heart,
  MapPin,
  Star,
  Shield,
  Clock,
  Plane,
  Camera,
  Mountain,
  Waves,
  Coffee,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, value: "1M+", label: "Happy Travelers" },
    { icon: MapPin, value: "500+", label: "Destinations" },
    { icon: Star, value: "4.9", label: "Average Rating" },
    { icon: Award, value: "15+", label: "Years Experience" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Travel",
      description: "We believe travel transforms lives and creates lasting memories. Our passion drives us to curate exceptional experiences.",
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "Your safety is our priority. We partner with trusted providers and offer 24/7 support for peace of mind.",
    },
    {
      icon: Globe,
      title: "Global Expertise",
      description: "With local experts worldwide, we provide authentic insights and insider knowledge for every destination.",
    },
    {
      icon: Clock,
      title: "Personalized Service",
      description: "Every traveler is unique. We tailor our services to match your preferences, budget, and travel style.",
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Former travel journalist with 20+ years exploring the world. Sarah founded Wanderlust to share her passion for authentic travel experiences.",
    },
    {
      name: "Marcus Chen",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Operations expert ensuring seamless travel experiences. Marcus brings efficiency and attention to detail to every journey.",
    },
    {
      name: "Elena Rodriguez",
      role: "Head of Destinations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Travel curator with deep knowledge of global destinations. Elena designs our signature experiences and cultural immersions.",
    },
    {
      name: "James Wilson",
      role: "Technology Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Tech innovator making travel booking effortless. James leads our digital transformation and user experience initiatives.",
    },
  ];

  const milestones = [
    {
      year: "2009",
      title: "Company Founded",
      description: "Started as a small travel blog sharing hidden gems and authentic experiences.",
    },
    {
      year: "2012",
      title: "First 1000 Travelers",
      description: "Reached our first milestone of helping 1000 travelers discover amazing destinations.",
    },
    {
      year: "2015",
      title: "Global Expansion",
      description: "Expanded to cover all continents with local partners and expert guides.",
    },
    {
      year: "2018",
      title: "Digital Platform Launch",
      description: "Launched our comprehensive digital platform for seamless travel planning.",
    },
    {
      year: "2021",
      title: "Sustainable Travel Initiative",
      description: "Introduced our sustainability program promoting responsible and eco-friendly travel.",
    },
    {
      year: "2024",
      title: "1M+ Travelers Served",
      description: "Proud to have helped over 1 million travelers create unforgettable memories.",
    },
  ];

  const certifications = [
    { name: "IATA Certified", description: "International Air Transport Association certified travel agency" },
    { name: "ASTA Member", description: "American Society of Travel Advisors professional member" },
    { name: "Sustainable Tourism", description: "Certified for sustainable and responsible tourism practices" },
    { name: "ISO 9001:2015", description: "Quality management system certification" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            About Wanderlust
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Inspiring travel experiences since 2009
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            At Wanderlust, we believe that travel is one of life's greatest teachers. Our mission is to create 
            transformative travel experiences that connect people with different cultures, inspire personal growth, 
            and foster a deeper understanding of our beautiful world.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're not just a travel company—we're your partners in discovery, committed to crafting journeys 
            that exceed expectations and create memories that last a lifetime.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center text-white">
                  <Icon className="w-12 h-12 mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground">
              Milestones that shaped our story
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 w-20 text-right mr-6">
                  <Badge className="bg-primary text-white px-3 py-1">
                    {milestone.year}
                  </Badge>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground">
              The passionate people behind your perfect journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Certifications & Recognition
            </h2>
            <p className="text-xl text-muted-foreground">
              Trusted by industry leaders and certified for excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{cert.name}</h3>
                  <p className="text-muted-foreground text-sm">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let our travel experts help you plan the perfect adventure. Get in touch with us today!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" variant="secondary" className="px-8 py-4">
              <Mail className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
              <Phone className="w-5 h-5 mr-2" />
              Call Expert
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div>
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-blue-100">hello@wanderlust.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-blue-100">+1 (555) 123-4567</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-blue-100">123 Travel Street, Adventure City</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
