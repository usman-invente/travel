import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plane,
  Clock,
  Users,
  Luggage,
  Wifi,
  Coffee,
  Monitor,
  ArrowRight,
  Calendar,
  MapPin,
  Filter,
  SortAsc,
  RefreshCw,
  Star,
  Shield,
} from "lucide-react";

export default function Flights() {
  const [tripType, setTripType] = useState("roundtrip");
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [cabinClass, setCabinClass] = useState("economy");

  const flights = [
    {
      id: 1,
      airline: "Wanderlust Airlines",
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      flightNumber: "WL 1234",
      from: "New York (JFK)",
      to: "London (LHR)",
      departTime: "14:30",
      arriveTime: "02:15+1",
      duration: "7h 45m",
      stops: "Non-stop",
      price: 589,
      originalPrice: 729,
      cabinClass: "Economy",
      aircraft: "Boeing 787",
      amenities: ["WiFi", "Entertainment", "Meals", "Power Outlets"],
      baggage: "1 checked bag included",
      cancellation: "Free cancellation",
      rating: 4.5,
      features: ["On-time performance", "Comfortable seats", "Great service"],
    },
    {
      id: 2,
      airline: "Sky Connect",
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      flightNumber: "SC 5678",
      from: "New York (JFK)",
      to: "London (LHR)",
      departTime: "18:45",
      arriveTime: "06:30+1",
      duration: "7h 45m",
      stops: "Non-stop",
      price: 642,
      originalPrice: null,
      cabinClass: "Economy",
      aircraft: "Airbus A350",
      amenities: ["WiFi", "Entertainment", "Meals", "Extra Legroom"],
      baggage: "1 checked bag included",
      cancellation: "Free cancellation",
      rating: 4.3,
      features: ["Premium economy space", "Latest aircraft", "Award-winning service"],
    },
    {
      id: 3,
      airline: "Global Wings",
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      flightNumber: "GW 9012",
      from: "New York (JFK)",
      to: "London (LHR)",
      departTime: "22:15",
      arriveTime: "09:45+1",
      duration: "7h 30m",
      stops: "Non-stop",
      price: 695,
      originalPrice: 845,
      cabinClass: "Premium Economy",
      aircraft: "Boeing 777",
      amenities: ["WiFi", "Entertainment", "Premium Meals", "Priority Boarding"],
      baggage: "2 checked bags included",
      cancellation: "Free cancellation",
      rating: 4.6,
      features: ["Lie-flat seats", "Gourmet dining", "Priority service"],
    },
    {
      id: 4,
      airline: "Budget Air",
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      flightNumber: "BA 3456",
      from: "New York (JFK)",
      to: "London (LHR)",
      departTime: "08:20",
      arriveTime: "15:45",
      duration: "9h 25m",
      stops: "1 stop (Dublin)",
      price: 425,
      originalPrice: null,
      cabinClass: "Economy",
      aircraft: "Airbus A320",
      amenities: ["Entertainment", "Snacks"],
      baggage: "Carry-on only",
      cancellation: "No refund",
      rating: 3.9,
      features: ["Lowest price", "Frequent flights", "Basic service"],
    },
    {
      id: 5,
      airline: "Luxury Airways",
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      flightNumber: "LA 7890",
      from: "New York (JFK)",
      to: "London (LHR)",
      departTime: "19:30",
      arriveTime: "07:15+1",
      duration: "7h 45m",
      stops: "Non-stop",
      price: 1299,
      originalPrice: 1599,
      cabinClass: "Business",
      aircraft: "Boeing 787 Dreamliner",
      amenities: ["WiFi", "Flat-bed seats", "Gourmet dining", "Lounge access"],
      baggage: "3 checked bags included",
      cancellation: "Flexible cancellation",
      rating: 4.8,
      features: ["Flat-bed seats", "5-star service", "Premium lounge"],
    }
  ];

  const airlines = ["All Airlines", "Wanderlust Airlines", "Sky Connect", "Global Wings", "Budget Air", "Luxury Airways"];
  const cabinClasses = ["Economy", "Premium Economy", "Business", "First"];
  const stopOptions = ["Non-stop", "1 stop", "2+ stops"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching flights...", { tripType, fromLocation, toLocation, departDate, returnDate, passengers, cabinClass });
  };

  const swapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "WiFi": return <Wifi className="w-4 h-4" />;
      case "Entertainment": return <Monitor className="w-4 h-4" />;
      case "Meals": case "Premium Meals": case "Gourmet dining": return <Coffee className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  const getCabinClassColor = (cabinClass: string) => {
    switch (cabinClass) {
      case "Economy": return "bg-blue-100 text-blue-800";
      case "Premium Economy": return "bg-purple-100 text-purple-800";
      case "Business": return "bg-orange-100 text-orange-800";
      case "First": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout>
      {/* Hero Section with Flight Search */}
      <section className="relative bg-gradient-to-r from-sky-600 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find the Best Flight Deals
            </h1>
            <p className="text-xl text-sky-100">
              Compare prices from hundreds of airlines and book your perfect flight
            </p>
          </div>

          {/* Flight Search Form */}
          <Card className="max-w-6xl mx-auto">
            <CardContent className="p-6">
              {/* Trip Type Tabs */}
              <Tabs value={tripType} onValueChange={setTripType} className="mb-6">
                <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:flex">
                  <TabsTrigger value="roundtrip">Round Trip</TabsTrigger>
                  <TabsTrigger value="oneway">One Way</TabsTrigger>
                  <TabsTrigger value="multicity">Multi-City</TabsTrigger>
                </TabsList>
              </Tabs>

              <form onSubmit={handleSearch}>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
                  {/* From Location */}
                  <div className="md:col-span-1 relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      From
                    </label>
                    <input
                      type="text"
                      placeholder="Departure city"
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {/* Swap Button */}
                  <div className="flex items-end pb-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={swapLocations}
                      className="rounded-full"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* To Location */}
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      To
                    </label>
                    <input
                      type="text"
                      placeholder="Destination city"
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {/* Departure Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Departure
                    </label>
                    <input
                      type="date"
                      value={departDate}
                      onChange={(e) => setDepartDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {/* Return Date */}
                  {tripType === "roundtrip" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Return
                      </label>
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  )}

                  {/* Passengers */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Passengers
                    </label>
                    <select 
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="1">1 Passenger</option>
                      <option value="2">2 Passengers</option>
                      <option value="3">3 Passengers</option>
                      <option value="4">4+ Passengers</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cabin Class
                    </label>
                    <Select value={cabinClass} onValueChange={setCabinClass}>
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
                </div>

                <Button type="submit" className="w-full h-12 text-lg">
                  <Plane className="w-5 h-5 mr-2" />
                  Search Flights
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Flight Results */}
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
                    <h4 className="font-medium mb-3">Price Range</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="price1" />
                        <label htmlFor="price1" className="text-sm">$0 - $500</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="price2" />
                        <label htmlFor="price2" className="text-sm">$500 - $1000</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="price3" />
                        <label htmlFor="price3" className="text-sm">$1000+</label>
                      </div>
                    </div>
                  </div>

                  {/* Airlines */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Airlines</h4>
                    <div className="space-y-2">
                      {airlines.slice(1).map((airline) => (
                        <div key={airline} className="flex items-center space-x-2">
                          <Checkbox id={airline} />
                          <label htmlFor={airline} className="text-sm">
                            {airline}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stops */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Stops</h4>
                    <div className="space-y-2">
                      {stopOptions.map((stops) => (
                        <div key={stops} className="flex items-center space-x-2">
                          <Checkbox id={stops} />
                          <label htmlFor={stops} className="text-sm">
                            {stops}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cabin Class */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Cabin Class</h4>
                    <div className="space-y-2">
                      {cabinClasses.map((cabinType) => (
                        <div key={cabinType} className="flex items-center space-x-2">
                          <Checkbox id={cabinType} />
                          <label htmlFor={cabinType} className="text-sm">
                            {cabinType}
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

            {/* Flight Results */}
            <div className="lg:col-span-3 mt-8 lg:mt-0">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <h2 className="text-2xl font-bold mb-4 sm:mb-0">
                  Flights ({flights.length} found)
                </h2>
                <div className="flex gap-2">
                  <Select defaultValue="price">
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Lowest Price</SelectItem>
                      <SelectItem value="duration">Shortest Duration</SelectItem>
                      <SelectItem value="departure">Departure Time</SelectItem>
                      <SelectItem value="arrival">Arrival Time</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {flights.map((flight) => (
                  <Card key={flight.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                        {/* Flight Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-4">
                            <img
                              src={flight.logo}
                              alt={flight.airline}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <h3 className="font-semibold text-lg">{flight.airline}</h3>
                              <p className="text-muted-foreground text-sm">{flight.flightNumber} • {flight.aircraft}</p>
                            </div>
                            <Badge className={getCabinClassColor(flight.cabinClass)}>
                              {flight.cabinClass}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            {/* Departure */}
                            <div className="text-center">
                              <div className="text-2xl font-bold">{flight.departTime}</div>
                              <div className="text-muted-foreground text-sm">{flight.from}</div>
                            </div>

                            {/* Duration & Stops */}
                            <div className="text-center">
                              <div className="flex items-center justify-center mb-2">
                                <div className="flex-1 border-t border-gray-300"></div>
                                <Plane className="w-5 h-5 mx-2 text-primary" />
                                <div className="flex-1 border-t border-gray-300"></div>
                              </div>
                              <div className="text-sm font-medium">{flight.duration}</div>
                              <div className="text-muted-foreground text-xs">{flight.stops}</div>
                            </div>

                            {/* Arrival */}
                            <div className="text-center">
                              <div className="text-2xl font-bold">{flight.arriveTime}</div>
                              <div className="text-muted-foreground text-sm">{flight.to}</div>
                            </div>
                          </div>

                          {/* Amenities */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {flight.amenities.map((amenity, index) => (
                              <Badge key={index} variant="outline" className="text-xs flex items-center gap-1">
                                {getAmenityIcon(amenity)}
                                {amenity}
                              </Badge>
                            ))}
                          </div>

                          {/* Additional Info */}
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <Luggage className="w-4 h-4 mr-1" />
                              {flight.baggage}
                            </div>
                            <div className="flex items-center">
                              <Shield className="w-4 h-4 mr-1" />
                              {flight.cancellation}
                            </div>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                              {flight.rating} rating
                            </div>
                          </div>
                        </div>

                        {/* Price & Book */}
                        <div className="lg:ml-8 mt-4 lg:mt-0 text-center lg:text-right">
                          <div className="mb-4">
                            <div className="text-3xl font-bold text-primary">
                              ${flight.price}
                            </div>
                            {flight.originalPrice && (
                              <div className="text-sm text-muted-foreground line-through">
                                ${flight.originalPrice}
                              </div>
                            )}
                            <div className="text-sm text-muted-foreground">per person</div>
                          </div>

                          <div className="space-y-2">
                            <Button className="w-full lg:w-32">
                              Book Now
                            </Button>
                            <Button variant="outline" className="w-full lg:w-32">
                              View Details
                            </Button>
                          </div>

                          {flight.originalPrice && (
                            <Badge className="mt-2 bg-green-100 text-green-800">
                              Save ${flight.originalPrice - flight.price}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Load More Flights
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Booking Tips */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Flight Booking Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Book in Advance</h3>
              <p className="text-muted-foreground text-sm">
                Book 2-3 months ahead for domestic flights and 3-6 months for international flights to get the best deals.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Flexible Dates</h3>
              <p className="text-muted-foreground text-sm">
                Be flexible with your travel dates. Flying mid-week or during off-peak times can save you money.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Compare Prices</h3>
              <p className="text-muted-foreground text-sm">
                Compare prices across different airlines and booking sites to ensure you're getting the best deal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
