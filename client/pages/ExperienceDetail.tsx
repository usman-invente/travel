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
  Clock,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Phone,
  Mail,
  Shield,
  AlertCircle,
  Mountain,
  Utensils,
  Car,
  Bed,
} from "lucide-react";

export default function ExperienceDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [participants, setParticipants] = useState(2);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");

  // Mock data - in real app, this would be fetched based on ID
  const experience = {
    id: 1,
    title: "Northern Lights Photography Tour",
    location: "Reykjavik, Iceland",
    category: "Adventure",
    difficulty: "Moderate",
    duration: "7 days",
    groupSize: "4-8 people",
    rating: 4.9,
    reviewCount: 156,
    price: 2299,
    originalPrice: 2899,
    description: "Capture the magical Aurora Borealis with professional photography guidance in Iceland's pristine wilderness. This exclusive tour combines the thrill of Northern Lights hunting with expert photography instruction.",
    longDescription: "Join us for an unforgettable journey through Iceland's winter wonderland as we chase the elusive Northern Lights. Led by professional photographers and local guides, this tour offers the perfect blend of adventure, education, and artistic expression. You'll learn advanced photography techniques while exploring some of Iceland's most spectacular locations, from dramatic coastlines to ancient glaciers.",
    images: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1549466362-56a9b5c79d35?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1446329813274-7c9036bd9a1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    ],
    highlights: [
      "Professional photography guidance",
      "Northern Lights hunting expeditions",
      "Visit to Blue Lagoon geothermal spa",
      "Ice cave exploration",
      "Traditional Icelandic cuisine",
      "All photography equipment provided",
      "Small group sizes for personalized attention",
      "Post-processing workshop"
    ],
    includes: [
      "7 nights accommodation in Reykjavik",
      "All meals as specified in itinerary",
      "Professional photography guide",
      "Transportation in heated vehicles",
      "Photography equipment rental",
      "Blue Lagoon entrance",
      "Ice cave tour",
      "Northern Lights excursions",
      "Post-processing workshop",
      "24/7 customer support"
    ],
    notIncludes: [
      "International flights to/from Iceland",
      "Travel insurance",
      "Personal expenses and souvenirs",
      "Alcoholic beverages",
      "Gratuities for guides",
      "Optional activities not mentioned"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Reykjavik",
        description: "Arrive in Reykjavik and check into your accommodation. Evening orientation and welcome dinner with the group.",
        activities: ["Airport pickup", "Hotel check-in", "Welcome dinner", "Equipment briefing"]
      },
      {
        day: 2,
        title: "Golden Circle & Photography Basics",
        description: "Explore Iceland's famous Golden Circle route while learning fundamental photography techniques.",
        activities: ["Þingvellir National Park", "Geysir geothermal area", "Gullfoss waterfall", "Photography workshop"]
      },
      {
        day: 3,
        title: "South Coast Adventure",
        description: "Journey along the dramatic south coast visiting iconic waterfalls and black sand beaches.",
        activities: ["Seljalandsfoss waterfall", "Skógafoss waterfall", "Reynisfjara black beach", "Northern Lights hunt"]
      },
      {
        day: 4,
        title: "Ice Cave Exploration",
        description: "Explore magnificent ice caves and learn specialized low-light photography techniques.",
        activities: ["Glacier hike", "Ice cave photography", "Lunch at glacier base", "Aurora forecast discussion"]
      },
      {
        day: 5,
        title: "Jökulsárlón Glacier Lagoon",
        description: "Visit the stunning glacier lagoon and photograph floating icebergs and seals.",
        activities: ["Jökulsárlón lagoon", "Diamond Beach", "Seal spotting", "Ice photography workshop"]
      },
      {
        day: 6,
        title: "Blue Lagoon & Final Aurora Hunt",
        description: "Relax at the famous Blue Lagoon and prepare for our final Northern Lights expedition.",
        activities: ["Blue Lagoon spa", "Relaxation time", "Final aurora hunt", "Celebration dinner"]
      },
      {
        day: 7,
        title: "Departure",
        description: "Post-processing workshop and farewell. Transfer to airport for departure.",
        activities: ["Photo editing workshop", "Image selection", "Farewell breakfast", "Airport transfer"]
      }
    ],
    equipment: [
      "Professional DSLR cameras",
      "Tripods and stabilizers",
      "Remote triggers",
      "Extra batteries and memory cards",
      "Headlamps and flashlights",
      "Weather protection gear",
      "Editing software access"
    ],
    requirements: [
      "Basic photography knowledge helpful but not required",
      "Good physical fitness for hiking",
      "Warm clothing for cold weather",
      "Valid passport and travel insurance",
      "Enthusiasm for adventure and learning"
    ],
    availableDates: [
      { date: "2024-12-15", price: 2299, availability: "Available" },
      { date: "2024-12-22", price: 2599, availability: "Limited" },
      { date: "2025-01-05", price: 2299, availability: "Available" },
      { date: "2025-01-12", price: 2299, availability: "Available" },
      { date: "2025-01-19", price: 2599, availability: "Limited" },
      { date: "2025-02-02", price: 2299, availability: "Available" },
      { date: "2025-02-09", price: 2299, availability: "Available" },
      { date: "2025-02-16", price: 2299, availability: "Available" }
    ],
    reviews: [
      {
        name: "Sarah Johnson",
        rating: 5,
        date: "November 2024",
        comment: "Absolutely incredible experience! The guides were knowledgeable and the photography instruction was top-notch. Saw the Northern Lights on 4 out of 7 nights!"
      },
      {
        name: "Mark Chen",
        rating: 5,
        date: "October 2024",
        comment: "Best trip I've ever taken. The ice caves were magical and I learned so much about photography. Small group made it very personal."
      },
      {
        name: "Elena Rodriguez",
        rating: 4,
        date: "September 2024",
        comment: "Amazing experience overall. Weather was challenging but that's part of the adventure. Guides did their best to find clear skies."
      }
    ]
  };

  const selectedDateObj = experience.availableDates.find(d => d.date === selectedDate);
  const currentPrice = selectedDateObj?.price || experience.price;
  const totalPrice = currentPrice * participants;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % experience.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + experience.images.length) % experience.images.length);
  };

  const handleBookNow = () => {
    if (!selectedDate) {
      alert("Please select a departure date");
      return;
    }
    
    const bookingData = {
      experience: experience.title,
      date: selectedDate,
      participants,
      totalPrice
    };
    console.log("Booking:", bookingData);
    alert(`Booking ${experience.title} for ${participants} participants on ${selectedDate} - Total: $${totalPrice.toLocaleString()}`);
  };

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
      {/* Hero Section with Image Gallery */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="relative h-full">
          <img
            src={experience.images[currentImageIndex]}
            alt={experience.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          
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
            {experience.images.map((_, index) => (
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
          <div className="absolute bottom-8 left-8 text-white max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <Badge className={getDifficultyColor(experience.difficulty)}>
                {experience.difficulty}
              </Badge>
              <Badge variant="outline" className="border-white text-white">
                {experience.category}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{experience.title}</h1>
            <div className="flex items-center text-lg">
              <MapPin className="w-5 h-5 mr-2" />
              {experience.location}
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
                <span className="font-semibold">{experience.rating}</span>
                <span className="text-muted-foreground ml-1">({experience.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Clock className="w-5 h-5 mr-1" />
                {experience.duration}
              </div>
              <div className="flex items-center text-muted-foreground">
                <Users className="w-5 h-5 mr-1" />
                {experience.groupSize}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Experience Overview</h2>
              <p className="text-muted-foreground mb-4">{experience.description}</p>
              <p className="text-muted-foreground">{experience.longDescription}</p>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="highlights" className="mb-8">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="highlights">Highlights</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="includes">Includes</TabsTrigger>
                <TabsTrigger value="requirements">Requirements</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="highlights" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {experience.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="itinerary" className="mt-6">
                <div className="space-y-6">
                  {experience.itinerary.map((day, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                            {day.day}
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-lg font-semibold mb-2">{day.title}</h3>
                            <p className="text-muted-foreground mb-3">{day.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {day.activities.map((activity, actIndex) => (
                                <Badge key={actIndex} variant="outline" className="text-xs">
                                  {activity}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="includes" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4 text-green-600">✓ What's Included</h3>
                    <div className="space-y-2">
                      {experience.includes.map((item, index) => (
                        <div key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4 text-red-600">✗ Not Included</h3>
                    <div className="space-y-2">
                      {experience.notIncludes.map((item, index) => (
                        <div key={index} className="flex items-start">
                          <AlertCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="requirements" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4">Equipment Provided</h3>
                    <div className="space-y-2">
                      {experience.equipment.map((item, index) => (
                        <div key={index} className="flex items-center">
                          <Camera className="w-4 h-4 text-primary mr-3" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Requirements</h3>
                    <div className="space-y-2">
                      {experience.requirements.map((requirement, index) => (
                        <div key={index} className="flex items-start">
                          <AlertCircle className="w-4 h-4 text-orange-500 mr-3 mt-0.5" />
                          <span className="text-sm">{requirement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {experience.reviews.map((review, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold">{review.name}</h4>
                            <div className="flex items-center mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-primary">
                    From ${experience.price}
                  </div>
                  {experience.originalPrice && (
                    <div className="text-sm text-muted-foreground line-through">
                      ${experience.originalPrice}
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">per person</div>
                </div>

                {/* Date Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Select Date</label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Choose departure date</option>
                    {experience.availableDates.map((dateObj) => (
                      <option key={dateObj.date} value={dateObj.date}>
                        {new Date(dateObj.date).toLocaleDateString()} - ${dateObj.price} ({dateObj.availability})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Participants */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Participants</label>
                  <select
                    value={participants}
                    onChange={(e) => setParticipants(Number(e.target.value))}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>

                {/* Price Breakdown */}
                {selectedDate && (
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span>${currentPrice} x {participants} participants</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                    {experience.originalPrice && currentPrice < experience.originalPrice && (
                      <div className="flex justify-between items-center mb-2 text-sm">
                        <span className="text-green-600">You save</span>
                        <span className="text-green-600">
                          ${((experience.originalPrice - currentPrice) * participants).toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                      <span>Total</span>
                      <span className="text-primary">${totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <Button
                  onClick={handleBookNow}
                  className="w-full h-12 text-lg mb-4"
                  disabled={!selectedDate}
                >
                  Book Experience
                </Button>

                <div className="space-y-3">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 mr-1" />
                    Free cancellation up to 7 days
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      <Phone className="w-3 h-3 mr-1" />
                      Call Expert
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      <Mail className="w-3 h-3 mr-1" />
                      Ask Question
                    </Button>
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
