import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  Star,
  Calendar,
  Users,
  Camera,
  Thermometer,
  Clock,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Plane,
  Hotel,
  Car,
  Utensils,
  Wifi,
  Shield,
  CheckCircle,
  Phone,
  Mail,
} from "lucide-react";

export default function DestinationDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState("standard");
  const [travelers, setTravelers] = useState(2);
  const [departureDate, setDepartureDate] = useState("");

  // Mock data - in real app, this would be fetched based on ID
  const destination = {
    id: 1,
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    description: "Santorini is one of the most romantic and picturesque destinations in the world. Famous for its stunning sunsets, white-washed buildings perched on dramatic cliffs, and crystal-clear waters, this Greek island offers an unforgettable experience.",
    longDescription: "Santorini, officially known as Thira, is a volcanic island in the Cyclades group of the Greek islands. It was devastated by a volcanic eruption in the 16th century BC, creating its current half-moon shape and spectacular caldera. Today, it's renowned for its dramatic views, unique architecture, world-class wines, and some of the most beautiful sunsets on Earth.",
    images: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    ],
    rating: 4.9,
    reviewCount: 1247,
    bestTime: "April - October",
    temperature: "25°C (77°F)",
    currency: "Euro (EUR)",
    language: "Greek",
    timezone: "GMT+2",
    highlights: [
      "Oia sunset viewing",
      "Wine tasting tours",
      "Volcanic beach exploration",
      "Traditional villages",
      "Caldera boat trips",
      "Archaeological sites",
      "Local cuisine experience",
      "Luxury resort stays"
    ],
    activities: [
      {
        name: "Sunset in Oia",
        description: "Watch the world-famous sunset from the picturesque village of Oia",
        duration: "2 hours",
        price: 45,
      },
      {
        name: "Wine Tasting Tour",
        description: "Visit local wineries and taste unique volcanic wines",
        duration: "4 hours",
        price: 89,
      },
      {
        name: "Caldera Boat Trip",
        description: "Sail around the caldera and visit nearby islands",
        duration: "6 hours",
        price: 125,
      },
      {
        name: "Cooking Class",
        description: "Learn to cook traditional Greek dishes with local ingredients",
        duration: "3 hours",
        price: 75,
      }
    ],
    packages: [
      {
        id: "standard",
        name: "Standard Package",
        duration: "5 days / 4 nights",
        price: 1299,
        originalPrice: 1599,
        includes: [
          "4 nights hotel accommodation",
          "Daily breakfast",
          "Airport transfers",
          "Sunset tour in Oia",
          "Wine tasting experience",
          "24/7 customer support"
        ],
        notIncludes: [
          "International flights",
          "Lunch and dinner",
          "Personal expenses",
          "Travel insurance"
        ]
      },
      {
        id: "premium",
        name: "Premium Package",
        duration: "7 days / 6 nights",
        price: 2199,
        originalPrice: 2699,
        includes: [
          "6 nights luxury hotel accommodation",
          "All meals included",
          "Private airport transfers",
          "All major tours and activities",
          "Caldera boat trip",
          "Cooking class",
          "Spa treatment",
          "24/7 concierge service"
        ],
        notIncludes: [
          "International flights",
          "Personal expenses",
          "Travel insurance",
          "Optional excursions"
        ]
      },
      {
        id: "luxury",
        name: "Luxury Package",
        duration: "10 days / 9 nights",
        price: 3899,
        originalPrice: 4599,
        includes: [
          "9 nights 5-star resort accommodation",
          "All meals and premium beverages",
          "Private helicopter transfers",
          "All tours with private guide",
          "Yacht excursion",
          "Multiple spa treatments",
          "Photography session",
          "Personal travel coordinator"
        ],
        notIncludes: [
          "International flights",
          "Personal shopping",
          "Travel insurance"
        ]
      }
    ],
    weather: {
      jan: { high: 15, low: 9, rain: 12 },
      feb: { high: 15, low: 9, rain: 10 },
      mar: { high: 17, low: 11, rain: 8 },
      apr: { high: 20, low: 14, rain: 5 },
      may: { high: 24, low: 18, rain: 3 },
      jun: { high: 28, low: 22, rain: 1 },
      jul: { high: 30, low: 24, rain: 0 },
      aug: { high: 30, low: 24, rain: 0 },
      sep: { high: 27, low: 21, rain: 2 },
      oct: { high: 23, low: 17, rain: 6 },
      nov: { high: 19, low: 13, rain: 9 },
      dec: { high: 16, low: 10, rain: 12 }
    }
  };

  const currentPackage = destination.packages.find(p => p.id === selectedPackage);
  const totalPrice = currentPackage ? currentPackage.price * travelers : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % destination.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + destination.images.length) % destination.images.length);
  };

  const handleBookNow = () => {
    // In a real app, this would navigate to checkout
    const bookingData = {
      destination: destination.name,
      package: currentPackage?.name,
      travelers,
      departureDate,
      totalPrice
    };
    console.log("Booking:", bookingData);
    alert(`Booking ${destination.name} for ${travelers} travelers - Total: $${totalPrice.toLocaleString()}`);
  };

  return (
    <Layout>
      {/* Hero Section with Image Gallery */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="relative h-full">
          <img
            src={destination.images[currentImageIndex]}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
            onClick={prevImage}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
            onClick={nextImage}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {destination.images.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>

          {/* Overlay Content */}
          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-2">{destination.name}</h1>
            <div className="flex items-center text-xl">
              <MapPin className="w-5 h-5 mr-2" />
              {destination.country}, {destination.region}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-8 right-8 flex space-x-2">
            <Button variant="ghost" size="icon" className="bg-white/20 hover:bg-white/30 text-white">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="bg-white/20 hover:bg-white/30 text-white">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Quick Info */}
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
                <span className="font-semibold">{destination.rating}</span>
                <span className="text-muted-foreground ml-1">({destination.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Calendar className="w-5 h-5 mr-1" />
                Best: {destination.bestTime}
              </div>
              <div className="flex items-center text-muted-foreground">
                <Thermometer className="w-5 h-5 mr-1" />
                {destination.temperature}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About {destination.name}</h2>
              <p className="text-muted-foreground mb-4">{destination.description}</p>
              <p className="text-muted-foreground">{destination.longDescription}</p>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="highlights" className="mb-8">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="highlights">Highlights</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
                <TabsTrigger value="weather">Weather</TabsTrigger>
                <TabsTrigger value="info">Travel Info</TabsTrigger>
              </TabsList>
              
              <TabsContent value="highlights" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="activities" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {destination.activities.map((activity, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{activity.name}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{activity.description}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 mr-1" />
                            {activity.duration}
                          </div>
                          <div className="font-semibold text-primary">${activity.price}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="weather" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {Object.entries(destination.weather).map(([month, weather]) => (
                    <Card key={month}>
                      <CardContent className="p-4 text-center">
                        <h3 className="font-semibold mb-2 capitalize">{month}</h3>
                        <div className="text-sm">
                          <div className="text-orange-500">{weather.high}°C</div>
                          <div className="text-blue-500">{weather.low}°C</div>
                          <div className="text-muted-foreground">{weather.rain} days</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="info" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Essential Information</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Currency:</span>
                        <span>{destination.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Language:</span>
                        <span>{destination.language}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timezone:</span>
                        <span>{destination.timezone}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Need Help?</h3>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Travel Expert
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Mail className="w-4 h-4 mr-2" />
                        Email Support
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Book Your Trip</h3>
                
                {/* Package Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Choose Package</label>
                  <div className="space-y-2">
                    {destination.packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedPackage === pkg.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedPackage(pkg.id)}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold">{pkg.name}</h4>
                          <div className="text-right">
                            <div className="font-bold text-primary">${pkg.price}</div>
                            {pkg.originalPrice && (
                              <div className="text-xs text-muted-foreground line-through">
                                ${pkg.originalPrice}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">{pkg.duration}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Travelers */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Travelers</label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Traveler' : 'Travelers'}</option>
                    ))}
                  </select>
                </div>

                {/* Departure Date */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Departure Date</label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                {/* Package Details */}
                {currentPackage && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Package Includes</h4>
                    <div className="space-y-1">
                      {currentPackage.includes.slice(0, 4).map((item, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          <span>{item}</span>
                        </div>
                      ))}
                      {currentPackage.includes.length > 4 && (
                        <div className="text-sm text-muted-foreground">
                          +{currentPackage.includes.length - 4} more inclusions
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Total Price */}
                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span>Package cost ({travelers} travelers)</span>
                    <span>${(currentPackage?.price || 0) * travelers}</span>
                  </div>
                  {currentPackage?.originalPrice && (
                    <div className="flex justify-between items-center mb-2 text-sm">
                      <span className="text-green-600">You save</span>
                      <span className="text-green-600">
                        ${(currentPackage.originalPrice - currentPackage.price) * travelers}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* Book Button */}
                <Button
                  onClick={handleBookNow}
                  className="w-full h-12 text-lg"
                  disabled={!departureDate}
                >
                  Book Now
                </Button>

                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 mr-1" />
                    Free cancellation up to 48 hours
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
