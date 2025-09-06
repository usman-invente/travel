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
  Bed,
  Bath,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Utensils,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Phone,
  Mail,
  Shield,
  Clock,
  CreditCard,
  Thermometer,
} from "lucide-react";

export default function HotelDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkinDate, setCheckinDate] = useState("");
  const [checkoutDate, setCheckoutDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState("standard");

  // Mock data - in real app, this would be fetched based on ID
  const hotel = {
    id: 1,
    name: "Santorini Blue Suites",
    location: "Oia, Santorini, Greece",
    type: "Luxury Resort",
    rating: 4.9,
    reviewCount: 1247,
    description: "Perched on the dramatic cliffs of Oia, Santorini Blue Suites offers unparalleled luxury with breathtaking views of the Aegean Sea and famous Santorini sunsets.",
    longDescription: "Experience the epitome of Cycladic luxury at Santorini Blue Suites, where traditional architecture meets modern sophistication. Each suite features a private infinity pool, spacious terraces, and panoramic caldera views. Our dedicated concierge team ensures every moment of your stay is extraordinary, from arranging private sunset yacht tours to securing reservations at the island's most exclusive restaurants.",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
    ],
    amenities: [
      { name: "Infinity Pool", icon: Waves, category: "Recreation" },
      { name: "Spa & Wellness", icon: Thermometer, category: "Wellness" },
      { name: "Fine Dining Restaurant", icon: Utensils, category: "Dining" },
      { name: "Fitness Center", icon: Dumbbell, category: "Fitness" },
      { name: "Free WiFi", icon: Wifi, category: "Technology" },
      { name: "Concierge Service", icon: Phone, category: "Service" },
      { name: "Valet Parking", icon: Car, category: "Transportation" },
      { name: "Room Service", icon: Coffee, category: "Service" },
      { name: "Airport Shuttle", icon: Car, category: "Transportation" },
      { name: "Laundry Service", icon: Shield, category: "Service" }
    ],
    roomTypes: [
      {
        id: "standard",
        name: "Deluxe Suite",
        size: "45 m²",
        occupancy: "2 guests",
        price: 320,
        originalPrice: 450,
        description: "Elegant suite with caldera view, marble bathroom, and private terrace",
        amenities: ["King bed", "Marble bathroom", "Private terrace", "Mini bar", "Safe"],
        images: ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"]
      },
      {
        id: "premium",
        name: "Infinity Pool Suite",
        size: "65 m²",
        occupancy: "2-3 guests",
        price: 580,
        originalPrice: 720,
        description: "Luxury suite with private infinity pool, outdoor living area, and panoramic views",
        amenities: ["Private infinity pool", "Outdoor living area", "King bed", "Walk-in shower", "Butler service"],
        images: ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"]
      },
      {
        id: "luxury",
        name: "Presidential Villa",
        size: "120 m²",
        occupancy: "4-6 guests",
        price: 1200,
        originalPrice: 1500,
        description: "Ultimate luxury villa with two bedrooms, private chef service, and exclusive amenities",
        amenities: ["2 bedrooms", "Private chef", "Personal concierge", "Wine cellar", "Helicopter pad access"],
        images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"]
      }
    ],
    policies: [
      { title: "Check-in", details: "3:00 PM - 12:00 AM" },
      { title: "Check-out", details: "12:00 PM" },
      { title: "Cancellation", details: "Free cancellation up to 48 hours before arrival" },
      { title: "Payment", details: "All major credit cards accepted" },
      { title: "Children", details: "Children under 12 stay free when using existing bedding" },
      { title: "Pets", details: "Pets not allowed" }
    ],
    nearbyAttractions: [
      { name: "Oia Castle", distance: "5 min walk", description: "Historic castle ruins with sunset views" },
      { name: "Ammoudi Bay", distance: "10 min walk", description: "Picturesque fishing village and restaurants" },
      { name: "Maritime Museum", distance: "3 min walk", description: "Local maritime history and culture" },
      { name: "Blue Dome Churches", distance: "2 min walk", description: "Iconic blue-domed churches" }
    ],
    reviews: [
      {
        name: "Jennifer Williams",
        rating: 5,
        date: "November 2024",
        title: "Perfect honeymoon destination",
        comment: "Absolutely magical stay! The infinity pool suite was breathtaking and the service was impeccable. Watching the sunset from our private terrace was unforgettable."
      },
      {
        name: "David Miller",
        rating: 5,
        date: "October 2024",
        title: "Luxury at its finest",
        comment: "Every detail was perfect. The staff went above and beyond to make our anniversary special. The restaurant has incredible food with amazing views."
      },
      {
        name: "Sophie Chen",
        rating: 4,
        date: "September 2024",
        title: "Beautiful but expensive",
        comment: "Stunning location and gorgeous rooms. The pool was amazing and the views unbeatable. A bit pricey but worth it for a special occasion."
      }
    ],
    facilities: [
      { category: "Dining", items: ["Caldera Restaurant", "Poolside Bar", "In-room Dining", "Wine Cellar"] },
      { category: "Recreation", items: ["Infinity Pool", "Private Beach Access", "Yacht Charter", "Helicopter Tours"] },
      { category: "Wellness", items: ["Spa Treatments", "Massage Services", "Yoga Classes", "Meditation Garden"] },
      { category: "Business", items: ["Meeting Room", "Business Center", "High-speed Internet", "Secretarial Services"] }
    ]
  };

  const selectedRoomType = hotel.roomTypes.find(room => room.id === selectedRoom);
  const nightsStay = checkinDate && checkoutDate ? 
    Math.ceil((new Date(checkoutDate).getTime() - new Date(checkinDate).getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const totalPrice = selectedRoomType ? selectedRoomType.price * nightsStay * rooms : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  const handleBookNow = () => {
    if (!checkinDate || !checkoutDate) {
      alert("Please select check-in and check-out dates");
      return;
    }
    
    const bookingData = {
      hotel: hotel.name,
      roomType: selectedRoomType?.name,
      checkin: checkinDate,
      checkout: checkoutDate,
      nights: nightsStay,
      rooms,
      guests,
      totalPrice
    };
    console.log("Booking:", bookingData);
    alert(`Booking ${hotel.name} for ${nightsStay} nights - Total: $${totalPrice.toLocaleString()}`);
  };

  const getAmenityIcon = (amenity: any) => {
    const Icon = amenity.icon;
    return <Icon className="w-5 h-5" />;
  };

  return (
    <Layout>
      {/* Hero Section with Image Gallery */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="relative h-full">
          <img
            src={hotel.images[currentImageIndex]}
            alt={hotel.name}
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
            {hotel.images.map((_, index) => (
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
            <Badge className="mb-2" variant="secondary">{hotel.type}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{hotel.name}</h1>
            <div className="flex items-center text-lg">
              <MapPin className="w-5 h-5 mr-2" />
              {hotel.location}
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
                <span className="font-semibold">{hotel.rating}</span>
                <span className="text-muted-foreground ml-1">({hotel.reviewCount} reviews)</span>
              </div>
              <Badge variant="outline">{hotel.type}</Badge>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About {hotel.name}</h2>
              <p className="text-muted-foreground mb-4">{hotel.description}</p>
              <p className="text-muted-foreground">{hotel.longDescription}</p>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="rooms" className="mb-8">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="rooms">Rooms</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
                <TabsTrigger value="policies">Policies</TabsTrigger>
                <TabsTrigger value="location">Location</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="rooms" className="mt-6">
                <div className="space-y-6">
                  {hotel.roomTypes.map((room) => (
                    <Card key={room.id} className={`border-2 ${selectedRoom === room.id ? 'border-primary' : 'border-gray-200'}`}>
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-6">
                          <img
                            src={room.images[0]}
                            alt={room.name}
                            className="w-full lg:w-64 h-48 object-cover rounded-lg"
                          />
                          <div className="flex-grow">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h3 className="text-xl font-semibold mb-1">{room.name}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span className="flex items-center">
                                    <Bed className="w-4 h-4 mr-1" />
                                    {room.size}
                                  </span>
                                  <span className="flex items-center">
                                    <Users className="w-4 h-4 mr-1" />
                                    {room.occupancy}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-primary">${room.price}</div>
                                {room.originalPrice && (
                                  <div className="text-sm text-muted-foreground line-through">
                                    ${room.originalPrice}
                                  </div>
                                )}
                                <div className="text-sm text-muted-foreground">per night</div>
                              </div>
                            </div>
                            <p className="text-muted-foreground mb-4">{room.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {room.amenities.map((amenity, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {amenity}
                                </Badge>
                              ))}
                            </div>
                            <Button
                              variant={selectedRoom === room.id ? "default" : "outline"}
                              onClick={() => setSelectedRoom(room.id)}
                            >
                              {selectedRoom === room.id ? "Selected" : "Select Room"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="amenities" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotel.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      {getAmenityIcon(amenity)}
                      <span className="ml-3">{amenity.name}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Facilities by Category</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {hotel.facilities.map((facility, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <h4 className="font-semibold mb-3">{facility.category}</h4>
                          <div className="space-y-1">
                            {facility.items.map((item, itemIndex) => (
                              <div key={itemIndex} className="flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                <span className="text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="policies" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {hotel.policies.map((policy, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{policy.title}</h3>
                        <p className="text-muted-foreground text-sm">{policy.details}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="location" className="mt-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-4">Nearby Attractions</h3>
                  <div className="space-y-4">
                    {hotel.nearbyAttractions.map((attraction, index) => (
                      <div key={index} className="flex items-start">
                        <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5" />
                        <div>
                          <h4 className="font-semibold">{attraction.name}</h4>
                          <p className="text-sm text-muted-foreground">{attraction.distance}</p>
                          <p className="text-sm">{attraction.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {hotel.reviews.map((review, index) => (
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
                        <h5 className="font-medium mb-2">{review.title}</h5>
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
                <h3 className="text-xl font-bold mb-4">Book Your Stay</h3>
                
                {/* Dates */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Check-in</label>
                    <input
                      type="date"
                      value={checkinDate}
                      onChange={(e) => setCheckinDate(e.target.value)}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Check-out</label>
                    <input
                      type="date"
                      value={checkoutDate}
                      onChange={(e) => setCheckoutDate(e.target.value)}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                {/* Guests and Rooms */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Rooms</label>
                    <select
                      value={rooms}
                      onChange={(e) => setRooms(Number(e.target.value))}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Room */}
                {selectedRoomType && (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Selected Room</h4>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-sm">{selectedRoomType.name}</div>
                        <div className="text-xs text-muted-foreground">{selectedRoomType.size} • {selectedRoomType.occupancy}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-primary">${selectedRoomType.price}</div>
                        <div className="text-xs text-muted-foreground">per night</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Price Breakdown */}
                {checkinDate && checkoutDate && nightsStay > 0 && selectedRoomType && (
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center mb-2 text-sm">
                      <span>${selectedRoomType.price} x {nightsStay} nights x {rooms} room{rooms > 1 ? 's' : ''}</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                    {selectedRoomType.originalPrice && (
                      <div className="flex justify-between items-center mb-2 text-sm">
                        <span className="text-green-600">Savings</span>
                        <span className="text-green-600">
                          ${((selectedRoomType.originalPrice - selectedRoomType.price) * nightsStay * rooms).toLocaleString()}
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
                  disabled={!checkinDate || !checkoutDate}
                >
                  Book Now
                </Button>

                <div className="space-y-3">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 mr-1" />
                    Free cancellation up to 48 hours
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      <Phone className="w-3 h-3 mr-1" />
                      Call Hotel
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
