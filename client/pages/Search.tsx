import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Star,
  Calendar,
  Users,
  Filter,
  SlidersHorizontal,
  Clock,
  Heart,
  Share2,
} from "lucide-react";

export default function Search() {
  const [searchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState([500, 3000]);
  const [selectedFilters, setSelectedFilters] = useState({
    duration: [],
    rating: [],
    category: [],
    amenities: []
  });

  // Get search parameters
  const query = searchParams.get("q") || "";
  const departure = searchParams.get("departure") || "";
  const travelers = searchParams.get("travelers") || "1";

  const searchResults = [
    {
      id: 1,
      name: "Magical Santorini Escape",
      location: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1299,
      originalPrice: 1599,
      rating: 4.9,
      reviewCount: 284,
      duration: "7 days",
      category: "Beach & Islands",
      description: "Experience breathtaking sunsets, pristine beaches, and charming white-washed villages in this Greek paradise.",
      highlights: ["Private sunset tour", "Wine tasting", "Beach access", "Traditional cuisine"],
      difficulty: "Easy",
      groupSize: "2-12 people",
    },
    {
      id: 2,
      name: "Kyoto Cultural Journey",
      location: "Kyoto, Japan",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1899,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 156,
      duration: "10 days",
      category: "Cultural",
      description: "Immerse yourself in ancient Japanese culture with temple visits, tea ceremonies, and traditional experiences.",
      highlights: ["Temple visits", "Tea ceremony", "Cherry blossoms", "Traditional crafts"],
      difficulty: "Easy",
      groupSize: "4-16 people",
    },
    {
      id: 3,
      name: "Machu Picchu Adventure",
      location: "Cusco, Peru",
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 2199,
      originalPrice: null,
      rating: 4.9,
      reviewCount: 198,
      duration: "8 days",
      category: "Adventure",
      description: "Trek through the Sacred Valley and discover the ancient wonder of Machu Picchu with expert guides.",
      highlights: ["Machu Picchu tour", "Sacred Valley", "Inca Trail", "Local communities"],
      difficulty: "Moderate",
      groupSize: "6-14 people",
    },
    {
      id: 4,
      name: "Bali Tropical Paradise",
      location: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 999,
      originalPrice: 1299,
      rating: 4.7,
      reviewCount: 342,
      duration: "6 days",
      category: "Beach & Islands",
      description: "Relax in tropical paradise with pristine beaches, ancient temples, and vibrant local culture.",
      highlights: ["Beach activities", "Temple tours", "Rice terraces", "Spa treatments"],
      difficulty: "Easy",
      groupSize: "2-10 people",
    },
    {
      id: 5,
      name: "Swiss Alps Adventure",
      location: "Interlaken, Switzerland",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 2599,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 127,
      duration: "9 days",
      category: "Adventure",
      description: "Experience the majestic Swiss Alps with hiking, cable car rides, and stunning mountain vistas.",
      highlights: ["Mountain hiking", "Cable car rides", "Alpine lakes", "Traditional villages"],
      difficulty: "Moderate",
      groupSize: "4-12 people",
    },
    {
      id: 6,
      name: "Morocco Desert Experience",
      location: "Marrakech, Morocco",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae436d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 1599,
      originalPrice: 1899,
      rating: 4.6,
      reviewCount: 213,
      duration: "7 days",
      category: "Cultural",
      description: "Explore vibrant souks, ride camels in the Sahara, and experience the magic of Moroccan culture.",
      highlights: ["Sahara desert", "Camel trekking", "Traditional souks", "Berber culture"],
      difficulty: "Moderate",
      groupSize: "6-16 people",
    }
  ];

  const categories = ["Beach & Islands", "Cultural", "Adventure", "Wildlife", "City Breaks"];
  const durations = ["1-3 days", "4-7 days", "8-14 days", "15+ days"];
  const ratings = ["4.5+", "4.0+", "3.5+"];

  const filteredResults = searchResults.filter(result => {
    if (query && !result.name.toLowerCase().includes(query.toLowerCase()) && 
        !result.location.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (result.price < priceRange[0] || result.price > priceRange[1]) {
      return false;
    }
    return true;
  });

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen">
        {/* Search Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-2xl font-bold text-foreground">
                  {query ? `Search Results for "${query}"` : "Search Adventures"}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {filteredResults.length} adventures found
                  {departure && ` for ${departure}`}
                  {travelers !== "1" && ` • ${travelers} travelers`}
                </p>
              </div>
              
              {/* Quick Search Form */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search destinations..."
                  className="px-4 py-2 border border-gray-200 rounded-lg text-foreground bg-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-muted-foreground"
                  defaultValue={query}
                />
                <Button>Update Search</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <SlidersHorizontal className="w-5 h-5" />
                    <h3 className="font-semibold">Filters</h3>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Price Range</h4>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={5000}
                      min={0}
                      step={100}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Categories</h4>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox id={category} />
                          <label htmlFor={category} className="text-sm">
                            {category}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Duration</h4>
                    <div className="space-y-2">
                      {durations.map((duration) => (
                        <div key={duration} className="flex items-center space-x-2">
                          <Checkbox id={duration} />
                          <label htmlFor={duration} className="text-sm">
                            {duration}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Rating</h4>
                    <div className="space-y-2">
                      {ratings.map((rating) => (
                        <div key={rating} className="flex items-center space-x-2">
                          <Checkbox id={rating} />
                          <label htmlFor={rating} className="text-sm flex items-center">
                            <Star className="w-3 h-3 mr-1 fill-current text-yellow-400" />
                            {rating}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Results */}
            <div className="lg:col-span-3 mt-8 lg:mt-0">
              {/* Sort Options */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <p className="text-muted-foreground mb-2 sm:mb-0">
                  Showing {filteredResults.length} results
                </p>
                <Select defaultValue="recommended">
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recommended">Recommended</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Results Grid */}
              <div className="space-y-6">
                {filteredResults.map((result) => (
                  <Card key={result.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="md:flex">
                      <div className="md:w-1/3 relative">
                        <img
                          src={result.image}
                          alt={result.name}
                          className="w-full h-48 md:h-full object-cover"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                        {result.originalPrice && (
                          <Badge className="absolute bottom-3 left-3 bg-red-500">
                            Save ${result.originalPrice - result.price}
                          </Badge>
                        )}
                      </div>
                      
                      <CardContent className="md:w-2/3 p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground hover:text-primary cursor-pointer">
                              {result.name}
                            </h3>
                            <div className="flex items-center text-muted-foreground mt-1">
                              <MapPin className="w-4 h-4 mr-1" />
                              {result.location}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              ${result.price}
                            </div>
                            {result.originalPrice && (
                              <div className="text-sm text-muted-foreground line-through">
                                ${result.originalPrice}
                              </div>
                            )}
                            <div className="text-sm text-muted-foreground">per person</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            <span className="font-medium">{result.rating}</span>
                            <span className="text-muted-foreground ml-1">
                              ({result.reviewCount} reviews)
                            </span>
                          </div>
                          <Badge variant="secondary">{result.category}</Badge>
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="w-4 h-4 mr-1" />
                            {result.duration}
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4 line-clamp-2">
                          {result.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {result.highlights.slice(0, 3).map((highlight, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                          {result.highlights.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{result.highlights.length - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {result.groupSize}
                            </div>
                            <div>Difficulty: {result.difficulty}</div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Share2 className="w-4 h-4" />
                            </Button>
                            <Link to={`/experience/${result.id}`}>
                              <Button size="sm">View Details</Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Load More Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
