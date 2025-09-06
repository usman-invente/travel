import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  Star,
  Clock,
  Users,
  Camera,
  Mountain,
  Waves,
  Utensils,
  Compass,
  Heart,
  Calendar,
  TrendingUp,
} from "lucide-react";

export default function Experiences() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const experienceCategories = [
    { id: "all", name: "All Experiences", icon: Compass },
    { id: "adventure", name: "Adventure", icon: Mountain },
    { id: "cultural", name: "Cultural", icon: Camera },
    { id: "beach", name: "Beach & Islands", icon: Waves },
    { id: "food", name: "Food & Wine", icon: Utensils },
    { id: "wellness", name: "Wellness", icon: Heart },
  ];

  const experiences = [
    {
      id: 1,
      title: "Northern Lights Photography Tour",
      location: "Iceland",
      category: "adventure",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 2299,
      duration: "7 days",
      rating: 4.9,
      reviewCount: 156,
      groupSize: "4-8 people",
      difficulty: "Moderate",
      description: "Capture the magical Aurora Borealis with professional photography guidance in Iceland's pristine wilderness.",
      highlights: ["Professional photo guidance", "Hot springs", "Ice caves", "Traditional Icelandic cuisine"],
      includes: ["Accommodation", "Meals", "Photography equipment", "Expert guide"],
      featured: true,
    },
    {
      id: 2,
      title: "Tuscany Wine & Cooking Experience",
      location: "Italy",
      category: "food",
      image: "https://images.unsplash.com/photo-1586370434639-0fe43b2d32d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1899,
      duration: "5 days",
      rating: 4.8,
      reviewCount: 234,
      groupSize: "6-12 people",
      difficulty: "Easy",
      description: "Immerse yourself in Tuscan culture through cooking classes, wine tastings, and countryside exploration.",
      highlights: ["Cooking classes", "Wine cellar tours", "Countryside drives", "Local markets"],
      includes: ["Villa accommodation", "All meals", "Wine tastings", "Cooking materials"],
      featured: true,
    },
    {
      id: 3,
      title: "Japanese Tea Ceremony & Zen Experience",
      location: "Kyoto, Japan",
      category: "cultural",
      image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1599,
      duration: "6 days",
      rating: 4.9,
      reviewCount: 98,
      groupSize: "4-10 people",
      difficulty: "Easy",
      description: "Discover the art of Japanese tea ceremony and experience authentic Zen meditation in historic temples.",
      highlights: ["Tea ceremony lessons", "Temple meditation", "Traditional gardens", "Kaiseki dining"],
      includes: ["Traditional ryokan", "Tea ceremony materials", "Temple visits", "Cultural guide"],
      featured: true,
    },
    {
      id: 4,
      title: "Maldives Overwater Bungalow Retreat",
      location: "Maldives",
      category: "beach",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 3499,
      duration: "8 days",
      rating: 4.7,
      reviewCount: 189,
      groupSize: "2-4 people",
      difficulty: "Easy",
      description: "Ultimate luxury in overwater bungalows with crystal-clear waters and pristine coral reefs.",
      highlights: ["Overwater bungalows", "Snorkeling", "Spa treatments", "Private beach access"],
      includes: ["Luxury accommodation", "All meals", "Water activities", "Spa treatments"],
      featured: false,
    },
    {
      id: 5,
      title: "Himalayan Trekking Adventure",
      location: "Nepal",
      category: "adventure",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 2799,
      duration: "14 days",
      rating: 4.8,
      reviewCount: 76,
      groupSize: "6-12 people",
      difficulty: "Challenging",
      description: "Trek through the majestic Himalayas with experienced guides and witness breathtaking mountain vistas.",
      highlights: ["Everest Base Camp", "Sherpa culture", "Mountain vistas", "Traditional villages"],
      includes: ["Trekking permits", "Professional guides", "Accommodation", "All meals"],
      featured: false,
    },
    {
      id: 6,
      title: "Bali Yoga & Wellness Retreat",
      location: "Ubud, Bali",
      category: "wellness",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1299,
      duration: "7 days",
      rating: 4.6,
      reviewCount: 267,
      groupSize: "8-16 people",
      difficulty: "Easy",
      description: "Rejuvenate your mind and body with daily yoga sessions, spa treatments, and healthy cuisine.",
      highlights: ["Daily yoga classes", "Spa treatments", "Healthy cuisine", "Meditation sessions"],
      includes: ["Wellness resort", "All meals", "Yoga equipment", "Spa treatments"],
      featured: false,
    },
    {
      id: 7,
      title: "Moroccan Desert Camel Trek",
      location: "Sahara Desert, Morocco",
      category: "adventure",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae436d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1799,
      duration: "6 days",
      rating: 4.7,
      reviewCount: 143,
      groupSize: "6-14 people",
      difficulty: "Moderate",
      description: "Journey through the Sahara Desert on camelback and sleep under the stars in luxury desert camps.",
      highlights: ["Camel trekking", "Desert camping", "Berber culture", "Stargazing"],
      includes: ["Desert camp", "Camel guides", "Traditional meals", "Cultural activities"],
      featured: false,
    },
    {
      id: 8,
      title: "Greek Island Hopping Culinary Tour",
      location: "Greek Islands",
      category: "food",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 2199,
      duration: "9 days",
      rating: 4.8,
      reviewCount: 201,
      groupSize: "8-16 people",
      difficulty: "Easy",
      description: "Explore multiple Greek islands while discovering authentic local cuisine and traditional cooking methods.",
      highlights: ["Island hopping", "Cooking classes", "Local tavernas", "Wine tastings"],
      includes: ["Inter-island transport", "Accommodation", "Cooking classes", "Some meals"],
      featured: false,
    }
  ];

  const featuredExperiences = experiences.filter(exp => exp.featured);
  
  const filteredExperiences = selectedCategory === "all" 
    ? experiences 
    : experiences.filter(exp => exp.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800";
      case "Moderate": return "bg-yellow-100 text-yellow-800";
      case "Challenging": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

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
            Unique Travel Experiences
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Curated adventures that create lasting memories and transform perspectives
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 gap-2">
              {experienceCategories.map(category => {
                const Icon = category.icon;
                return (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.name}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Featured Experiences */}
      {selectedCategory === "all" && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Featured Experiences
                </h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Our most popular and highly-rated travel experiences
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredExperiences.map((experience, index) => (
                <Card key={experience.id} className={`group overflow-hidden hover:shadow-xl transition-all duration-300 ${index === 0 ? 'lg:col-span-2' : ''}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${index === 0 ? 'h-64' : 'h-48'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-secondary">
                      Featured
                    </Badge>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className={`font-bold mb-1 ${index === 0 ? 'text-2xl' : 'text-xl'}`}>
                        {experience.title}
                      </h3>
                      <div className="flex items-center text-gray-200">
                        <MapPin className="w-4 h-4 mr-1" />
                        {experience.location}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center bg-white/90 rounded-full px-2 py-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium ml-1">{experience.rating}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Experiences */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-foreground">
              {selectedCategory === "all" ? "All Experiences" : experienceCategories.find(c => c.id === selectedCategory)?.name} 
              <span className="text-muted-foreground ml-2">({filteredExperiences.length})</span>
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Sort by Price
              </Button>
              <Button variant="outline" size="sm">
                Sort by Rating
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredExperiences.map((experience) => (
              <Card key={experience.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="lg:flex">
                  <div className="lg:w-2/5 relative overflow-hidden">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="w-full h-48 lg:h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className={`absolute top-3 left-3 ${getDifficultyColor(experience.difficulty)}`}>
                      {experience.difficulty}
                    </Badge>
                  </div>
                  
                  <CardContent className="lg:w-3/5 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {experience.title}
                        </h3>
                        <div className="flex items-center text-muted-foreground text-sm mb-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          {experience.location}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-bold text-primary">
                          ${experience.price}
                        </div>
                        <div className="text-sm text-muted-foreground">per person</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-3 text-sm">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span className="font-medium">{experience.rating}</span>
                        <span className="text-muted-foreground ml-1">
                          ({experience.reviewCount})
                        </span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1" />
                        {experience.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Users className="w-4 h-4 mr-1" />
                        {experience.groupSize}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm line-clamp-2">
                      {experience.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Highlights:</h4>
                      <div className="flex flex-wrap gap-1">
                        {experience.highlights.slice(0, 3).map((highlight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                        {experience.highlights.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{experience.highlights.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-xs text-muted-foreground">
                        Includes: {experience.includes.slice(0, 2).join(", ")}
                        {experience.includes.length > 2 && "..."}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Save
                        </Button>
                        <Link to={`/experience/${experience.id}`}>
                          <Button size="sm">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Create Your Custom Experience
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Don't see what you're looking for? Let us design a unique experience tailored to your interests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="px-8 py-4">
              Plan Custom Trip
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
              Speak to Expert
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
