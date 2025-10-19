import React, { useState } from 'react';
import { 
  MapPin, 
  Home, 
  Users, 
  CheckCircle,
  Palmtree,
  AlertCircle
} from 'lucide-react';
import { submitToAirtable } from './lib/airtable';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    investmentRange: '',
    message: '',
    onePager: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setFormData({
      ...formData,
      [target.name]: value as any,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Submit to Airtable
      await submitToAirtable(formData);
      
      // Show success message
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        investmentRange: '',
        message: '',
        onePager: false,
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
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
            preload="metadata"
            poster="/assets/lancing-beach-poster.jpg"
            className="w-full h-full object-cover"
          >
            <source 
              src="/assets/lancing-beach-webs.mp4" 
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
          <h1 className="text-5xl md:text-7xl mb-4 leading-tight tracking-tight">
            <span className="font-bold">Luxury Living</span><br />
            <span className="font-medium">That Actually Deliver Returns</span>
          </h1>
          <div className="text-xl md:text-2xl text-white/90 mb-8 font-semibold">
            <div className="mb-2">18%-25% IRR • From $20k Entry • Full Capital Return in 38 Months</div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => document.getElementById('investors')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 hover:bg-opacity-30 text-white font-light rounded-full transition-all duration-300"
            >
              Reserve Your Allocation
            </button>
            {/* feature flipping: "Get the 1-pager" button temporarily disabled (asset not ready). Keeping original button commented for easy restore. */}
            {/*
            <button 
              onClick={() => document.getElementById('investors')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-white font-medium hover:text-opacity-80 transition-all duration-300 underline underline-offset-4"
            >
              Get the 1-pager
            </button>
            */}
          </div>
        </div>
      </section>

      {/* Investment Opportunity Section */}
      <section id="opportunity" className="min-h-screen flex items-center py-20 bg-white">
        <div className="w-full max-w-6xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight">
              The Investment Opportunity
            </h2>
            <div className="w-16 h-px bg-ocean-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-green-200 transition-colors duration-300">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Your Returns</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                20% annual returns projected on your investment. Put in $50k, get around $2,500 every quarter in your pocket. Break even in 24-38 months.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-yellow-200 transition-colors duration-300">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Why Lombok Now</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                Land values have been growing 15% per year for the past 3 years. Exactly like Bali was in 2015 — before it exploded. You're getting in before the market gets crowded and prices go up.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-blue-200 transition-colors duration-300">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-6 tracking-wide">Security & Alignment</h3>
              <p className="text-stone-700 leading-relaxed font-medium text-sm">
                We put $150k of our own money into this project. That's 33% of the total. If you lose, we lose even more. All operating costs are already included in the model.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Investment Section */}
      <section id="investors" className="h-screen flex items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-stone-800">
        <div className="w-full max-w-2xl mx-auto px-8 text-center">
          <div className="text-white mb-10">
            <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight">
              Join the Early Circle
            </h2>
            <p className="text-base leading-relaxed text-stone-200">
              We're opening the first investor round for the Nomio flagship site. Be part of the project defining how premium remote living looks and performs in Indonesia's next growth destination.
            </p>
          </div>

          <div className="bg-white p-8">
              <h3 className="text-xl font-light text-stone-900 mb-12">
                Investment Inquiry
              </h3>
              
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded">
                  <div className="flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-12 h-12 text-ocean-500 mx-auto mb-6" />
                  <h4 className="text-xl font-semibold text-stone-900 mb-4">Thank You</h4>
                  <p className="text-stone-700 font-medium">We'll share detailed information within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="space-y-8">
                    <div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-0 py-4 border-0 border-b border-stone-200 focus:border-stone-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-400 transition-colors duration-300"
                        placeholder="Full Name"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-0 py-4 border-0 border-b border-stone-200 focus:border-stone-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-400 transition-colors duration-300"
                        placeholder="Email Address"
                      />
                    </div>
                  </div>

                  <div>
                    <select
                      id="investmentRange"
                      name="investmentRange"
                      required
                      value={formData.investmentRange}
                      onChange={handleInputChange}
                      className="w-full px-0 py-4 border-0 border-b border-stone-200 focus:border-stone-400 focus:ring-0 bg-transparent text-stone-900 transition-colors duration-300"
                    >
                      <option value="">Investment Range *</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-250k">$100,000 - $250,000</option>
                      <option value="250k+">$250,000+</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-0 py-4 border-0 border-b border-stone-200 focus:border-stone-400 focus:ring-0 bg-transparent text-stone-900 placeholder-stone-400 resize-none transition-colors duration-300"
                      placeholder="Message (optional)"
                    />
                  </div>

                  {/* feature flipping: One-Pager checkbox temporarily disabled (asset not ready). Keeping original block commented for easy restore. */}
                  {/**
                  <div className="flex items-center gap-3 pt-2">
                    <input
                      id="onePager"
                      name="onePager"
                      type="checkbox"
                      checked={formData.onePager}
                      onChange={handleInputChange}
                      className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-600"
                    />
                    <label htmlFor="onePager" className="text-sm text-stone-700 select-none">
                      I want to receive the One-Pager
                    </label>
                  </div>
                  */}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white transition-colors duration-300 mt-12 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                </form>
              )}
            </div>
        </div>
      </section>

    </div>
  );
}

export default App;