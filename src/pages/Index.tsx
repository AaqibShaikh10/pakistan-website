import HeroSlider from "@/components/HeroSlider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flag, Users, Trophy, Globe, Star, Heart } from "lucide-react";
import quaidEAzam from "@/assets/quaid-e-azam.jpg";
import markhor from "@/assets/markhor.jpg";
import cricketVictory from "@/assets/cricket-victory.jpg";
import { Link } from "react-router-dom";

const quickStats = [
  { label: "Years of Independence", value: "77", icon: Flag },
  { label: "Population", value: "240M+", icon: Users },
  { label: "Provinces", value: "4", icon: Star },
  { label: "Allied Countries", value: "190+", icon: Globe }
];

const achievements = [
  {
    title: "Cricket World Cup 1992",
    description: "Pakistan's historic World Cup victory under Imran Khan's captaincy",
    icon: Trophy,
    image: cricketVictory
  },
  {
    title: "Nuclear Power 1998",
    description: "Pakistan became the 7th nuclear power and first Islamic nuclear state",
    icon: Star,
    image: "/placeholder.svg"
  },
  {
    title: "Space Program Success",
    description: "SUPARCO achievements and satellite launches for national development",
    icon: Star,
    image: "/placeholder.svg"
  }
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Slider */}
      <HeroSlider />

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-card rounded-lg shadow-elegant hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-pakistan-gold mx-auto mb-3" />
                  <div className="text-3xl font-bold text-pakistan-green mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quaid-e-Azam Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                Quaid-e-Azam Muhammad Ali Jinnah
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The Father of the Nation, Quaid-e-Azam Muhammad Ali Jinnah, led the Pakistan movement
                with unwavering determination and vision. His famous words "Unity, Faith, Discipline"
                continue to guide our nation towards progress and prosperity.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Born on December 25, 1876, Jinnah transformed from a secular lawyer to the
                greatest Muslim leader of the 20th century, securing a separate homeland for
                Muslims of the Indian subcontinent.
              </p>
              <Link to="/history">
                <Button variant="pakistan" size="lg">
                  Learn More About Our History
                </Button>
              </Link>
            </div>
            <div className="animate-fade-up">
              <img
                src={quaidEAzam}
                alt="Quaid-e-Azam Muhammad Ali Jinnah"
                className="w-full max-w-md mx-auto rounded-lg shadow-pakistan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* National Animals Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <img
                src={markhor}
                alt="Markhor - National Animal of Pakistan"
                className="w-full rounded-lg shadow-pakistan"
              />
            </div>
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                National Symbols of Pakistan
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span><strong>National Animal:</strong> Markhor (Wild Goat)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span><strong>National Bird:</strong> Chukar Partridge</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span><strong>National Game:</strong> Field Hockey</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span><strong>National Flower:</strong> Jasmine</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span><strong>National Tree:</strong> Deodar</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                The Markhor, our national animal, symbolizes the resilient and independent
                spirit of Pakistan. Found in the mountainous regions, it represents the
                strength and determination of our people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Pakistan's Great Achievements
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Celebrating the moments that made our nation proud on the global stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-pakistan-green rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-pakistan-white" />
                    </div>
                    <CardTitle className="text-pakistan-green">
                      {achievement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {achievement.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-white mb-6">
              Pakistan Zindabad!
            </h2>
            <p className="text-xl text-pakistan-white/90 mb-8 leading-relaxed">
              Join us in celebrating the spirit of Pakistan. Together we build,
              together we prosper, together we make our nation proud.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/history">
                <Button variant="gold" size="lg">
                  <Heart className="w-5 h-5 mr-2" />
                  Explore Our Heritage
                </Button>
              </Link>
              <Link to="/future">
                <Button variant="outline-pakistan" size="lg">
                  <Star className="w-5 h-5 mr-2" />
                  Future Vision
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}