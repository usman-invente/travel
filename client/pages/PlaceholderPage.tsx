import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface PlaceholderPageProps {
  title?: string;
  description?: string;
}

export default function PlaceholderPage({ 
  title = "Page Under Construction", 
  description = "This page is currently being built. Check back soon for amazing content!" 
}: PlaceholderPageProps) {
  const location = useLocation();
  const pageName = location.pathname.slice(1) || "page";

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <Card className="max-w-2xl w-full text-center">
          <CardHeader className="pb-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Construction className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {title}
            </CardTitle>
            <p className="text-lg text-muted-foreground capitalize">
              {pageName.replace(/[-_]/g, ' ')} page
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground text-lg">
              {description}
            </p>
            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-2">Coming Soon Features:</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Beautiful, responsive design</li>
                <li>• Rich content and functionality</li>
                <li>• Seamless user experience</li>
                <li>• Mobile-first approach</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Notify Me When Ready
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Want this page built? Continue prompting our AI assistant to create the content you need!
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
