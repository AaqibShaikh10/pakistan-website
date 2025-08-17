import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Star, Crown, Target, Award, Medal, Flag, Zap, Shield } from "lucide-react";
import cricketVictory from "@/assets/cricket-victory.jpg";

const sportsAchievements = [
  {
    title: "Cricket World Cup 1992",
    description: "Pakistan's historic World Cup victory under Imran Khan's captaincy in Australia",
    year: "1992",
    significance: "First and only Cricket World Cup victory",
    icon: Trophy,
    image: cricketVictory
  },
  {
    title: "ICC T20 World Cup 2009",
    description: "Pakistan defeated Sri Lanka to win the T20 World Cup in England",
    year: "2009", 
    significance: "First T20 World Cup championship",
    icon: Medal
  },
  {
    title: "Hockey Olympic Gold",
    description: "Pakistan won multiple Olympic gold medals in Field Hockey",
    year: "1960, 1968, 1984",
    significance: "Three Olympic gold medals in national sport",
    icon: Award
  },
  {
    title: "Squash World Dominance",
    description: "Pakistani players dominated world squash for over two decades",
    year: "1970s-1990s",
    significance: "Jahangir Khan and Jansher Khan legendary careers",
    icon: Star
  }
];

const militaryVictories = [
  {
    title: "1965 War Victory",
    description: "Successful defense against Indian aggression, demonstrated superior military strategy",
    year: "1965",
    details: "Battle of Chawinda, Air superiority, Successful defense of major cities",
    icon: Shield
  },
  {
    title: "Operation Swift Retort",
    description: "Successful air operation demonstrating Pakistan's air defense capabilities",
    year: "2019",
    details: "Shot down Indian aircraft, Captured Indian pilot, International recognition",
    icon: Target
  },
  {
    title: "Anti-Terrorism Operations",
    description: "Successful operations against terrorism including Zarb-e-Azb and Radd-ul-Fasaad",
    year: "2014-Present",
    details: "Cleared tribal areas, Reduced terrorism by 90%, International appreciation",
    icon: Award
  }
];

const technologicalMilestones = [
  {
    title: "Nuclear Capability",
    description: "Pakistan became the 7th nuclear power and first Islamic nuclear state",
    year: "1998",
    significance: "Strategic deterrence and regional balance",
    icon: Zap
  },
  {
    title: "Space Program Success",
    description: "SUPARCO achievements in satellite technology and space research",
    year: "1962-Present",
    significance: "Badr satellites and earth observation capabilities",
    icon: Star
  },
  {
    title: "JF-17 Thunder Aircraft",
    description: "Joint development of multi-role fighter aircraft with China",
    year: "2003-Present",
    significance: "Indigenous aircraft manufacturing capability",
    icon: Target
  },
  {
    title: "IT Sector Growth",
    description: "Pakistan's IT exports crossed $2.6 billion mark",
    year: "2022",
    significance: "Fastest growing IT sector in the region",
    icon: Trophy
  }
];

const internationalRecognition = [
  {
    title: "UN Peacekeeping Contributions",
    description: "Pakistan is among the top contributors to UN peacekeeping missions",
    recognition: "International appreciation for peace efforts",
    icon: Crown
  },
  {
    title: "Nobel Prize - Malala Yousafzai",
    description: "Youngest Nobel Prize laureate advocating for girls' education",
    recognition: "Global recognition for education advocacy",
    icon: Award
  },
  {
    title: "Literary Achievements",
    description: "Pakistani writers and poets gaining international acclaim",
    recognition: "Booker Prize nominations and international awards",
    icon: Star
  },
  {
    title: "Humanitarian Efforts",
    description: "Leading role in humanitarian assistance and disaster relief",
    recognition: "International recognition for humanitarian work",
    icon: Medal
  }
];

const economicAchievements = [
  {
    title: "CPEC Partnership",
    description: "$62 billion China-Pakistan Economic Corridor project",
    impact: "Largest foreign investment in Pakistan's history",
    significance: "Game-changing infrastructure development"
  },
  {
    title: "Textile Industry Leadership",
    description: "Pakistan is the 4th largest cotton producer globally",
    impact: "Major textile exporter to international markets",
    significance: "Backbone of Pakistan's export economy"
  },
  {
    title: "Remittances Record",
    description: "Pakistan received record $31+ billion in remittances",
    impact: "Highest remittances in Pakistan's history",
    significance: "Major contribution to foreign exchange reserves"
  },
  {
    title: "Digital Banking Growth",
    description: "Rapid expansion of digital banking and fintech",
    impact: "Increased financial inclusion across the country",
    significance: "Leading digital transformation in South Asia"
  }
];

export default function Achievements() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pakistan-white mb-6 animate-fade-up">
              Pakistan's Achievements
            </h1>
            <p className="text-xl md:text-2xl text-pakistan-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-in">
              Celebrating the moments of glory that made Pakistan proud on the world stage. 
              From sports victories to technological breakthroughs.
            </p>
          </div>
        </div>
      </section>

      {/* Sports Achievements */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Sports Glory
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pakistan's sporting heroes who brought pride to the nation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sportsAchievements.map((achievement, index) => {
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
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {achievement.description}
                    </p>
                    <div className="bg-pakistan-green/5 p-3 rounded-lg">
                      <p className="text-pakistan-green font-semibold text-sm">
                        {achievement.significance}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cricket World Cup Highlight */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <img
                src={cricketVictory}
                alt="Pakistan Cricket World Cup Victory 1992"
                className="w-full rounded-lg shadow-pakistan"
              />
            </div>
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                1992 Cricket World Cup Victory
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Under the inspiring leadership of Imran Khan, Pakistan achieved the impossible. 
                From near elimination to becoming world champions, this victory remains the 
                most celebrated sporting achievement in Pakistan's history.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Trophy className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Defeated England in the final by 22 runs
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Wasim Akram's match-winning performance
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Crown className="w-5 h-5 text-pakistan-gold" />
                  <span className="text-pakistan-green font-semibold">
                    Imran Khan's legendary leadership
                  </span>
                </div>
              </div>
              <blockquote className="border-l-4 border-pakistan-gold pl-6 italic text-lg text-pakistan-green">
                "Cornered tigers fight the hardest" - Imran Khan
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Military Victories */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Military Victories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pakistan's military achievements and successful defense operations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {militaryVictories.map((victory, index) => {
              const Icon = victory.icon;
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
                      {victory.title}
                    </CardTitle>
                    <CardDescription className="text-pakistan-gold font-semibold">
                      {victory.year}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {victory.description}
                    </p>
                    <div className="bg-pakistan-green/5 p-3 rounded-lg">
                      <p className="text-pakistan-green text-sm">
                        {victory.details}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technological Milestones */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Technological Milestones
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pakistan's advances in science, technology, and innovation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologicalMilestones.map((milestone, index) => {
              const Icon = milestone.icon;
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
                          {milestone.title}
                        </CardTitle>
                        <CardDescription className="text-pakistan-gold font-semibold">
                          {milestone.year}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {milestone.description}
                    </p>
                    <div className="bg-pakistan-green/5 p-3 rounded-lg">
                      <p className="text-pakistan-green font-semibold text-sm">
                        {milestone.significance}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* International Recognition */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              International Recognition
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Global acknowledgment of Pakistan's contributions to the world
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {internationalRecognition.map((recognition, index) => {
              const Icon = recognition.icon;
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
                      <CardTitle className="text-pakistan-green">
                        {recognition.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {recognition.description}
                    </p>
                    <div className="bg-pakistan-gold/10 p-3 rounded-lg">
                      <p className="text-pakistan-green font-semibold text-sm">
                        {recognition.recognition}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Economic Achievements */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Economic Milestones
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pakistan's economic progress and development achievements
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {economicAchievements.map((achievement, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-pakistan-green">
                    {achievement.title}
                  </CardTitle>
                  <CardDescription className="text-pakistan-gold">
                    {achievement.impact}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3 leading-relaxed">
                    {achievement.description}
                  </p>
                  <div className="bg-pakistan-green/5 p-3 rounded-lg">
                    <p className="text-pakistan-green font-semibold text-sm">
                      {achievement.significance}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-pakistan-white mb-8">
            Pakistan's Legacy of Excellence
          </h2>
          <p className="text-xl text-pakistan-white/90 mb-8 leading-relaxed">
            From historic sports victories to technological breakthroughs, 
            Pakistan continues to achieve greatness on the global stage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg">
              <Trophy className="w-5 h-5 mr-2" />
              Celebrate Our Heroes
            </Button>
            <Button variant="outline-pakistan" size="lg">
              <Flag className="w-5 h-5 mr-2" />
              Share Our Pride
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}