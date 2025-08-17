import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket, Building, Zap, Globe, Cpu, Leaf, Users, Target } from "lucide-react";
import cpecDevelopment from "@/assets/cpec-development.jpg";

const megaProjects = [
  {
    title: "CPEC (China-Pakistan Economic Corridor)",
    description: "A $62 billion infrastructure and development project connecting Pakistan with China",
    status: "Ongoing",
    completion: "2030",
    benefits: ["Job Creation", "Infrastructure", "Trade Routes", "Economic Growth"],
    icon: Building
  },
  {
    title: "Naya Pakistan Housing Program",
    description: "Affordable housing initiative to provide 5 million homes to low-income families",
    status: "Active",
    completion: "2028",
    benefits: ["Housing Solutions", "Employment", "Urban Planning", "Social Welfare"],
    icon: Building
  },
  {
    title: "Digital Pakistan Initiative",
    description: "Comprehensive digitalization program to transform governance and services",
    status: "Expanding",
    completion: "2025",
    benefits: ["E-Governance", "Digital Services", "Tech Education", "Innovation"],
    icon: Cpu
  }
];

const futureSectors = [
  {
    name: "Renewable Energy",
    description: "Transitioning to solar, wind, and hydro power for sustainable energy independence",
    target: "60% renewable by 2030",
    icon: Leaf,
    initiatives: ["Solar Parks", "Wind Farms", "Hydro Projects", "Green Bonds"]
  },
  {
    name: "Information Technology",
    description: "Building a robust IT sector to compete globally in software and services",
    target: "$15 billion IT exports by 2030",
    icon: Cpu,
    initiatives: ["IT Parks", "Freelancer Support", "Digital Skills", "Startup Incubation"]
  },
  {
    name: "Space Program",
    description: "Advancing Pakistan's space capabilities through SUPARCO and international partnerships",
    target: "Satellite constellation by 2035",
    icon: Rocket,
    initiatives: ["Earth Observation", "Communication Satellites", "Space Research", "Technology Transfer"]
  },
  {
    name: "Blue Economy",
    description: "Developing maritime resources and coastal economic zones for sustainable growth",
    target: "Maritime GDP contribution of 2%",
    icon: Globe,
    initiatives: ["Port Development", "Fisheries", "Marine Tourism", "Coastal Management"]
  }
];

const allies = [
  {
    country: "China",
    relationship: "Strategic Partnership",
    cooperation: ["CPEC", "Defense", "Trade", "Technology"],
    flag: "🇨🇳"
  },
  {
    country: "Turkey",
    relationship: "Brotherhood Relations", 
    cooperation: ["Defense", "Trade", "Culture", "Technology"],
    flag: "🇹🇷"
  },
  {
    country: "Saudi Arabia",
    relationship: "Strategic Alliance",
    cooperation: ["Energy", "Investment", "Defense", "Religious"],
    flag: "🇸🇦"
  },
  {
    country: "UAE",
    relationship: "Economic Partnership",
    cooperation: ["Investment", "Trade", "Energy", "Tourism"],
    flag: "🇦🇪"
  },
  {
    country: "Malaysia",
    relationship: "Islamic Cooperation",
    cooperation: ["Trade", "Technology", "Education", "Tourism"],
    flag: "🇲🇾"
  },
  {
    country: "Indonesia",
    relationship: "Strategic Partnership",
    cooperation: ["Defense", "Trade", "Islamic Banking", "Technology"],
    flag: "🇮🇩"
  }
];

const visionGoals = [
  {
    goal: "Economic Growth",
    target: "5% GDP growth annually",
    description: "Sustainable economic development through diversification and innovation",
    icon: Target
  },
  {
    goal: "Education for All",
    target: "100% literacy by 2030",
    description: "Universal education access and quality improvement at all levels",
    icon: Users
  },
  {
    goal: "Healthcare Access",
    target: "Universal healthcare coverage",
    description: "Comprehensive healthcare system reaching every citizen",
    icon: Users
  },
  {
    goal: "Environmental Protection",
    target: "Carbon neutral by 2050",
    description: "Sustainable development while protecting natural resources",
    icon: Leaf
  }
];

export default function Future() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pakistan-white mb-6 animate-fade-up">
              Pakistan's Future
            </h1>
            <p className="text-xl md:text-2xl text-pakistan-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-in">
              Building tomorrow's Pakistan through innovation, development, and strategic partnerships. 
              A vision of progress, prosperity, and global leadership.
            </p>
          </div>
        </div>
      </section>

      {/* CPEC Highlight Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                China-Pakistan Economic Corridor
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                CPEC is a flagship project of China's Belt and Road Initiative, representing 
                a $62 billion investment in Pakistan's infrastructure, energy, and economic development.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Building className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    3,000+ km of highways and railways
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Zap className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    12,000+ MW of energy projects
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    2+ million jobs created
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Gwadar Port development
                  </span>
                </div>
              </div>
              <Button variant="pakistan" size="lg">
                <Building className="w-5 h-5 mr-2" />
                Learn More About CPEC
              </Button>
            </div>
            <div className="animate-fade-up">
              <img
                src={cpecDevelopment}
                alt="CPEC Development Projects"
                className="w-full rounded-lg shadow-pakistan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mega Projects */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              National Mega Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformative projects shaping Pakistan's future landscape
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {megaProjects.map((project, index) => {
              const Icon = project.icon;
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
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-pakistan-gold font-semibold">
                      {project.status} • Expected: {project.completion}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.benefits.map((benefit, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-pakistan-green/10 text-pakistan-green rounded text-sm"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Sectors */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Future Growth Sectors
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic sectors driving Pakistan towards a prosperous future
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {futureSectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-pakistan-green rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-pakistan-white" />
                      </div>
                      <div>
                        <CardTitle className="text-pakistan-green">
                          {sector.name}
                        </CardTitle>
                        <CardDescription className="text-pakistan-gold font-semibold">
                          Target: {sector.target}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {sector.description}
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-pakistan-green">Key Initiatives:</h4>
                      <div className="flex flex-wrap gap-2">
                        {sector.initiatives.map((initiative, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-pakistan-gold/10 text-pakistan-green rounded text-sm"
                          >
                            {initiative}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pakistan's Allies */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Strategic Partners & Allies
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Building stronger relationships for mutual prosperity and development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allies.map((ally, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-center">
                    <div className="text-4xl mb-3">{ally.flag}</div>
                    <CardTitle className="text-pakistan-green">
                      {ally.country}
                    </CardTitle>
                    <CardDescription className="text-pakistan-gold font-semibold">
                      {ally.relationship}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-pakistan-green text-sm">Cooperation Areas:</h4>
                    <div className="flex flex-wrap gap-1">
                      {ally.cooperation.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-pakistan-green/10 text-pakistan-green rounded text-xs"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision 2030 Goals */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Vision 2030 Goals
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ambitious targets for a better Pakistan
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visionGoals.map((goal, index) => {
              const Icon = goal.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-pakistan-green rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-pakistan-white" />
                      </div>
                      <div>
                        <CardTitle className="text-pakistan-green">
                          {goal.goal}
                        </CardTitle>
                        <CardDescription className="text-pakistan-gold font-semibold">
                          {goal.target}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {goal.description}
                    </p>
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
          <h2 className="text-4xl md:text-5xl font-bold text-pakistan-white mb-8">
            Join Pakistan's Journey to Excellence
          </h2>
          <p className="text-xl text-pakistan-white/90 mb-8 leading-relaxed">
            Together we build the Pakistan of tomorrow - a nation of innovation, 
            prosperity, and global leadership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg">
              <Rocket className="w-5 h-5 mr-2" />
              Explore Opportunities
            </Button>
            <Button variant="outline-pakistan" size="lg">
              <Globe className="w-5 h-5 mr-2" />
              Global Partnerships
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}