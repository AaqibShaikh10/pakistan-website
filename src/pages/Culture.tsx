import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Music, Palette, Utensils, Camera, Globe, Heart, Star } from "lucide-react";

const culturalAspects = [
  {
    title: "Music & Arts",
    description: "From classical Qawwali to modern pop, Pakistan's musical heritage spans centuries",
    icon: Music,
    highlights: ["Nusrat Fateh Ali Khan", "Abida Parveen", "Coke Studio", "Folk Music"]
  },
  {
    title: "Cuisine",
    description: "Rich flavors and diverse dishes representing all regions of Pakistan",
    icon: Utensils,
    highlights: ["Biryani", "Karahi", "BBQ", "Regional Specialties"]
  },
  {
    title: "Literature",
    description: "Renowned poets and writers who shaped Urdu and regional literature",
    icon: Palette,
    highlights: ["Allama Iqbal", "Faiz Ahmed Faiz", "Saadat Hasan Manto", "Modern Writers"]
  },
  {
    title: "Film & Drama",
    description: "Pakistan's entertainment industry showcasing social stories and culture",
    icon: Camera,
    highlights: ["Lollywood", "Television Dramas", "Documentary Films", "Art Cinema"]
  }
];

const festivals = [
  {
    name: "Eid-ul-Fitr",
    description: "The festival of breaking the fast, celebrated with joy and community spirit",
    significance: "Religious",
    timing: "After Ramadan"
  },
  {
    name: "Eid-ul-Adha",
    description: "Festival of sacrifice, commemorating Prophet Ibrahim's sacrifice",
    significance: "Religious",
    timing: "10th of Dhul Hijjah"
  },
  {
    name: "Basant",
    description: "Kite flying festival celebrating the arrival of spring",
    significance: "Cultural",
    timing: "February/March"
  },
  {
    name: "Shandur Polo Festival",
    description: "World's highest polo ground tournament in Northern Pakistan",
    significance: "Sports/Cultural",
    timing: "July"
  }
];

const languages = [
  { name: "Urdu", status: "National Language", speakers: "75 million" },
  { name: "Punjabi", status: "Provincial", speakers: "100 million" },
  { name: "Sindhi", status: "Provincial", speakers: "25 million" },
  { name: "Pashto", status: "Provincial", speakers: "15 million" },
  { name: "Balochi", status: "Provincial", speakers: "8 million" },
  { name: "English", status: "Official", speakers: "20 million" }
];

const culturalSites = [
  {
    name: "Mohenjo-daro",
    location: "Sindh",
    significance: "Ancient Indus Valley Civilization site, UNESCO World Heritage",
    period: "3300-1300 BCE"
  },
  {
    name: "Lahore Fort",
    location: "Punjab",
    significance: "Mughal architectural masterpiece, UNESCO World Heritage",
    period: "Mughal Era"
  },
  {
    name: "Badshahi Mosque",
    location: "Punjab",
    significance: "One of the largest mosques in the world, Mughal architecture",
    period: "1673 CE"
  },
  {
    name: "Takht-e-Bahi",
    location: "KPK",
    significance: "Buddhist monastery ruins, UNESCO World Heritage",
    period: "1st-7th Century CE"
  }
];

// --- FINAL VERSION WITH THE LATEST USER-PROVIDED VIDEO ---
const culturalVideos = [
  {
    title: "Pakistani Folk Dance",
    description: "A beautiful performance showcasing various traditional folk dances of Pakistan.",
    embedUrl: "https://www.youtube.com/embed/7EP1Yk0rNnA"
  },
  {
    title: "Modern Pakistani Music",
    description: "Experience one of Coke Studio's most iconic and beloved modern classic songs.",
    embedUrl: "https://www.youtube.com/embed/8367ETnagHo"
  },
  {
    title: "Rawalpindi Street Food",
    description: "A journey exploring the delicious and vibrant street food of Rawalpindi.",
    embedUrl: "https://www.youtube.com/embed/X3Qf98_sI1w"
  }
];

export default function Culture() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pakistan-white mb-6 animate-fade-up">
              Pakistani Culture
            </h1>
            <p className="text-xl md:text-2xl text-pakistan-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-in">
              A tapestry of traditions, languages, arts, and customs that make Pakistan
              a culturally rich and diverse nation.
            </p>
          </div>
        </div>
      </section>

      {/* Cultural Aspects */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Cultural Heritage
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Exploring the diverse cultural expressions that define Pakistani identity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {culturalAspects.map((aspect, index) => {
              const Icon = aspect.icon;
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
                      <CardTitle className="text-pakistan-green text-xl">
                        {aspect.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {aspect.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {aspect.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-pakistan-green/10 text-pakistan-green rounded-full text-sm"
                        >
                          {highlight}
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

      {/* Festivals Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Festivals & Celebrations
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Vibrant celebrations that bring communities together
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {festivals.map((festival, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Star className="w-6 h-6 text-pakistan-gold" />
                    <div>
                      <CardTitle className="text-pakistan-green">
                        {festival.name}
                      </CardTitle>
                      <CardDescription className="text-pakistan-gold font-semibold">
                        {festival.significance} • {festival.timing}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {festival.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Languages of Pakistan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A multilingual nation with rich linguistic diversity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map((language, index) => (
              <Card
                key={index}
                className="hover:shadow-elegant transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-pakistan-green mb-2">
                      {language.name}
                    </h3>
                    <p className="text-pakistan-gold font-semibold mb-2">
                      {language.status}
                    </p>
                    <p className="text-muted-foreground">
                      Speakers: {language.speakers}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Sites */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Heritage Sites
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ancient treasures that tell the story of our civilizations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {culturalSites.map((site, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-pakistan-green text-xl">
                    {site.name}
                  </CardTitle>
                  <CardDescription className="text-pakistan-gold font-semibold">
                    {site.location} • {site.period}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {site.significance}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* --- EDITED VIDEOS SECTION --- */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pakistan-green mb-4">
              Cultural Showcase
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience Pakistan's vibrant culture through multimedia
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturalVideos.map((video, index) => (
              <Card
                key={index}
                className="hover:shadow-pakistan transition-all duration-300 group overflow-hidden animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="p-0">
                  <div className="aspect-video bg-black">
                    <iframe
                      className="w-full h-full"
                      src={video.embedUrl}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-pakistan-green mb-2">
                    {video.title}
                  </CardTitle>
                  <CardDescription>
                    {video.description}
                  </CardDescription>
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
            Celebrate Pakistani Culture
          </h2>
          <p className="text-xl text-pakistan-white/90 mb-8 leading-relaxed">
            Our culture is our strength, our diversity is our beauty.
            Let's preserve and promote the rich heritage of Pakistan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg">
              <Heart className="w-5 h-5 mr-2" />
              Explore More Culture
            </Button>
            <Button variant="outline-pakistan" size="lg">
              <Globe className="w-5 h-5 mr-2" />
              Share Our Heritage
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}