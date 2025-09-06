import { useState } from "react";
import { Link } from "react-router-dom";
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
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Users,
  Bed,
  Bath,
  Calendar,
  Search,
  Filter,
  Heart,
  Share2,
  Shield,
} from "lucide-react";

export default function Hotels() {
  const [searchLocation, setSearchLocation] = useState("");
  const [checkinDate, setCheckinDate] = useState("");
  const [checkoutDate, setCheckoutDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [priceRange, setPriceRange] = useState([50, 500]);
  const [selectedFilters, setSelectedFilters] = useState({
    type: [],
    amenities: [],
    rating: []
  });

  const hotels = [
    {
      id: 1,
      name: "Santorini Blue Suites",
      location: "Oia, Santorini",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 320,
      originalPrice: 450,
      rating: 4.9,
      reviewCount: 1247,
      type: "Luxury Resort",
      amenities: ["Pool", "Spa", "WiFi", "Beach Access", "Restaurant"],
      description: "Stunning infinity pool suites overlooking the Aegean Sea with world-class service.",
      rooms: "Ocean View Suite",
      capacity: "2-4 guests",
      freeCancellation: true,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    },
    {
      id: 2,
      name: "Tokyo Grand Hotel",
      location: "Shibuya, Tokyo",
      image: "https://images.unsplash.com/photo-1455587734955-081b22074882?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 180,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 2156,
      type: "Business Hotel",
      amenities: ["WiFi", "Gym", "Restaurant", "Business Center", "Parking"],
      description: "Modern business hotel in the heart of Tokyo with excellent transport connections.",
      rooms: "Executive Room",
      capacity: "1-3 guests",
      freeCancellation: true,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1455587734955-081b22074882?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    },
    {
      id: 3,
      name: "Machu Picchu Lodge",
      location: "Aguas Calientes, Peru",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 240,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 789,
      type: "Eco Lodge",
      amenities: ["WiFi", "Restaurant", "Tour Desk", "Garden", "Heating"],
      description: "Eco-friendly lodge with stunning mountain views and easy access to Machu Picchu.",
      rooms: "Mountain View Room",
      capacity: "2 guests",
      freeCancellation: false,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    },
    {
      id: 4,
      name: "Bali Beach Resort",
      location: "Seminyak, Bali",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 150,
      originalPrice: 200,
      rating: 4.6,
      reviewCount: 1523,
      type: "Beach Resort",
      amenities: ["Pool", "Beach Access", "Spa", "WiFi", "Restaurant", "Bar"],
      description: "Tropical paradise with direct beach access and luxurious spa facilities.",
      rooms: "Beachfront Villa",
      capacity: "2-6 guests",
      freeCancellation: true,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    },
    {
      id: 5,
      name: "Swiss Alps Chalet",
      location: "Zermatt, Switzerland",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 380,
      originalPrice: null,
      rating: 4.9,
      reviewCount: 342,
      type: "Mountain Lodge",
      amenities: ["Ski Access", "Fireplace", "WiFi", "Restaurant", "Spa", "Parking"],
      description: "Luxury alpine chalet with direct ski access and breathtaking Matterhorn views.",
      rooms: "Alpine Suite",
      capacity: "2-8 guests",
      freeCancellation: true,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    },
    {
      id: 6,
      name: "New York City Boutique",
      location: "Manhattan, New York",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      price: 280,
      originalPrice: 350,
      rating: 4.5,
      reviewCount: 1876,
      type: "Boutique Hotel",
      amenities: ["WiFi", "Gym", "Restaurant", "Concierge", "Business Center"],
      description: "Stylish boutique hotel in the heart of Manhattan with personalized service.",
      rooms: "City View Room",
      capacity: "1-4 guests",
      freeCancellation: true,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ]
    }
  ];

  const hotelTypes = ["Luxury Resort", "Business Hotel", "Boutique Hotel", "Beach Resort", "Mountain Lodge", "Eco Lodge"];
  const amenityOptions = ["Pool", "Spa", "WiFi", "Gym", "Restaurant", "Beach Access", "Parking", "Bar"];
  const ratingOptions = ["4.5+", "4.0+", "3.5+"];

  const featuredHotels = hotels.filter(hotel => hotel.featured);
  const filteredHotels = hotels.filter(hotel => {
    if (searchLocation && !hotel.location.toLowerCase().includes(searchLocation.toLowerCase())) {
      return false;
    }
    if (hotel.price < priceRange[0] || hotel.price > priceRange[1]) {
      return false;
    }
    return true;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger the search
    console.log("Searching for hotels...", { searchLocation, checkinDate, checkoutDate, guests });
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "WiFi": return <Wifi className="w-4 h-4" />;
      case "Parking": return <Car className="w-4 h-4" />;
      case "Restaurant": return <Coffee className="w-4 h-4" />;
      case "Gym": return <Dumbbell className="w-4 h-4" />;
      case "Pool": return <Waves className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <Layout>
      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Perfect Stay
            </h1>
            <p className="text-xl text-blue-100">
              From luxury resorts to cozy lodges, discover accommodations that make your trip unforgettable
            </p>
          </div>

          {/* Hotel Search Form */}
          <form onSubmit={handleSearch} className="bg-white rounded-2xl p-6 max-w-5xl mx-auto shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-in
                </label>
                <input
                  type="date"
                  value={checkinDate}
                  onChange={(e) => setCheckinDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Check-out
                </label>
                <input
                  type="date"
                  value={checkoutDate}
                  onChange={(e) => setCheckoutDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Guests
                </label>
                <select 
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
              </div>
            </div>
            <Button type="submit" className="w-full mt-4 h-12 text-lg">
              <Search className="w-5 h-5 mr-2" />
              Search Hotels
            </Button>
          </form>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Hotels
            </h2>
            <p className="text-xl text-muted-foreground">
              Handpicked accommodations offering exceptional experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredHotels.map((hotel, index) => (
              <Card key={hotel.id} className={`group overflow-hidden hover:shadow-xl transition-all duration-300 ${index === 0 ? 'lg:col-span-2' : ''}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${index === 0 ? 'h-64' : 'h-48'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge className="absolute top-4 left-4 bg-secondary">
                    Featured
                  </Badge>
                  {hotel.originalPrice && (
                    <Badge className="absolute top-4 right-16 bg-red-500">
                      Save ${hotel.originalPrice - hotel.price}
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4 bg-white/80 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className={`font-bold mb-1 ${index === 0 ? 'text-2xl' : 'text-xl'}`}>
                      {hotel.name}
                    </h3>
                    <div className="flex items-center text-gray-200">
                      <MapPin className="w-4 h-4 mr-1" />
                      {hotel.location}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Listings with Filters */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Filter className="w-5 h-5" />
                    <h3 className="font-semibold">Filters</h3>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Price per night</h4>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000}
                      min={0}
                      step={25}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>

                  {/* Hotel Type */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Hotel Type</h4>
                    <div className="space-y-2">
                      {hotelTypes.map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox id={type} />
                          <label htmlFor={type} className="text-sm">
                            {type}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Amenities</h4>
                    <div className="space-y-2">
                      {amenityOptions.map((amenity) => (
                        <div key={amenity} className="flex items-center space-x-2">
                          <Checkbox id={amenity} />
                          <label htmlFor={amenity} className="text-sm flex items-center">
                            {getAmenityIcon(amenity)}
                            <span className="ml-2">{amenity}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Rating</h4>
                    <div className="space-y-2">
                      {ratingOptions.map((rating) => (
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

            {/* Hotel Results */}
            <div className="lg:col-span-3 mt-8 lg:mt-0">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Hotels ({filteredHotels.length} found)
                </h2>
                <Select defaultValue="recommended">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recommended">Recommended</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-6">
                {filteredHotels.map((hotel) => (
                  <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="md:flex">
                      <div className="md:w-1/3 relative">
                        <img
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-48 md:h-full object-cover"
                        />
                        {hotel.originalPrice && (
                          <Badge className="absolute top-3 left-3 bg-red-500">
                            -{Math.round(((hotel.originalPrice - hotel.price) / hotel.originalPrice) * 100)}%
                          </Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <CardContent className="md:w-2/3 p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-xl font-semibold text-foreground hover:text-primary cursor-pointer">
                                {hotel.name}
                              </h3>
                              <Badge variant="outline">{hotel.type}</Badge>
                            </div>
                            <div className="flex items-center text-muted-foreground">
                              <MapPin className="w-4 h-4 mr-1" />
                              {hotel.location}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              ${hotel.price}
                            </div>
                            {hotel.originalPrice && (
                              <div className="text-sm text-muted-foreground line-through">
                                ${hotel.originalPrice}
                              </div>
                            )}
                            <div className="text-sm text-muted-foreground">per night</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            <span className="font-medium">{hotel.rating}</span>
                            <span className="text-muted-foreground ml-1">
                              ({hotel.reviewCount} reviews)
                            </span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Bed className="w-4 h-4 mr-1" />
                            {hotel.rooms}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Users className="w-4 h-4 mr-1" />
                            {hotel.capacity}
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4">
                          {hotel.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {hotel.amenities.slice(0, 5).map((amenity, index) => (
                            <Badge key={index} variant="outline" className="text-xs flex items-center gap-1">
                              {getAmenityIcon(amenity)}
                              {amenity}
                            </Badge>
                          ))}
                          {hotel.amenities.length > 5 && (
                            <Badge variant="outline" className="text-xs">
                              +{hotel.amenities.length - 5} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            {hotel.freeCancellation && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                Free Cancellation
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Share2 className="w-4 h-4" />
                            </Button>
                            <Link to={`/hotel/${hotel.id}`}>
                              <Button size="sm">Book Now</Button>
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
                  Load More Hotels
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
