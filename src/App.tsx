import { useState, useEffect } from "react";
import {
  Diamond, Gem, Award, Shield, Users, Star, Globe,
  Phone, Mail, MapPin, Instagram, Facebook, Linkedin,
  Youtube, ChevronDown, Menu, X 
} from "lucide-react";
import "./IMG_20250819_224932.jpg"
import "./videos/3124-166335839.mp4";

// Simple motion library implementation (since we can't import framer-motion)
const useInView = (threshold = 0.1) => {
  const [isInView, setIsInView] = useState(false);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return [setRef, isInView];
};

const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const [ref, isInView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${isInView
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-8'
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const FloatingDiamond = ({ size = 'w-4 h-4', delay = 0, position = 'top-10 left-10' }) => (
  <div
    className={`absolute ${position} ${size} text-yellow-300/30 animate-pulse`}
    style={{
      animationDelay: `${delay}s`,
      animationDuration: '6s'
    }}
  >
    <Diamond className="w-full h-full" />
  </div>
);

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Add custom CSS for advanced animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(250, 204, 21, 0.3); }
          50% { box-shadow: 0 0 40px rgba(250, 204, 21, 0.6); }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(250, 204, 21, 0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        .glow-effect {
          animation: glow 3s ease-in-out infinite;
        }
        .orbit {
          animation: orbit 10s linear infinite;
        }
        .parallax {
          transform: translateY(${scrollY * 0.5}px);
        }
      `;
    document.head.appendChild(style);

    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, [scrollY]);

  const services = [
    {
      icon: Diamond,
      title: "Diamond Design",
      description: "Custom diamond designs crafted with precision and artistry for your unique vision."
    },
    {
      icon: Gem,
      title: "Custom Jewelry",
      description: "Bespoke jewelry pieces tailored to your personal style and preferences."
    },
    {
      icon: Award,
      title: "Certification",
      description: "Professional certification ensuring authenticity and quality of every diamond."
    },
    {
      icon: Shield,
      title: "Repair & Maintenance",
      description: "Expert repair and maintenance services to keep your jewelry pristine."
    }
  ];

  const processSteps = [
    {
      title: "Selecting the Diamond Seed",
      description: "We begin with carefully selected diamond seeds that serve as the foundation for growth."
    },
    {
      title: "Placing in Growth Chamber",
      description: "Seeds are placed in specialized chambers that replicate natural diamond formation conditions."
    },
    {
      title: "Diamond Growth",
      description: "Under controlled pressure and temperature, diamonds grow layer by layer over weeks."
    },
    {
      title: "Cooling & Purification",
      description: "Gradual cooling and purification processes ensure structural integrity and clarity."
    },
    {
      title: "Cutting & Polishing",
      description: "Master craftsmen cut and polish each diamond to maximize brilliance and fire."
    },
    {
      title: "Quality Grading",
      description: "Final quality assessment and grading according to international standards."
    }
  ];

  const whyChoosePoints = [
    {
      title: "Flawless Brilliance",
      description: "Our lab-grown diamonds exhibit exceptional clarity and brilliance, rivaling the finest natural stones."
    },
    {
      title: "Ethically Perfect",
      description: "100% conflict-free diamonds created in controlled environments with minimal environmental impact."
    },
    {
      title: "Masterful Craftsmanship",
      description: "Each piece is crafted by skilled artisans with decades of experience in fine jewelry."
    },
    {
      title: "Trust & Transparency",
      description: "Complete transparency in our processes with full certification and lifetime guarantees."
    }
  ];

  const stats = [
    { number: "15+", label: "Years" },
    { number: "5,000+", label: "Clients" },
    { number: "4.9/5", label: "Reviews" },
    { number: "50+", label: "Countries" }
  ];

  const countries = [
    "United States", "Canada", "United Kingdom", "Germany", "France", "Italy", "Spain", "Netherlands",
    "Australia", "New Zealand", "Japan", "Singapore", "Hong Kong", "India", "UAE", "Saudi Arabia"
  ];
  

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Floating Diamonds Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <FloatingDiamond size="w-3 h-3" delay={0} position="top-10 left-10" />
        <FloatingDiamond size="w-2 h-2" delay={2} position="top-20 right-20" />
        <FloatingDiamond size="w-4 h-4" delay={4} position="bottom-20 left-20" />
        <FloatingDiamond size="w-3 h-3" delay={1} position="top-1/2 right-10" />
        <FloatingDiamond size="w-2 h-2" delay={3} position="bottom-10 right-1/3" />
      </div>

      {/* Enhanced Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/95 backdrop-blur-lg border-b border-yellow-300/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Animated Logo */}
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <Diamond className="w-10 h-10 text-yellow-300 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
                <div className="absolute inset-0 w-10 h-10 border-2 border-yellow-300/30 rounded-full animate-ping"></div>
              </div>
              <span className="text-2xl font-bold text-yellow-300 tracking-wider">AG DIAMOND</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-8">
              {['HOME', 'ABOUT US', 'SERVICES', 'LAB-GROWN PROCESS', 'WHY CHOOSE US', 'CONTACT'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('lab-grown-process', 'process').replace('why-choose-us', 'why-choose')}`}
                  className="relative text-gray-300 hover:text-yellow-300 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-yellow-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Social Media with Hover Effects */}
            <div className="hidden lg:flex space-x-4">
              {[Instagram, Facebook, Linkedin, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-400 hover:text-yellow-300 hover:bg-yellow-300/10 transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-gray-900/98 backdrop-blur-lg`}>
          <div className="px-4 py-6 space-y-4">
            {['HOME', 'ABOUT US', 'SERVICES', 'LAB-GROWN PROCESS', 'WHY CHOOSE US', 'CONTACT'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('lab-grown-process', 'process').replace('why-choose-us', 'why-choose')}`}
                className="block text-gray-300 hover:text-yellow-300 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

{/* Enhanced Hero Section with Pixabay Video Background */}
<section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
  
  {/* Add custom CSS animations */}
  <style >{`
    @keyframes float {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-20px) scale(1.05); }
    }
    @keyframes shimmer-bg {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    .shimmer-bg {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
      background-size: 200% 100%;
      animation: shimmer-bg 3s infinite;
    }
    .video-bg {
      object-fit: cover;
      width: 100vw;
      height: 100vh;
    }
  `}</style>
  
  {/* Pixabay Video Background */}
  <div className="absolute inset-0">
    
    {/* HTML5 Video Background from Pixabay */}
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
        poster="https://cdn.pixabay.com/photo/2023/04/21/15/01/diamonds-7941755_1280.jpg"
      >
        {/* Replace this URL with your chosen Pixabay video URL */}
        <source src="https://cdn.pixabay.com/video/2016/05/12/3122-166335826_large.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        Your browser does not support the video tag.
      </video>
    </div>

    {/* Fallback: Static Background with Animation (shows while video loads) */}
    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="absolute inset-0 shimmer-bg opacity-20"></div>
      <div className="absolute inset-0">
        <div className="w-full h-full bg-cover bg-center opacity-30" 
             style={{
               backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><radialGradient id="diamond"><stop offset="0%" stop-color="%23fbbf24" stop-opacity="0.3"/><stop offset="50%" stop-color="%2310b981" stop-opacity="0.1"/><stop offset="100%" stop-color="%236366f1" stop-opacity="0.2"/></radialGradient></defs><polygon points="500,100 700,300 600,800 400,800 300,300" fill="url(%23diamond)" transform="rotate(45 500 500)"/><polygon points="500,200 650,350 550,700 450,700 350,350" fill="url(%23diamond)" opacity="0.5" transform="rotate(-45 500 500)"/></svg>')`,
               animation: 'float 8s ease-in-out infinite'
             }}>
        </div>
      </div>
    </div>
    
    {/* Dark overlay for better text readability */}
    <div className="absolute inset-0 bg-black/50"></div>
    <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-emerald-900/30 to-gray-900/60"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>

    {/* Animated Geometric Patterns (Optional - you can remove these if video is busy) */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-yellow-300/30 rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
      <div className="absolute top-3/4 right-1/4 w-24 h-24 border border-emerald-400/30 rotate-12 animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-yellow-300/10 rotate-45 animate-bounce" style={{ animationDuration: '3s' }}></div>
    </div>
  </div>

  <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
    <AnimatedSection>
      <h1 className="text-6xl md:text-8xl font-bold text-yellow-300 mb-6 tracking-wider uppercase drop-shadow-2xl">
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">A</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">G</span>
        <span className="mx-4"></span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">D</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">I</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">A</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">M</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">O</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">N</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">D</span>
        <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">S</span>
      </h1>
    </AnimatedSection>

    <AnimatedSection delay={500}>
      <p className="text-xl md:text-3xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-lg">
        Crafting <span className="text-yellow-300 font-semibold">timeless elegance</span> with ethically perfect lab-grown diamonds that capture the essence of luxury and sophistication.
      </p>
    </AnimatedSection>

    <AnimatedSection delay={1000}>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button className="group relative bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 px-10 py-4 rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 glow-effect shadow-2xl">
          <span className="relative z-10">EXPLORE COLLECTION</span>
          <div className="absolute inset-0 bg-white/20 shimmer"></div>
        </button>
        <button className="group border-2 border-yellow-300 text-yellow-300 px-10 py-4 rounded-full font-semibold text-lg hover:bg-yellow-300 hover:text-gray-900 transition-all duration-300 hover:scale-105 backdrop-blur-sm shadow-2xl">
          CALL NOW
          <Phone className="inline-block w-5 h-5 ml-2 group-hover:animate-bounce" />
        </button>
      </div>
    </AnimatedSection>
  </div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
    <ChevronDown className="w-8 h-8 text-yellow-300 animate-bounce drop-shadow-lg" />
  </div>
</section>

{/* Enhanced About Section */}
<section id="about" className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-10 right-10 w-64 h-64 border border-yellow-300 rotate-45 animate-spin" style={{ animationDuration: '30s' }}></div>
    <div className="absolute bottom-10 left-10 w-48 h-48 border border-emerald-400 rotate-12 animate-pulse"></div>
  </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <AnimatedSection>
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 uppercase tracking-wide">
          Luxury Redefined
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8"></div>
      </div>
    </AnimatedSection>

    <div className="grid lg:grid-cols-3 gap-16 items-center mb-20">
      <AnimatedSection delay={200}>
        <div className="text-center lg:text-left">
          <h3 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6 uppercase">
            Royal Quality, Accessible Luxury
          </h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            Experience the pinnacle of diamond craftsmanship without compromise. Our lab-grown diamonds offer the same brilliance, fire, and scintillation as mined diamonds.
          </p>
          <div className="flex items-center justify-center lg:justify-start space-x-4">
            <Star className="w-6 h-6 text-yellow-300" />
            <span className="text-yellow-300 font-semibold">Premium Quality Guaranteed</span>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={400}>
        <div className="flex justify-center">
          <div className="relative group">
            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-yellow-300/20 via-emerald-400/20 to-yellow-300/20 flex items-center justify-center border-4 border-yellow-300/40 shadow-2xl shadow-yellow-300/20 group-hover:shadow-yellow-300/40 transition-all duration-500 glow-effect overflow-hidden">
              {/* Video Element */}
              <video 
                className="w-72 h-72 rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onError={(e) => {
                  // Fallback to diamond icon if video fails to load
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              >
                {/* Your selected Pixabay video */}
                <source src="https://cdn.pixabay.com/video/2016/05/12/3121-166335819_large.mp4" type="video/mp4" />
                
                {/* Fallback message for very old browsers */}
                Your browser does not support the video tag.
              </video>
              
              {/* Fallback Diamond Icon (hidden by default) */}
              <div className="hidden w-72 h-72 rounded-full items-center justify-center bg-gradient-to-br from-yellow-300/30 to-emerald-400/30">
                <Diamond className="w-40 h-40 text-yellow-300 animate-pulse" />
              </div>
              
              {/* Overlay gradient for better blend */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-300/10 via-transparent to-emerald-400/10 pointer-events-none"></div>
            </div>
            
            {/* Animated border rings */}
            <div className="absolute inset-0 rounded-full border-4 border-yellow-300/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border-2 border-emerald-400/20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400 rounded-full animate-bounce"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-yellow-300 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -left-6 w-4 h-4 bg-yellow-300/60 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute top-1/4 -right-6 w-3 h-3 bg-emerald-400/60 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={600}>
        <div className="text-center lg:text-right">
          <h3 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6 uppercase">
            Global Excellence
          </h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            With over 15 years of expertise in diamond cultivation and jewelry craftsmanship, we've established ourselves as pioneers in ethical luxury.
          </p>
          <div className="flex items-center justify-center lg:justify-end space-x-4">
            <Globe className="w-6 h-6 text-emerald-400" />
            <span className="text-emerald-400 font-semibold">50+ Countries Served</span>
          </div>
        </div>
      </AnimatedSection>
    </div>

    {/* Animated Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { icon: Award, title: "Quality", description: "Exceptional standards", color: "text-yellow-300" },
        { icon: Shield, title: "Heritage", description: "15+ years expertise", color: "text-emerald-400" },
        { icon: Gem, title: "Craftsmanship", description: "Master artisans", color: "text-yellow-300" },
        { icon: Users, title: "Trust", description: "5000+ clients", color: "text-emerald-400" }
      ].map((item, index) => (
        <AnimatedSection key={index} delay={index * 200}>
          <div className="text-center group cursor-pointer">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-800/50 flex items-center justify-center border-2 border-yellow-300/30 group-hover:border-yellow-300 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-yellow-300/30 group-hover:scale-110">
              <item.icon className={`w-10 h-10 ${item.color} group-hover:animate-pulse`} />
            </div>
            <h4 className="text-xl font-bold text-yellow-300 mb-3 uppercase">{item.title}</h4>
            <p className="text-gray-400">{item.description}</p>
          </div>
        </AnimatedSection>
      ))}
    </div>
  </div>
</section>

      {/* Enhanced Services Section */}
      <section id="services" className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 uppercase">
                Exquisite Services
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8"></div>
              <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
                From bespoke designs to meticulous craftsmanship, we offer comprehensive services that cater to your every diamond and jewelry need.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 200}>
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/10 to-emerald-400/10 rounded-2xl transform rotate-6 group-hover:rotate-3 transition-transform duration-300"></div>
                  <div className="relative bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl border border-emerald-400/20 hover:border-yellow-300/50 transition-all duration-500 group hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-2">
                    <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-yellow-300/20 to-emerald-400/20 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-yellow-300/30 group-hover:to-emerald-400/30 transition-all duration-300 group-hover:scale-110">
                      <service.icon className="w-10 h-10 text-yellow-300 group-hover:animate-pulse" />
                    </div>
                    <h3 className="text-xl font-bold text-yellow-300 mb-4 text-center uppercase">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-center leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Process Timeline */}
      <section id="process" className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-yellow-300/10 to-transparent animate-pulse" style={{ animationDuration: '4s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 uppercase">
                Lab-grown Process
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8"></div>
              <p className="text-gray-300 max-w-3xl mx-auto text-lg">
                Discover the meticulous journey from diamond seed to finished masterpiece through our advanced cultivation process.
              </p>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Animated Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-300 via-emerald-400 to-yellow-300"></div>

            {processSteps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 300}>
                <div className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="group">
                      <div className="relative bg-gray-800/90 backdrop-blur-sm p-8 rounded-2xl border border-emerald-400/30 hover:border-yellow-300/60 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-2">
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/5 to-emerald-400/5 rounded-2xl"></div>
                        <div className="relative">
                          <h3 className="text-2xl font-bold text-yellow-300 mb-4 uppercase">
                            {step.title}
                          </h3>
                          <p className="text-gray-300 leading-relaxed text-lg">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Step Number */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-yellow-300 to-emerald-400 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-2xl shadow-yellow-300/30 hover:scale-125 transition-transform duration-300 cursor-pointer group">
                    <span className="text-gray-900 font-bold text-xl">{index + 1}</span>
                    <div className="absolute inset-0 rounded-full border-2 border-yellow-300/50 animate-ping group-hover:animate-none"></div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Why Choose Us */}
      <section id="why-choose" className="py-24 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <AnimatedSection>
              <div className="relative">
                <div className="relative group">
                  <div className="w-96 h-96 mx-auto rounded-full bg-gradient-to-br from-yellow-300/20 via-emerald-400/20 to-yellow-300/20 flex items-center justify-center border-4 border-yellow-300/40 shadow-2xl shadow-yellow-300/30 group-hover:shadow-yellow-300/50 transition-all duration-500 glow-effect">
                   <img src="" alt="" />
                   {/* img of why  */}
                    {/* <Diamond className="w-56 h-56 text-yellow-300 animate-pulse group-hover:rotate-180 transition-transform duration-1000" /> */}
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-yellow-300/20 animate-ping"></div>

                  {/* Orbiting Elements */}
                  <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                    <div className="absolute top-0 left-1/2 w-4 h-4 bg-emerald-400 rounded-full transform -translate-x-1/2 -translate-y-2"></div>
                  </div>
                  <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                    <div className="absolute bottom-0 right-1/2 w-3 h-3 bg-yellow-300 rounded-full transform translate-x-1/2 translate-y-2"></div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={600}>
              <div>
                <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-12 uppercase">
                  Why Choose Us
                </h2>

                <div className="space-y-8">
                  {whyChoosePoints.map((point, index) => (
                    <div key={index} className="group">
                      <div className="border-l-4 border-yellow-300/50 pl-8 hover:border-yellow-300 transition-all duration-300 hover:pl-10">
                        <h3 className="text-2xl font-bold text-yellow-300 mb-3 uppercase group-hover:text-emerald-400 transition-colors duration-300">
                          {point.title}
                        </h3>
                        <p className="text-gray-300 leading-relaxed text-lg group-hover:text-white transition-colors duration-300">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Enhanced Statistics */}
      <section className="py-20 bg-gradient-to-r from-gray-800 via-emerald-900/30 to-gray-800 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/10 to-transparent animate-pulse" style={{ animationDuration: '3s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} delay={index * 200}>
                <div className="text-center group cursor-pointer">
                  <div className="relative">
                    <div className="text-5xl lg:text-7xl font-bold text-yellow-300 mb-4 group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="absolute inset-0 bg-yellow-300/10 rounded-full blur-xl group-hover:bg-yellow-300/20 transition-all duration-300"></div>
                  </div>
                  <div className="text-gray-400 uppercase tracking-wider text-lg group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-24 bg-gray-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-32 h-32 border border-yellow-300 rotate-45 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-emerald-400/20 rotate-12 animate-bounce" style={{ animationDuration: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 uppercase">
                Contact Us
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8"></div>
              <p className="text-gray-300 max-w-3xl mx-auto text-lg">
                Ready to begin your journey with AG DIAMONDS? Get in touch with our experts today.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-20">
            <AnimatedSection delay={300}>
              <div className="relative group">
                <div className="bg-gradient-to-br from-gray-800/90 to-gray-700/90 backdrop-blur-sm p-12 rounded-3xl h-96 flex items-center justify-center border border-emerald-400/30 hover:border-yellow-300/50 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-300/20 group-hover:-translate-y-2">
                  <div className="text-center">
                    <div className="relative mb-8">
                      <Globe className="w-20 h-20 text-yellow-300 mx-auto group-hover:animate-spin transition-all duration-500" />
                      <div className="absolute inset-0 bg-yellow-300/20 rounded-full blur-xl group-hover:bg-yellow-300/30 transition-all duration-300"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-yellow-300 mb-6 uppercase">
                      Global Presence
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      Serving clients across USA, Europe, India, UAE, and 50+ countries worldwide with unmatched excellence
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={600}>
              <div className="relative">
                <form className="space-y-6">
                  <div className="group">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-emerald-400/30 rounded-xl text-white placeholder-gray-400 focus:border-yellow-300 focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-emerald-400/50"
                    />
                  </div>
                  <div className="group">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-emerald-400/30 rounded-xl text-white placeholder-gray-400 focus:border-yellow-300 focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-emerald-400/50"
                    />
                  </div>
                  <div className="group">
                    <select className="w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-emerald-400/30 rounded-xl text-white focus:border-yellow-300 focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-emerald-400/50">
                      <option value="">Select Country</option>
                      {countries.map((country, index) => (
                        <option key={index} value={country} className="bg-gray-800">
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="group">
                    <textarea
                      rows={4}
                      placeholder="Your Message"
                      className="w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-emerald-400/30 rounded-xl text-white placeholder-gray-400 focus:border-yellow-300 focus:outline-none transition-all duration-300 resize-none focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-emerald-400/50"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-yellow-300/30 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
                  >
                    <span className="relative z-10">SEND MESSAGE</span>
                    <div className="absolute inset-0 bg-white/20 shimmer"></div>
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Enhanced Newsletter */}
      <section className="py-20 bg-gradient-to-r from-emerald-900/30 via-gray-800 to-emerald-900/30 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-16 h-16 bg-yellow-300/20 rotate-45 animate-bounce" style={{ animationDuration: '3s' }}></div>
          <div className="absolute bottom-10 right-10 w-12 h-12 bg-emerald-400/20 rounded-full animate-pulse"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-300 mb-6 uppercase">
              Stay Updated with AG DIAMONDS
            </h2>
            <p className="text-gray-300 mb-12 text-lg">
              Subscribe to receive the latest updates on our collections, exclusive offers, and diamond insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-emerald-400/30 rounded-xl text-white placeholder-gray-400 focus:border-yellow-300 focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-yellow-300/20"
              />
              <button className="bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-yellow-300/30 transition-all duration-300 whitespace-nowrap hover:scale-105 relative overflow-hidden group">
                <span className="relative z-10">SUBSCRIBE</span>
                <div className="absolute inset-0 bg-white/20 shimmer"></div>
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 border-t border-yellow-300/20 py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-64 h-64 border border-yellow-300 rotate-45 animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <AnimatedSection>
              <div>
                <div className="flex items-center space-x-3 mb-8 group">
                  <Diamond className="w-10 h-10 text-yellow-300 group-hover:rotate-45 transition-transform duration-300" />
                  <span className="text-2xl font-bold text-yellow-300">AG DIAMONDS</span>
                </div>
                <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                  Crafting eternal brilliance through ethically perfect lab-grown diamonds and masterful craftsmanship.
                </p>
                <div className="flex space-x-4">
                  {[Instagram, Facebook, Linkedin, Youtube].map((Icon, index) => (
                    <div
                      key={index}
                      className="w-12 h-12 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-400 hover:text-yellow-300 hover:bg-yellow-300/10 cursor-pointer transition-all duration-300 hover:scale-110"
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 uppercase">Quick Links</h3>
                <ul className="space-y-3">
                  {['About Us', 'Lab-grown Process', 'Services', 'Certification'].map((link, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-300 hover:pl-2">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 uppercase">Our Services</h3>
                <ul className="space-y-3">
                  {['Diamond Design', 'Custom Jewelry', 'Certification', 'Repair & Maintenance'].map((service, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-yellow-300 transition-colors duration-300 hover:pl-2">{service}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={600}>
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 uppercase">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 group">
                    <Mail className="w-6 h-6 text-yellow-300 group-hover:animate-bounce" />
                    <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">info@agdiamond.com</span>
                  </div>
                  <div className="flex items-center space-x-4 group">
                    <Phone className="w-6 h-6 text-yellow-300 group-hover:animate-bounce" />
                    <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-4 group">
                    <MapPin className="w-6 h-6 text-yellow-300 group-hover:animate-bounce" />
                    <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Global Presence</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={800}>
            <div className="border-t border-yellow-300/20 pt-12 text-center">
              <p className="text-gray-400 text-lg">
                © 2024 AG DIAMONDS. All rights reserved. | <span className="text-yellow-300">Crafting Eternal Brilliance</span>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </footer>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 bg-gradient-to-r from-yellow-300 to-emerald-400 rounded-full flex items-center justify-center text-gray-900 shadow-2xl shadow-yellow-300/30 hover:shadow-yellow-300/50 transition-all duration-300 hover:scale-110 glow-effect group">
          <Phone className="w-8 h-8 group-hover:animate-bounce" />
        </button>
      </div>

      {/* Scroll to Top Button */}
      <div className={`fixed bottom-8 left-8 z-50 transition-all duration-300 ${scrollY > 300 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-yellow-300/30 rounded-full flex items-center justify-center text-yellow-300 hover:bg-yellow-300/10 hover:border-yellow-300 transition-all duration-300 hover:scale-110"
        >
          <ChevronDown className="w-6 h-6 rotate-180" />
        </button>
      </div>
    </div>
  );
}

export default App;