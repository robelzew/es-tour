import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Tours() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        Popular Destinations
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Card>
          <CardContent className="p-4">
            <h2 className="text-xl font-bold">Lalibela</h2>
            <p className="text-sm text-muted-foreground">
              Rock-hewn churches and ancient history
            </p>
            <Button className="mt-4">Explore</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-xl font-bold">Axum</h2>
            <p className="text-sm text-muted-foreground">
              Obelisks and the cradle of civilization
            </p>
            <Button className="mt-4">Explore</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-xl font-bold">Danakil Depression</h2>
            <p className="text-sm text-muted-foreground">
              One of the hottest places on Earth
            </p>
            <Button className="mt-4">Explore</Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}