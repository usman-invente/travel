import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Home, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <Card className="max-w-2xl w-full text-center">
          <CardHeader className="pb-4">
            <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-10 h-10 text-destructive" />
            </div>
            <CardTitle className="text-6xl md:text-8xl font-bold text-primary mb-2">
              404
            </CardTitle>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Oops! You've Wandered Off the Path
            </h1>
            <p className="text-lg text-muted-foreground">
              Looks like this destination doesn't exist in our travel guide.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-2">Lost? Here's what you can do:</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Check the URL for any typos</li>
                <li>• Go back to our homepage</li>
                <li>• Search for your desired destination</li>
                <li>• Contact our travel experts for help</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button size="lg" className="w-full sm:w-auto">
                  <Home className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <Search className="w-4 h-4 mr-2" />
                Search Destinations
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
