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
  Camera,
  Thermometer,
  Calendar,
  Users,
  ArrowRight,
  Filter,
  Search,
} from "lucide-react";

export default function Destinations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("all");

  const destinations = [
    {
      id: 1,
      name: "Santorini",
      country: "Greece",
      continent: "europe",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $1,299",
      rating: 4.9,
      reviewCount: 284,
      bestTime: "Apr - Oct",
      temperature: "25°C",
      description: "Famous for its stunning sunsets, white-washed buildings, and crystal-clear waters.",
      highlights: ["Sunset views", "Wine tasting", "Beach clubs", "Traditional villages"],
      featured: true,
    },
    {
      id: 2,
      name: "Kyoto",
      country: "Japan",
      continent: "asia",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $1,899",
      rating: 4.8,
      reviewCount: 156,
      bestTime: "Mar - May",
      temperature: "22°C",
      description: "Ancient capital with thousands of temples, traditional gardens, and cultural heritage.",
      highlights: ["Cherry blossoms", "Temple visits", "Tea ceremonies", "Traditional crafts"],
      featured: true,
    },
    {
      id: 3,
      name: "Machu Picchu",
      country: "Peru",
      continent: "americas",
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $2,199",
      rating: 4.9,
      reviewCount: 198,
      bestTime: "May - Sep",
      temperature: "18°C",
      description: "Ancient Incan citadel perched high in the Andes Mountains.",
      highlights: ["Inca Trail", "Sacred Valley", "Ancient ruins", "Mountain views"],
      featured: true,
    },
    {
      id: 4,
      name: "Bali",
      country: "Indonesia",
      continent: "asia",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $999",
      rating: 4.7,
      reviewCount: 342,
      bestTime: "Apr - Oct",
      temperature: "28°C",
      description: "Tropical paradise with pristine beaches, ancient temples, and vibrant culture.",
      highlights: ["Beach resorts", "Rice terraces", "Temple tours", "Spa treatments"],
      featured: false,
    },
    {
      id: 5,
      name: "Serengeti",
      country: "Tanzania",
      continent: "africa",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $3,299",
      rating: 4.8,
      reviewCount: 127,
      bestTime: "Jun - Oct",
      temperature: "24°C",
      description: "World-famous wildlife sanctuary and the stage for the Great Migration.",
      highlights: ["Safari drives", "Big Five", "Migration", "Luxury lodges"],
      featured: false,
    },
    {
      id: 6,
      name: "Swiss Alps",
      country: "Switzerland",
      continent: "europe",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $2,599",
      rating: 4.8,
      reviewCount: 89,
      bestTime: "Dec - Mar",
      temperature: "2°C",
      description: "Majestic mountain ranges perfect for skiing, hiking, and scenic railways.",
      highlights: ["Skiing", "Mountain hiking", "Cable cars", "Alpine villages"],
      featured: false,
    },
    {
      id: 7,
      name: "Morocco",
      country: "Morocco",
      continent: "africa",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae436d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $1,599",
      rating: 4.6,
      reviewCount: 213,
      bestTime: "Oct - Apr",
      temperature: "26°C",
      description: "Exotic blend of ancient traditions, bustling souks, and Sahara Desert.",
      highlights: ["Desert camping", "Souks", "Riads", "Berber culture"],
      featured: false,
    },
    {
      id: 8,
      name: "New York",
      country: "USA",
      continent: "americas",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: "From $1,799",
      rating: 4.5,
      reviewCount: 456,
      bestTime: "Apr - Jun",
      temperature: "20°C",
      description: "The city that never sleeps, with iconic landmarks and world-class culture.",
      highlights: ["Broadway", "Museums", "Central Park", "Shopping"],
      featured: false,
    },
  ];

  const continents = [
    { id: "all", name: "All Destinations", count: destinations.length },
    { id: "europe", name: "Europe", count: destinations.filter(d => d.continent === "europe").length },
    { id: "asia", name: "Asia", count: destinations.filter(d => d.continent === "asia").length },
    { id: "americas", name: "Americas", count: destinations.filter(d => d.continent === "americas").length },
    { id: "africa", name: "Africa", count: destinations.filter(d => d.continent === "africa").length },
  ];

  const featuredDestinations = destinations.filter(d => d.featured);
  
  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = searchQuery === "" || 
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesContinent = selectedContinent === "all" || destination.continent === selectedContinent;
    return matchesSearch && matchesContinent;
  });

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
            Explore Amazing Destinations
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Discover your next adventure from our curated collection of world-class destinations
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search destinations or countries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            
            <Tabs value={selectedContinent} onValueChange={setSelectedContinent} className="w-full lg:w-auto">
              <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:flex">
                {continents.map(continent => (
                  <TabsTrigger key={continent.id} value={continent.id} className="text-sm">
                    {continent.name}
                    <Badge variant="secondary" className="ml-2 hidden sm:inline-flex">
                      {continent.count}
                    </Badge>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Destinations
            </h2>
            <p className="text-xl text-muted-foreground">
              Our most popular and highly-rated destinations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredDestinations.map((destination, index) => (
              <Card key={destination.id} className={`group overflow-hidden hover:shadow-xl transition-all duration-300 ${index === 0 ? 'lg:row-span-2' : ''}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${index === 0 ? 'h-96' : 'h-48'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge className="absolute top-4 left-4 bg-primary">
                    Featured
                  </Badge>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{destination.name}</h3>
                    <p className="text-gray-200">{destination.country}</p>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center bg-white/90 rounded-full px-2 py-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium ml-1">{destination.rating}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Destinations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-foreground">
              All Destinations ({filteredDestinations.length})
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                Sort by Price
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDestinations.map((destination) => (
              <Card key={destination.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="relative overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 flex items-center bg-white/90 rounded-full px-2 py-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium ml-1">{destination.rating}</span>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {destination.name}
                      </h3>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        {destination.country}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{destination.price}</div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {destination.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-1" />
                        Best: {destination.bestTime}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Thermometer className="w-4 h-4 mr-1" />
                        {destination.temperature}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {destination.highlights.slice(0, 2).map((highlight, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {destination.reviewCount} reviews
                    </span>
                    <Link to={`/destination/${destination.id}`}>
                      <Button size="sm" variant="outline">
                        Explore
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No destinations found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Can't Find Your Dream Destination?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let our travel experts create a custom itinerary just for you
          </p>
          <Button size="lg" variant="secondary" className="px-8 py-4">
            Contact Travel Experts
          </Button>
        </div>
      </section>
    </Layout>
  );
}
