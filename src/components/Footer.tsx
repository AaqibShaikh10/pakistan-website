import { Flag, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom"; // Import Link for navigation

export default function Footer() {
  return (
    <footer className="bg-pakistan-green-dark text-pakistan-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Flag className="w-6 h-6 text-pakistan-gold animate-flag-wave" />
              <h3 className="text-xl font-bold">Pakistan Independence Day</h3>
            </div>
            <p className="text-pakistan-white/80 leading-relaxed">
              Celebrating 77 years of independence, honoring our heroes, and building
              a prosperous future for Pakistan. Unity, Faith, Discipline.
            </p>
          </div>

          {/* --- EDITED QUICK LINKS SECTION --- */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pakistan-gold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/history" className="text-pakistan-white/80 hover:text-pakistan-gold transition-colors">
                  Pakistan History
                </Link>
              </li>
              <li>
                <Link to="/military" className="text-pakistan-white/80 hover:text-pakistan-gold transition-colors">
                  Pakistan Army
                </Link>
              </li>
              <li>
                <Link to="/culture" className="text-pakistan-white/80 hover:text-pakistan-gold transition-colors">
                  Culture & Heritage
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-pakistan-white/80 hover:text-pakistan-gold transition-colors">
                  National Achievements
                </Link>
              </li>
            </ul>
          </div>

          {/* National Symbols */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pakistan-gold">
              National Symbols
            </h3>
            <div className="space-y-2 text-pakistan-white/80">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-pakistan-gold" />
                <span>National Animal: Markhor</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-pakistan-gold" />
                <span>National Game: Field Hockey</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-pakistan-gold" />
                <span>National Bird: Chukar Partridge</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-pakistan-gold" />
                <span>National Flower: Jasmine</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-pakistan-green-light mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 text-pakistan-white/80">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-pakistan-gold" />
              <span>for Pakistan</span>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-pakistan-white/80">
                Created by <span className="text-pakistan-gold font-semibold">Fahad</span>
              </p>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-pakistan-white/60 text-sm">
              © 2024 Pakistan Independence Day. All rights reserved.
              Long Live Pakistan! 🇵🇰
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}