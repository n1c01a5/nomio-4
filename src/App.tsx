import React, { useState } from 'react';
import { 
  MapPin, 
  Wifi, 
  Users, 
  Waves, 
  Mail, 
  Phone,
  Send,
  CheckCircle
} from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    investmentRange: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-ocean-50 to-sand-50">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source 
              src="https://f005.backblazeb2.com/file/lombok/202509191544+(1).mp4" 
              type="video/mp4" 
            />
            <div className="w-full h-full bg-gradient-to-br from-ocean-200 via-ocean-300 to-sand-200"></div>
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-8 max-w-5xl">
          <div className="flex items-center justify-center mb-8">
            <MapPin className="w-5 h-5 mr-2 text-white opacity-80" />
            <span className="text-sm font-medium tracking-widest uppercase">Nomio — South Lombok</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-light mb-8 leading-none tracking-tight">
            Ocean Stays
            <span className="block font-medium">for builders</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => document.getElementById('investors')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 hover:bg-opacity-30 text-white font-light rounded-full transition-all duration-300"
            >
              Join the early circle
            </button>
            <button 
              onClick={() => window.open('#', '_blank')}
              className="text-white font-medium hover:text-opacity-80 transition-all duration-300 underline underline-offset-4"
            >
              Get the 1-pager
            </button>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="min-h-screen flex items-center bg-gradient-to-br from-ocean-50 via-white to-sand-50 py-20">
        <div className="w-full max-w-6xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight">
              Our Vision
            </h2>
            <div className="w-16 h-px bg-ocean-400 mx-auto mb-8"></div>
            <p className="text-lg text-stone-700 max-w-3xl mx-auto leading-relaxed font-medium">
              Private oceanfront accommodations where digital nomads find the perfect balance between 
              work and paradise in Lombok's pristine natural setting
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center group">
              <div className="w-16 h-16 bg-ocean-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-ocean-200 transition-colors duration-300">
                <Wifi className="w-7 h-7 text-ocean-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Premium Spaces</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                Thoughtfully designed accommodations with ocean views, 
                high-speed connectivity, and spaces that inspire both rest and creativity
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-sand-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-sand-200 transition-colors duration-300">
                <Waves className="w-7 h-7 text-sand-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Ocean Lifestyle</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                Surf at dawn, work with ocean views, practice yoga at sunset. 
                A lifestyle that harmonizes productivity with natural rhythms
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-coral-200 transition-colors duration-300">
                <Users className="w-7 h-7 text-coral-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Mindful Community</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                Connect with conscious creators and entrepreneurs who value 
                authentic relationships and shared growth experiences
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Investment Section */}
      <section id="investors" className="min-h-screen flex items-center bg-gradient-to-br from-stone-800 via-stone-900 to-stone-800 py-20">
        <div className="w-full max-w-6xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight leading-tight">
                Investment
                <span className="block">Opportunity</span>
              </h2>
              <div className="w-16 h-px bg-ocean-400 mb-8"></div>
              <p className="text-lg mb-12 leading-relaxed font-medium text-stone-200">
                Partner with us to create Indonesia's most sought-after digital nomad retreat. 
                A sustainable investment in the future of remote work and premium travel experiences.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-ocean-400 rounded-full mr-4"></div>
                  <span className="font-medium text-stone-200">Prime oceanfront location with secured permits</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-ocean-400 rounded-full mr-4"></div>
                  <span className="font-medium text-stone-200">Sustainable design with local materials and practices</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-ocean-400 rounded-full mr-4"></div>
                  <span className="font-medium text-stone-200">Experienced hospitality and development team</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-ocean-400 rounded-full mr-4"></div>
                  <span className="font-medium text-stone-200">Growing market demand for premium coliving spaces</span>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-700">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-8">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-ocean-400 mr-3" />
                    <span className="text-stone-200 font-medium text-sm">hello@lombokcoliving.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-ocean-400 mr-3" />
                    <span className="text-stone-200 font-medium text-sm">+62 123 456 789</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10">
              <h3 className="text-2xl font-semibold text-stone-900 mb-8 tracking-wide">
                Investment Inquiry
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-12 h-12 text-ocean-500 mx-auto mb-6" />
                  <h4 className="text-xl font-semibold text-stone-900 mb-4">Thank You</h4>
                  <p className="text-stone-700 font-medium">We'll share detailed information within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-stone-700 mb-3 uppercase tracking-widest">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-0 py-3 border-0 border-b border-stone-300 focus:border-ocean-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-500 font-medium transition-colors duration-200"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-stone-700 mb-3 uppercase tracking-widest">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-0 py-3 border-0 border-b border-stone-300 focus:border-ocean-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-500 font-medium transition-colors duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold text-stone-700 mb-3 uppercase tracking-widest">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-0 py-3 border-0 border-b border-stone-300 focus:border-ocean-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-500 font-medium transition-colors duration-200"
                      placeholder="Investment Firm"
                    />
                  </div>

                  <div>
                    <label htmlFor="investmentRange" className="block text-xs font-semibold text-stone-700 mb-3 uppercase tracking-widest">
                      Investment Range
                    </label>
                    <select
                      id="investmentRange"
                      name="investmentRange"
                      required
                      value={formData.investmentRange}
                      onChange={handleInputChange}
                      className="w-full px-0 py-3 border-0 border-b border-stone-300 focus:border-ocean-400 focus:ring-0 bg-transparent text-stone-900 font-medium transition-colors duration-200"
                    >
                      <option value="">Select range</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-250k">$100,000 - $250,000</option>
                      <option value="250k-500k">$250,000 - $500,000</option>
                      <option value="500k-1m">$500,000 - $1,000,000</option>
                      <option value="1m+">$1,000,000+</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-stone-700 mb-3 uppercase tracking-widest">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-0 py-3 border-0 border-b border-stone-300 focus:border-ocean-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-500 font-medium resize-none transition-colors duration-200"
                      placeholder="Share your investment goals and questions..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-8 py-4 bg-stone-800 hover:bg-stone-700 text-white font-semibold rounded-full transition-colors duration-200 mt-10"
                  >
                    <Send className="w-4 h-4 mr-3" />
                    Send Inquiry
                  </button>

                  <p className="text-xs text-stone-600 text-center font-medium mt-6">
                    Your information is kept confidential and secure.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;