import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  MapPin,
  Users,
  Plane,
  Hotel,
  Car,
  Camera,
  Shield,
  CreditCard,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Globe,
} from "lucide-react";

export default function BookNow() {
  const [activeTab, setActiveTab] = useState("flights");
  const [bookingData, setBookingData] = useState({
    // Flight data
    flightFrom: "",
    flightTo: "",
    departureDate: "",
    returnDate: "",
    passengers: "1",
    flightClass: "economy",
    
    // Hotel data
    hotelDestination: "",
    hotelCheckIn: "",
    hotelCheckOut: "",
    hotelGuests: "1",
    hotelRooms: "1",
    
    // Package data
    packageDestination: "",
    packageDeparture: "",
    packageDuration: "7",
    packageTravelers: "2",
    packageType: "adventure",
    
    // Personal data
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const [bookingStep, setBookingStep] = useState(1);

  const updateBookingData = (field: string, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };

  const popularDestinations = [
    { name: "Paris, France", image: "🇫🇷", deals: "From $899" },
    { name: "Tokyo, Japan", image: "🇯🇵", deals: "From $1,299" },
    { name: "Bali, Indonesia", image: "🇮🇩", deals: "From $699" },
    { name: "New York, USA", image: "🇺🇸", deals: "From $599" },
    { name: "London, UK", image: "🇬🇧", deals: "From $799" },
    { name: "Sydney, Australia", image: "🇦🇺", deals: "From $1,199" },
  ];

  const packageTypes = [
    { id: "adventure", name: "Adventure Tours", icon: Camera, description: "Thrilling outdoor activities" },
    { id: "luxury", name: "Luxury Escapes", icon: Star, description: "Premium accommodations & services" },
    { id: "cultural", name: "Cultural Journeys", icon: Globe, description: "Immersive local experiences" },
    { id: "family", name: "Family Packages", icon: Users, description: "Kid-friendly activities & accommodations" },
  ];

  const renderStepContent = () => {
    if (bookingStep === 1) {
      return (
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="flights" className="flex items-center gap-2">
                <Plane className="w-4 h-4" />
                Flights
              </TabsTrigger>
              <TabsTrigger value="hotels" className="flex items-center gap-2">
                <Hotel className="w-4 h-4" />
                Hotels
              </TabsTrigger>
              <TabsTrigger value="packages" className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Packages
              </TabsTrigger>
            </TabsList>

            <TabsContent value="flights" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">From</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Departure city"
                      value={bookingData.flightFrom}
                      onChange={(e) => updateBookingData("flightFrom", e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">To</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Destination city"
                      value={bookingData.flightTo}
                      onChange={(e) => updateBookingData("flightTo", e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Departure Date</label>
                  <Input
                    type="date"
                    value={bookingData.departureDate}
                    onChange={(e) => updateBookingData("departureDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Return Date</label>
                  <Input
                    type="date"
                    value={bookingData.returnDate}
                    onChange={(e) => updateBookingData("returnDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Passengers</label>
                  <Select value={bookingData.passengers} onValueChange={(value) => updateBookingData("passengers", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Passenger</SelectItem>
                      <SelectItem value="2">2 Passengers</SelectItem>
                      <SelectItem value="3">3 Passengers</SelectItem>
                      <SelectItem value="4">4+ Passengers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Class</label>
                <Select value={bookingData.flightClass} onValueChange={(value) => updateBookingData("flightClass", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="economy">Economy</SelectItem>
                    <SelectItem value="premium">Premium Economy</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="first">First Class</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="hotels" className="space-y-4 mt-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Hotel destination"
                    value={bookingData.hotelDestination}
                    onChange={(e) => updateBookingData("hotelDestination", e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Check-in Date</label>
                  <Input
                    type="date"
                    value={bookingData.hotelCheckIn}
                    onChange={(e) => updateBookingData("hotelCheckIn", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Check-out Date</label>
                  <Input
                    type="date"
                    value={bookingData.hotelCheckOut}
                    onChange={(e) => updateBookingData("hotelCheckOut", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Guests</label>
                  <Select value={bookingData.hotelGuests} onValueChange={(value) => updateBookingData("hotelGuests", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Guest</SelectItem>
                      <SelectItem value="2">2 Guests</SelectItem>
                      <SelectItem value="3">3 Guests</SelectItem>
                      <SelectItem value="4">4+ Guests</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rooms</label>
                  <Select value={bookingData.hotelRooms} onValueChange={(value) => updateBookingData("hotelRooms", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Room</SelectItem>
                      <SelectItem value="2">2 Rooms</SelectItem>
                      <SelectItem value="3">3 Rooms</SelectItem>
                      <SelectItem value="4">4+ Rooms</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="packages" className="space-y-4 mt-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Package Type</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {packageTypes.map((pkg) => {
                    const Icon = pkg.icon;
                    return (
                      <button
                        key={pkg.id}
                        onClick={() => updateBookingData("packageType", pkg.id)}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          bookingData.packageType === pkg.id
                            ? "border-primary bg-primary/5"
                            : "border-gray-200 hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-5 h-5 text-primary" />
                          <div>
                            <h3 className="font-medium">{pkg.name}</h3>
                            <p className="text-sm text-muted-foreground">{pkg.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Package destination"
                    value={bookingData.packageDestination}
                    onChange={(e) => updateBookingData("packageDestination", e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Departure Date</label>
                  <Input
                    type="date"
                    value={bookingData.packageDeparture}
                    onChange={(e) => updateBookingData("packageDeparture", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration</label>
                  <Select value={bookingData.packageDuration} onValueChange={(value) => updateBookingData("packageDuration", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3 Days</SelectItem>
                      <SelectItem value="5">5 Days</SelectItem>
                      <SelectItem value="7">7 Days</SelectItem>
                      <SelectItem value="10">10 Days</SelectItem>
                      <SelectItem value="14">14 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Travelers</label>
                  <Select value={bookingData.packageTravelers} onValueChange={(value) => updateBookingData("packageTravelers", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Traveler</SelectItem>
                      <SelectItem value="2">2 Travelers</SelectItem>
                      <SelectItem value="3">3 Travelers</SelectItem>
                      <SelectItem value="4">4+ Travelers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      );
    } else if (bookingStep === 2) {
      return (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Personal Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">First Name</label>
              <Input
                placeholder="Enter first name"
                value={bookingData.firstName}
                onChange={(e) => updateBookingData("firstName", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Last Name</label>
              <Input
                placeholder="Enter last name"
                value={bookingData.lastName}
                onChange={(e) => updateBookingData("lastName", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={bookingData.email}
                onChange={(e) => updateBookingData("email", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={bookingData.phone}
                onChange={(e) => updateBookingData("phone", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Special Requests (Optional)</label>
            <textarea
              className="w-full p-3 border border-input rounded-md resize-none h-24"
              placeholder="Any special requirements or requests for your trip..."
              value={bookingData.specialRequests}
              onChange={(e) => updateBookingData("specialRequests", e.target.value)}
            />
          </div>
        </div>
      );
    } else {
      return (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Payment & Confirmation</h3>
          
          <Card className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h4 className="font-semibold">Booking Summary</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="font-medium">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Traveler</span>
                  <span className="font-medium">{bookingData.firstName} {bookingData.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium">{bookingData.email}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount</span>
                  <span className="text-primary">$1,299</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h4 className="font-semibold mb-4">Payment Method</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Card Number</label>
                    <Input placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cardholder Name</label>
                    <Input placeholder="Name on card" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Expiry Date</label>
                    <Input placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">CVV</label>
                    <Input placeholder="123" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-accent/5 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Book Your Dream Trip
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create unforgettable memories with our carefully curated travel experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Booking Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">
                      Step {bookingStep} of 3
                    </CardTitle>
                    <div className="flex space-x-2">
                      {[1, 2, 3].map((step) => (
                        <div
                          key={step}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            step <= bookingStep
                              ? "bg-primary text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {step < bookingStep ? <CheckCircle className="w-4 h-4" /> : step}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {renderStepContent()}

                  <div className="flex justify-between pt-6">
                    <Button
                      variant="outline"
                      onClick={handlePrevStep}
                      disabled={bookingStep === 1}
                    >
                      Previous
                    </Button>
                    {bookingStep < 3 ? (
                      <Button onClick={handleNextStep}>
                        Next Step
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button className="bg-green-600 hover:bg-green-700">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Complete Booking
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Popular Destinations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Popular Destinations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {popularDestinations.slice(0, 4).map((dest, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{dest.image}</span>
                        <div>
                          <p className="font-medium text-sm">{dest.name}</p>
                          <p className="text-xs text-primary">{dest.deals}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full text-sm">
                    View All Destinations
                  </Button>
                </CardContent>
              </Card>

              {/* Help & Support */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="w-6 h-6 text-primary" />
                    <h3 className="font-semibold">Need Help?</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our travel experts are here to help you plan the perfect trip.
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full text-sm">
                      Live Chat
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Or call us at +1 (555) 123-TRIP
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Security Features */}
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span className="text-sm">SSL Encrypted</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Secure Payment</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-green-500" />
                      <span className="text-sm">24/7 Support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
