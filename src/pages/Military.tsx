import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Star, Award, Target, Users, Crown } from "lucide-react";
import pakistanArmy from "@/assets/pakistan-army.jpg";

const militaryBranches = [
  {
    name: "Pakistan Army",
    established: "1947",
    motto: "Unity, Faith, Discipline",
    description: "The land-based branch of the Pakistan Armed Forces, responsible for land-based military operations.",
    icon: Shield
  },
  {
    name: "Pakistan Navy", 
    established: "1947",
    motto: "Unity, Work, Progress",
    description: "The naval warfare branch, responsible for protecting Pakistan's maritime borders and interests.",
    icon: Target
  },
  {
    name: "Pakistan Air Force",
    established: "1947", 
    motto: "Above All",
    description: "The aerial warfare branch, responsible for defending Pakistan's airspace and providing air support.",
    icon: Star
  }
];

const militaryAchievements = [
  {
    title: "1965 War Victory",
    description: "Successful defense against Indian aggression, demonstrating superior strategy and courage.",
    year: "1965",
    icon: Award
  },
  {
    title: "Operation Zarb-e-Azb",
    description: "Successful counter-terrorism operation in tribal areas, eliminating terrorist hideouts.",
    year: "2014-2016",
    icon: Shield
  },
  {
    title: "UN Peacekeeping",
    description: "Pakistan is among the top contributors to UN peacekeeping missions worldwide.",
    year: "Ongoing",
    icon: Users
  },
  {
    title: "Nuclear Deterrence",
    description: "Successful development of nuclear capabilities ensuring regional strategic balance.",
    year: "1998",
    icon: Crown
  }
];

const currentLeadership = [
  {
    position: "Chief of Army Staff (COAS)",
    name: "General Asim Munir",
    appointed: "November 2022",
    background: "Experienced military leader with extensive service in various command positions."
  },
  {
    position: "Chief of Naval Staff",
    name: "Admiral Naveed Ashraf",
    appointed: "October 2021",
    background: "Distinguished naval officer with expertise in maritime operations and strategy."
  },
  {
    position: "Chief of Air Staff",
    name: "Air Chief Marshal Zaheer Ahmed Baber",
    appointed: "March 2021",
    background: "Experienced aviator with extensive experience in air operations and administration."
  }
];

export default function Military() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pakistan-white mb-6 animate-fade-up">
              Pakistan Armed Forces
            </h1>
            <p className="text-xl md:text-2xl text-pakistan-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-in">
              Guardians of our sovereignty, defenders of our freedom - 
              The brave soldiers who keep Pakistan safe and secure.
            </p>
          </div>
        </div>
      </section>

      {/* Army Heritage Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                Pakistan Army Heritage
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The Pakistan Army was established on August 14, 1947, inheriting the traditions 
                of the former British Indian Army. Since independence, it has evolved into one 
                of the most professional and disciplined forces in the world.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                With the motto "Unity, Faith, Discipline" - the same as our nation's guiding 
                principles - the Pakistan Army has consistently defended our borders and 
                contributed to international peacekeeping efforts.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Active Personnel: 650,000+
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Reserve Forces: 550,000+
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    World's 6th Largest Military
                  </span>
                </div>
              </div>
            </div>
            <div className="animate-fade-up">
              <img
                src={pakistanArmy}
                alt="Pakistan Army"
                className="w-full rounded-lg shadow-pakistan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Military Branches */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Armed Forces Branches
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Three pillars of defense protecting Pakistan on land, sea, and air
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {militaryBranches.map((branch, index) => {
              const Icon = branch.icon;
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
                    <CardTitle className="text-pakistan-green text-xl">
                      {branch.name}
                    </CardTitle>
                    <CardDescription className="text-pakistan-gold font-semibold">
                      Established: {branch.established}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {branch.description}
                    </p>
                    <blockquote className="border-l-4 border-pakistan-gold pl-4 italic text-pakistan-green">
                      Motto: "{branch.motto}"
                    </blockquote>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Military Achievements */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Military Achievements
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Proud moments in Pakistan's military history
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {militaryAchievements.map((achievement, index) => {
              const Icon = achievement.icon;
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
                          {achievement.title}
                        </CardTitle>
                        <CardDescription className="text-pakistan-gold font-semibold">
                          {achievement.year}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Leadership */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Military Leadership
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Current Chiefs of Staff leading Pakistan's Armed Forces
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentLeadership.map((leader, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-pakistan-green rounded-full flex items-center justify-center mb-4">
                    <Crown className="w-8 h-8 text-pakistan-white" />
                  </div>
                  <CardTitle className="text-pakistan-green text-lg">
                    {leader.position}
                  </CardTitle>
                  <CardDescription className="text-pakistan-gold font-semibold text-lg">
                    {leader.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <span className="text-pakistan-green font-semibold">Appointed:</span>
                      <span className="ml-2 text-muted-foreground">{leader.appointed}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {leader.background}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Military Values */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-pakistan-white mb-8">
            Pakistan Armed Forces Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-pakistan-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-bold text-pakistan-gold mb-3">Unity</h3>
              <p className="text-pakistan-white/90">
                Standing together as one force, one nation, one purpose
              </p>
            </div>
            <div className="bg-pakistan-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-bold text-pakistan-gold mb-3">Faith</h3>
              <p className="text-pakistan-white/90">
                Unwavering belief in our cause and commitment to our values
              </p>
            </div>
            <div className="bg-pakistan-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-bold text-pakistan-gold mb-3">Discipline</h3>
              <p className="text-pakistan-white/90">
                Excellence through order, training, and professional conduct
              </p>
            </div>
          </div>
          <Button variant="gold" size="lg">
            <Shield className="w-5 h-5 mr-2" />
            Salute Our Heroes
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}