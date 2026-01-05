import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Newspaper, X, ChevronUp } from "lucide-react";

import HeroSection from "../components/HeroSection";
import { ImpactSection } from "../components/ImpactSection";
import VideoBanner from "../components/VideoBanner";
import OurCauses from "../components/CausesSection";
import CTASection from "../components/CTASection";

export const Home = () => {
  const newsResponse = useQuery(api.news.getNews);
  const news = newsResponse?.data ?? [];
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative">
      <HeroSection />
      <ImpactSection />
      <VideoBanner />
      <OurCauses />
      <CTASection />

      {/* News Widget */}
      {news.length > 0 && (
        <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start pointer-events-none">
          {isOpen ? (
            <div className="pointer-events-auto w-80 bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border border-gray-100 overflow-hidden transition-all animate-in slide-in-from-bottom-4">
              {/* Header */}
              <div className="bg-orange-500 p-3 flex justify-between items-center text-white">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Newspaper className="h-4 w-4" />
                  <span>Latest Updates</span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* News List */}
              <div className="max-h-72 overflow-y-auto p-3 custom-scrollbar">
                {news.slice(0, 5).map((item, index) => (
                  <div
                    key={item._id}
                    className={`group py-3 ${
                      index !== news.slice(0, 5).length - 1 ? "border-b border-gray-50" : ""
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-gray-900 group-hover:text-orange-600 transition-colors leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-2 bg-gray-50 text-center border-t border-gray-100">
                 <button className="text-[11px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600">
                    View All News
                 </button>
              </div>
            </div>
          ) : (
            /* Minimized State */
            <button
              onClick={() => setIsOpen(true)}
              className="pointer-events-auto flex items-center gap-2 bg-white px-4 py-3 shadow-lg rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
            >
              <Newspaper className="h-5 w-5 text-orange-500" />
              <span className="text-sm font-medium">News</span>
              <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
export default Home;
