import { useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Crown, Flag, Music, Pause } from "lucide-react";
import quaidEAzam from "@/assets/quaid-e-azam.jpg";

// Updated to use the local audio file for reliability
const anthemAudioSrc = "/audio/national-anthem.mp3";

const timelineEvents = [
  {
    year: "1857",
    title: "War of Independence",
    description: "The first major uprising against British colonial rule in the Indian subcontinent.",
    icon: Flag
  },
  {
    year: "1876",
    title: "Birth of Quaid-e-Azam",
    description: "Muhammad Ali Jinnah was born in Karachi, who would later become the Father of the Nation.",
    icon: Crown
  },
  {
    year: "1906",
    title: "All India Muslim League Founded",
    description: "Formation of the political party that would lead the Pakistan movement.",
    icon: Users
  },
  {
    year: "1930",
    title: "Allama Iqbal's Address",
    description: "The philosophical foundation for a separate Muslim state was laid in Allahabad.",
    icon: MapPin
  },
  {
    year: "1940",
    title: "Pakistan Resolution",
    description: "The historic Lahore Resolution demanding a separate homeland for Muslims.",
    icon: Flag
  },
  {
    year: "1947",
    title: "Independence Day",
    description: "Pakistan gained independence on August 14, 1947, becoming a sovereign nation.",
    icon: Crown
  }
];

const foundingFathers = [
  {
    name: "Quaid-e-Azam Muhammad Ali Jinnah",
    title: "Father of the Nation",
    contribution: "Led the Pakistan movement and became the first Governor-General of Pakistan.",
    quote: "Unity, Faith, Discipline"
  },
  {
    name: "Allama Iqbal",
    title: "Spiritual Father of Pakistan",
    contribution: "Philosopher-poet who envisioned a separate homeland for Muslims.",
    quote: "Nations are born in the hearts of poets"
  },
  {
    name: "Liaquat Ali Khan",
    title: "Quaid-e-Millat",
    contribution: "First Prime Minister of Pakistan and close associate of Jinnah.",
    quote: "We must work our destiny in our own way"
  }
];

export default function History() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef < HTMLAudioElement > (null);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pakistan-white mb-6 animate-fade-up">
              History of Pakistan
            </h1>
            <p className="text-xl md:text-2xl text-pakistan-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-in">
              From the dream of a separate homeland to the creation of a sovereign nation -
              the inspiring journey of Pakistan's independence movement.
            </p>
          </div>
        </div>
      </section>

      {/* Quaid-e-Azam Detailed Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <img
                src={quaidEAzam}
                alt="Quaid-e-Azam Muhammad Ali Jinnah"
                className="w-full max-w-lg mx-auto rounded-lg shadow-pakistan"
              />
            </div>
            <div className="animate-slide-in">
              <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-6">
                Quaid-e-Azam Muhammad Ali Jinnah
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Born on December 25, 1876, in Karachi, Muhammad Ali Jinnah was a lawyer,
                politician, and the founder of Pakistan. Initially an ambassador of Hindu-Muslim
                unity, he later became convinced that Muslims needed their own separate state.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-pakistan-gold mt-1" />
                  <div>
                    <strong className="text-pakistan-green">Early Life:</strong>
                    <span className="text-muted-foreground ml-2">
                      Studied law in London, became a successful barrister
                    </span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 text-pakistan-gold mt-1" />
                  <div>
                    <strong className="text-pakistan-green">Political Career:</strong>
                    <span className="text-muted-foreground ml-2">
                      Member of Indian National Congress, later joined Muslim League
                    </span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Crown className="w-5 h-5 text-pakistan-gold mt-1" />
                  <div>
                    <strong className="text-pakistan-green">Legacy:</strong>
                    <span className="text-muted-foreground ml-2">
                      First Governor-General of Pakistan, died in 1948
                    </span>
                  </div>
                </div>
              </div>
              <blockquote className="border-l-4 border-pakistan-gold pl-6 italic text-lg text-pakistan-green">
                "With faith, discipline and selfless devotion to duty, there is nothing
                worthwhile that you cannot achieve."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Timeline of Pakistan Movement
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Key events that shaped the creation of Pakistan
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-pakistan-green-light"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => {
                const Icon = event.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    } animate-fade-up`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                      <Card className="hover:shadow-pakistan transition-all duration-300">
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            {index % 2 === 0 ? (
                              <>
                                <div>
                                  <CardTitle className="text-pakistan-green">
                                    {event.title}
                                  </CardTitle>
                                  <CardDescription className="text-pakistan-gold font-semibold">
                                    {event.year}
                                  </CardDescription>
                                </div>
                                <Icon className="w-8 h-8 text-pakistan-gold" />
                              </>
                            ) : (
                              <>
                                <Icon className="w-8 h-8 text-pakistan-gold" />
                                <div>
                                  <CardTitle className="text-pakistan-green">
                                    {event.title}
                                  </CardTitle>
                                  <CardDescription className="text-pakistan-gold font-semibold">
                                    {event.year}
                                  </CardDescription>
                                </div>
                              </>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {event.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                    
                    {/* Timeline Node */}
                    <div className="relative z-10">
                      <div className="w-6 h-6 bg-pakistan-gold rounded-full border-4 border-pakistan-green shadow-glow"></div>
                    </div>
                    
                    <div className="w-1/2"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Founding Fathers Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Founding Fathers of Pakistan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The visionary leaders who made the dream of Pakistan a reality
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {foundingFathers.map((leader, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-pakistan-green text-xl">
                    {leader.name}
                  </CardTitle>
                  <CardDescription className="text-pakistan-gold font-semibold">
                    {leader.title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {leader.contribution}
                  </p>
                  <blockquote className="border-l-4 border-pakistan-gold pl-4 italic text-pakistan-green">
                    "{leader.quote}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* National Anthem Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-pakistan-white mb-8">
            Qaumi Tarana - National Anthem
          </h2>
          <div className="bg-pakistan-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
            <div className="text-pakistan-white space-y-4 text-lg leading-relaxed">
              <p>Pak sarzameen shad bad</p>
              <p>Kishware haseen shad bad</p>
              <p>Tu nishane azme aalishaan</p>
              <p>Arze Pakistan</p>
              <p>Markaze yaqeen shad bad</p>
            </div>
          </div>
          <p className="text-pakistan-white/90 mb-8 text-lg">
            Written by Hafeez Jalandhari and composed by Ahmed Ghulamali Chagla
          </p>
          
          <audio
            ref={audioRef}
            src={anthemAudioSrc}
            onEnded={() => setIsPlaying(false)} 
          />
          <Button variant="gold" size="lg" onClick={togglePlayPause}>
            {isPlaying ? (
              <><Pause className="mr-2 h-5 w-5" /> Pause Anthem</>
            ) : (
              <><Music className="mr-2 h-5 w-5" /> Listen to National Anthem</>
            )}
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}