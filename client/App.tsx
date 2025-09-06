import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "./pages/PlaceholderPage";
import Search from "./pages/Search";
import Destinations from "./pages/Destinations";
import Experiences from "./pages/Experiences";
import Hotels from "./pages/Hotels";
import Flights from "./pages/Flights";
import About from "./pages/About";
import DestinationDetail from "./pages/DestinationDetail";
import ExperienceDetail from "./pages/ExperienceDetail";
import HotelDetail from "./pages/HotelDetail";
import SignIn from "./pages/SignIn";
import BookNow from "./pages/BookNow";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/search" element={<Search />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/book-now" element={<BookNow />} />

          {/* Travel Website Routes */}
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destination/:id" element={<DestinationDetail />} />
          <Route path="/destinations/:region" element={<PlaceholderPage title="Regional Destinations" description="Discover amazing destinations in this region." />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/experience/:id" element={<ExperienceDetail />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/hotel/:id" element={<HotelDetail />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/cars" element={<PlaceholderPage title="Car Rentals" description="Rent a car and explore at your own pace." />} />
          <Route path="/insurance" element={<PlaceholderPage title="Travel Insurance" description="Protect your trip with comprehensive travel insurance." />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<PlaceholderPage title="Contact Us" description="Get in touch with our travel experts for personalized assistance." />} />
          <Route path="/help" element={<PlaceholderPage title="Help Center" description="Find answers to frequently asked questions and get support." />} />
          <Route path="/guides" element={<PlaceholderPage title="Travel Guides" description="Expert travel guides and tips for your next adventure." />} />
          <Route path="/safety" element={<PlaceholderPage title="Travel Safety" description="Important safety information and travel advisories." />} />
          <Route path="/careers" element={<PlaceholderPage title="Careers" description="Join our team and help create amazing travel experiences." />} />
          <Route path="/press" element={<PlaceholderPage title="Press & Media" description="Latest news and press releases from Wanderlust." />} />
          <Route path="/blog" element={<PlaceholderPage title="Travel Blog" description="Stories, tips, and inspiration from fellow travelers." />} />
          <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" description="How we protect and handle your personal information." />} />
          <Route path="/terms" element={<PlaceholderPage title="Terms of Service" description="Terms and conditions for using our services." />} />
          <Route path="/cookies" element={<PlaceholderPage title="Cookie Policy" description="Information about how we use cookies on our website." />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
