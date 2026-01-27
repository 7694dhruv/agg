import { useState, useEffect } from "react";
import {
  Diamond, Gem, Award, Shield, Users, Star, Globe,
  Phone, Mail, MapPin, Instagram, Facebook, Linkedin,
  Youtube, ChevronDown, Menu, X, Send, CheckCircle
} from "lucide-react";

// Enhanced motion library implementation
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

const AnimatedSection = ({ children, className = "", delay = 0, animation = "fade-up" }) => {
  const [ref, isInView] = useInView(0.1);

  const animationClasses = {
    "fade-up": isInView
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-12',
    "fade-in": isInView
      ? 'opacity-100'
      : 'opacity-0',
    "slide-left": isInView
      ? 'opacity-100 translate-x-0'
      : 'opacity-0 translate-x-12',
    "slide-right": isInView
      ? 'opacity-100 translate-x-0'
      : 'opacity-0 -translate-x-12',
    "scale-up": isInView
      ? 'opacity-100 scale-100'
      : 'opacity-0 scale-95'
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${animationClasses[animation]} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const FloatingElement = ({ children, className = "", delay = 0 }) => (
  <div
    className={`animate-float ${className}`}
    style={{
      animationDelay: `${delay}s`,
      animationDuration: '6s'
    }}
  >
    {children}
  </div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const services = [
    {
      icon: Diamond,
      title: "Diamond Design",
      description: "Custom diamond designs crafted with precision and artistry for your unique vision.",
      features: ["Custom Cuts", "Precision Crafting", "Quality Assurance"]
    },
    {
      icon: Gem,
      title: "Custom Jewelry",
      description: "Bespoke jewelry pieces tailored to your personal style and preferences.",
      features: ["Personalized Design", "Premium Materials", "Expert Craftsmanship"]
    },
    {
      icon: Award,
      title: "Certification",
      description: "Professional certification ensuring authenticity and quality of every diamond.",
      features: ["GIA Certified", "Quality Reports", "Authenticity Guarantee"]
    },
    {
      icon: Shield,
      title: "Repair & Maintenance",
      description: "Expert repair and maintenance services to keep your jewelry pristine.",
      features: ["Professional Repair", "Maintenance Plans", "Lifetime Support"]
    }
  ];

  const processSteps = [
    {
      title: "Diamond Seed Selection",
      description: "We begin with carefully selected diamond seeds that serve as the foundation for growth.",
      icon: "🔬"
    },
    {
      title: "Growth Chamber",
      description: "Seeds are placed in specialized chambers that replicate natural diamond formation conditions.",
      icon: "⚗️"
    },
    {
      title: "Diamond Growth",
      description: "Under controlled pressure and temperature, diamonds grow layer by layer over weeks.",
      icon: "💎"
    },
    {
      title: "Cooling & Purification",
      description: "Gradual cooling and purification processes ensure structural integrity and clarity.",
      icon: "❄️"
    },
    {
      title: "Cutting & Polishing",
      description: "Master craftsmen cut and polish each diamond to maximize brilliance and fire.",
      icon: "✨"
    },
    {
      title: "Quality Grading",
      description: "Final quality assessment and grading according to international standards.",
      icon: "🏆"
    }
  ];

  const whyChoosePoints = [
    {
      title: "Flawless Brilliance",
      description: "Our lab-grown diamonds exhibit exceptional clarity and brilliance, rivaling the finest natural stones.",
      icon: "💫"
    },
    {
      title: "Ethically Perfect",
      description: "100% conflict-free diamonds created in controlled environments with minimal environmental impact.",
      icon: "🌱"
    },
    {
      title: "Masterful Craftsmanship",
      description: "Each piece is crafted by skilled artisans with decades of experience in fine jewelry.",
      icon: "👨‍🎨"
    },
    {
      title: "Trust & Transparency",
      description: "Complete transparency in our processes with full certification and lifetime guarantees.",
      icon: "🤝"
    }
  ];

  const stats = [
    { number: "15+", label: "Years Experience", icon: "📅" },
    { number: "5,000+", label: "Happy Clients", icon: "😊" },
    { number: "4.9/5", label: "Customer Rating", icon: "⭐" },
    { number: "50+", label: "Countries Served", icon: "🌍" }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Enhanced Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 
          ? 'bg-gray-900/95 backdrop-blur-xl border-b border-yellow-300/20 shadow-2xl' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <AnimatedSection animation="fade-in">
              <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="relative">
                  <Diamond className="w-10 h-10 text-yellow-300 transition-all duration-500 group-hover:rotate-45 group-hover:scale-110" />
                  <div className="absolute inset-0 w-10 h-10 border-2 border-yellow-300/30 rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="text-2xl font-bold text-yellow-300 tracking-wider font-cinzel">AG DIAMONDS</span>
              </div>
            </AnimatedSection>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-8">
              {['HOME', 'ABOUT', 'SERVICES', 'PROCESS', 'WHY CHOOSE US', 'CONTACT'].map((item, index) => (
                <AnimatedSection key={item} delay={index * 100} animation="fade-in">
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('why-choose-us', 'why-choose')}`}
                    className="relative text-gray-300 hover:text-yellow-300 transition-all duration-300 group font-medium tracking-wide"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-300 to-emerald-400 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  </a>
                </AnimatedSection>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-yellow-300 hover:bg-yellow-300/10 rounded-lg transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Social Media */}
            <div className="hidden lg:flex space-x-3">
              {[Instagram, Facebook, Linkedin, Youtube].map((Icon, index) => (
                <AnimatedSection key={index} delay={index * 100} animation="fade-in">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-yellow-300 hover:bg-yellow-300/10 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-yellow-300/30"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-500 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden bg-gray-900/98 backdrop-blur-xl border-b border-yellow-300/20`}>
          <div className="px-6 py-6 space-y-4">
            {['HOME', 'ABOUT', 'SERVICES', 'PROCESS', 'WHY CHOOSE US', 'CONTACT'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('why-choose-us', 'why-choose')}`}
                className="block text-gray-300 hover:text-yellow-300 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg"
          >
            <source src="https://cdn.pixabay.com/video/2016/05/12/3122-166335826_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-gray-900/50"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingElement className="absolute top-20 left-10" delay={0}>
            <div className="w-4 h-4 bg-yellow-300/30 rounded-full blur-sm"></div>
          </FloatingElement>
          <FloatingElement className="absolute top-32 right-20" delay={2}>
            <Diamond className="w-6 h-6 text-yellow-300/40" />
          </FloatingElement>
          <FloatingElement className="absolute bottom-32 left-20" delay={4}>
            <div className="w-3 h-3 bg-emerald-400/30 rounded-full blur-sm"></div>
          </FloatingElement>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <AnimatedSection animation="fade-up">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-yellow-300 mb-8 tracking-wider font-cinzel">
              AG DIAMONDS
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={500} animation="fade-up">
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Crafting <span className="text-yellow-300 font-semibold">eternal brilliance</span> with ethically perfect lab-grown diamonds that capture the essence of luxury and sophistication.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={1000} animation="fade-up">
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group relative bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 px-12 py-4 rounded-full font-semibold text-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-300/30">
                <span className="relative z-10 flex items-center">
                  EXPLORE COLLECTION
                  <Diamond className="w-5 h-5 ml-2 group-hover:rotate-180 transition-transform duration-500" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
              </button>
              <button className="group border-2 border-yellow-300 text-yellow-300 px-12 py-4 rounded-full font-semibold text-lg hover:bg-yellow-300 hover:text-gray-900 transition-all duration-500 hover:scale-105 backdrop-blur-sm hover:shadow-2xl hover:shadow-yellow-300/20">
                <span className="flex items-center">
                  CONTACT US
                  <Phone className="w-5 h-5 ml-2 group-hover:animate-pulse" />
                </span>
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll Indicator */}
        <AnimatedSection delay={1500} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-yellow-300 text-sm font-medium tracking-wider">SCROLL DOWN</span>
            <ChevronDown className="w-6 h-6 text-yellow-300 animate-bounce" />
          </div>
        </AnimatedSection>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-32 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 font-cinzel">
                Luxury Redefined
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Experience the pinnacle of diamond craftsmanship with our ethically perfect lab-grown diamonds
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-16 items-center mb-24">
            <AnimatedSection delay={200} animation="slide-right">
              <div className="text-center lg:text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6 font-cinzel">
                  Royal Quality
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg mb-8">
                  Experience the pinnacle of diamond craftsmanship without compromise. Our lab-grown diamonds offer the same brilliance, fire, and scintillation as mined diamonds.
                </p>
                <div className="flex items-center justify-center lg:justify-start space-x-4 bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-yellow-300/20">
                  <Star className="w-6 h-6 text-yellow-300" />
                  <span className="text-yellow-300 font-semibold">Premium Quality Guaranteed</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400} animation="scale-up">
              <div className="flex justify-center">
                <div className="relative group">
                  <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-yellow-300/20 via-emerald-400/20 to-yellow-300/20 flex items-center justify-center border border-yellow-300/30 shadow-2xl shadow-yellow-300/20 group-hover:shadow-yellow-300/40 transition-all duration-700 overflow-hidden backdrop-blur-sm">
                    <video 
                      className="w-72 h-72 rounded-2xl object-cover group-hover:scale-110 transition-transform duration-700"
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source src="https://cdn.pixabay.com/video/2016/05/12/3121-166335819_large.mp4" type="video/mp4" />
                    </video>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300/20 to-emerald-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={600} animation="slide-left">
              <div className="text-center lg:text-right">
                <h3 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6 font-cinzel">
                  Global Excellence
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg mb-8">
                  With over 15 years of expertise in diamond cultivation and jewelry craftsmanship, we've established ourselves as pioneers in ethical luxury.
                </p>
                <div className="flex items-center justify-center lg:justify-end space-x-4 bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-emerald-400/20">
                  <Globe className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">50+ Countries Served</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} delay={index * 150} animation="fade-up">
                <div className="text-center group cursor-pointer bg-gray-800/30 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-2">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-4xl lg:text-5xl font-bold text-yellow-300 mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-medium tracking-wide group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section id="services" className="py-32 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 font-cinzel">
                Our Services
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                From bespoke designs to meticulous craftsmanship, we offer comprehensive services
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 200} animation="fade-up">
                <div className="group relative h-full">
                  <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-700 group hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-4 h-full flex flex-col">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-300/20 to-emerald-400/20 flex items-center justify-center group-hover:scale-110 transition-all duration-500 border border-yellow-300/30">
                      <service.icon className="w-8 h-8 text-yellow-300" />
                    </div>
                    <h3 className="text-xl font-bold text-yellow-300 mb-4 text-center font-cinzel">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-center leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                          <CheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Process Section */}
      <section id="process" className="py-32 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 font-cinzel">
                Our Process
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Discover the meticulous journey from diamond seed to finished masterpiece
              </p>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-300 via-emerald-400 to-yellow-300 rounded-full"></div>

            {processSteps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 200} animation="fade-up">
                <div className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  <div className={`w-1/2 ${
                    index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'
                  }`}>
                    <div className="group">
                      <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-700 hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-2">
                        <div className="text-4xl mb-4">{step.icon}</div>
                        <h3 className="text-2xl font-bold text-yellow-300 mb-4 font-cinzel">
                          {step.title}
                        </h3>
                        <p className="text-gray-300 leading-relaxed text-lg">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-yellow-300 to-emerald-400 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-2xl shadow-yellow-300/30 hover:scale-125 transition-transform duration-500 cursor-pointer group z-10">
                    <span className="text-gray-900 font-bold text-xl">{index + 1}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Why Choose Us */}
      <section id="why-choose" className="py-32 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 font-cinzel">
                Why Choose Us
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8 rounded-full"></div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChoosePoints.map((point, index) => (
              <AnimatedSection key={index} delay={index * 200} animation="fade-up">
                <div className="group text-center bg-gray-800/30 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-700 hover:shadow-2xl hover:shadow-yellow-300/20 hover:-translate-y-4 h-full">
                  <div className="text-5xl mb-6">{point.icon}</div>
                  <h3 className="text-xl font-bold text-yellow-300 mb-4 font-cinzel">
                    {point.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section with World Map */}
      <section id="contact" className="py-32 bg-gray-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6 font-cinzel">
                Contact Us
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-emerald-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Ready to begin your journey with AG DIAMONDS? Get in touch with our experts today.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* World Map Side */}
            <AnimatedSection delay={300} animation="slide-right">
              <div className="relative group">
                <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-700 hover:shadow-2xl hover:shadow-yellow-300/20">
                  {/* World Map SVG */}
                  <div className="relative mb-8">
                    <svg viewBox="0 0 1000 500" className="w-full h-64 text-yellow-300/30 group-hover:text-yellow-300/50 transition-colors duration-700">
                      {/* Simplified world map paths */}
                      <path d="M150,200 Q200,150 300,180 Q400,160 500,200 Q600,180 700,200 Q800,160 850,200" 
                            stroke="currentColor" strokeWidth="2" fill="none" className="animate-pulse"/>
                      <path d="M100,250 Q200,220 350,240 Q500,220 650,250 Q750,230 900,250" 
                            stroke="currentColor" strokeWidth="2" fill="none" className="animate-pulse" style={{animationDelay: '1s'}}/>
                      <path d="M200,300 Q300,280 450,300 Q600,280 750,300" 
                            stroke="currentColor" strokeWidth="2" fill="none" className="animate-pulse" style={{animationDelay: '2s'}}/>
                      
                      {/* Location markers */}
                      <circle cx="200" cy="200" r="4" fill="#EEE9A7" className="animate-ping"/>
                      <circle cx="400" cy="180" r="4" fill="#EEE9A7" className="animate-ping" style={{animationDelay: '0.5s'}}/>
                      <circle cx="600" cy="220" r="4" fill="#EEE9A7" className="animate-ping" style={{animationDelay: '1s'}}/>
                      <circle cx="750" cy="200" r="4" fill="#EEE9A7" className="animate-ping" style={{animationDelay: '1.5s'}}/>
                    </svg>
                    
                    {/* Floating connection lines */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-yellow-300 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                      <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
                    </div>
                  </div>

                  <div className="text-center">
                    <Globe className="w-16 h-16 text-yellow-300 mx-auto mb-6 group-hover:rotate-180 transition-transform duration-1000" />
                    <h3 className="text-2xl font-bold text-yellow-300 mb-4 font-cinzel">
                      Global Presence
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed mb-8">
                      Serving clients across USA, Europe, India, UAE, and 50+ countries worldwide with unmatched excellence
                    </p>
                    
                    {/* Contact Info */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-4 group/item">
                        <Mail className="w-5 h-5 text-yellow-300 group-hover/item:animate-bounce" />
                        <span className="text-gray-300 group-hover/item:text-yellow-300 transition-colors duration-300">info@agdiamond.com</span>
                      </div>
                      <div className="flex items-center justify-center space-x-4 group/item">
                        <Phone className="w-5 h-5 text-yellow-300 group-hover/item:animate-bounce" />
                        <span className="text-gray-300 group-hover/item:text-yellow-300 transition-colors duration-300">+1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center justify-center space-x-4 group/item">
                        <MapPin className="w-5 h-5 text-yellow-300 group-hover/item:animate-bounce" />
                        <span className="text-gray-300 group-hover/item:text-yellow-300 transition-colors duration-300">Worldwide Locations</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form Side */}
            <AnimatedSection delay={600} animation="slide-left">
              <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-yellow-300/50 transition-all duration-700">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="group">
                    <label className="block text-yellow-300 font-medium mb-2 text-sm tracking-wide">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border-2 border-gray-700/50 rounded-2xl text-white placeholder-gray-500 focus:border-yellow-300 focus:outline-none transition-all duration-500 focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-gray-600/50"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-yellow-300 font-medium mb-2 text-sm tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border-2 border-gray-700/50 rounded-2xl text-white placeholder-gray-500 focus:border-yellow-300 focus:outline-none transition-all duration-500 focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-gray-600/50"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-yellow-300 font-medium mb-2 text-sm tracking-wide">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border-2 border-gray-700/50 rounded-2xl text-white placeholder-gray-500 focus:border-yellow-300 focus:outline-none transition-all duration-500 resize-none focus:shadow-lg focus:shadow-yellow-300/20 group-hover:border-gray-600/50"
                      placeholder="Tell us about your diamond dreams..."
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-yellow-300/30 transition-all duration-500 transform hover:scale-105 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                      SEND MESSAGE
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 border-t border-yellow-300/20 py-20 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <AnimatedSection animation="fade-up">
              <div>
                <div className="flex items-center space-x-3 mb-8 group">
                  <Diamond className="w-10 h-10 text-yellow-300 group-hover:rotate-45 transition-transform duration-500" />
                  <span className="text-2xl font-bold text-yellow-300 font-cinzel">AG DIAMONDS</span>
                </div>
                <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                  Crafting eternal brilliance through ethically perfect lab-grown diamonds and masterful craftsmanship.
                </p>
                <div className="flex space-x-4">
                  {[Instagram, Facebook, Linkedin, Youtube].map((Icon, index) => (
                    <div
                      key={index}
                      className="w-12 h-12 rounded-full bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-yellow-300 hover:bg-yellow-300/10 cursor-pointer transition-all duration-500 hover:scale-110 border border-gray-700/50 hover:border-yellow-300/30"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200} animation="fade-up">
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 font-cinzel">Quick Links</h3>
                <ul className="space-y-3">
                  {['About Us', 'Our Process', 'Services', 'Certification'].map((link, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-yellow-300 transition-all duration-300 hover:translate-x-2 inline-block">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400} animation="fade-up">
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 font-cinzel">Our Services</h3>
                <ul className="space-y-3">
                  {['Diamond Design', 'Custom Jewelry', 'Certification', 'Repair & Maintenance'].map((service, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-yellow-300 transition-all duration-300 hover:translate-x-2 inline-block">{service}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={600} animation="fade-up">
              <div>
                <h3 className="text-xl font-bold text-yellow-300 mb-6 font-cinzel">Newsletter</h3>
                <p className="text-gray-400 mb-4">Stay updated with our latest collections</p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-l-xl text-white placeholder-gray-500 focus:border-yellow-300 focus:outline-none transition-all duration-300"
                  />
                  <button className="bg-gradient-to-r from-yellow-300 to-emerald-400 text-gray-900 px-6 py-3 rounded-r-xl font-semibold hover:shadow-lg hover:shadow-yellow-300/30 transition-all duration-300">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={800} animation="fade-up">
            <div className="border-t border-yellow-300/20 pt-12 text-center">
              <p className="text-gray-400 text-lg">
                © 2024 AG DIAMONDS. All rights reserved. | <span className="text-yellow-300">Crafting Eternal Brilliance</span>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4">
        <button className="w-14 h-14 bg-gradient-to-r from-yellow-300 to-emerald-400 rounded-full flex items-center justify-center text-gray-900 shadow-2xl shadow-yellow-300/30 hover:shadow-yellow-300/50 transition-all duration-500 hover:scale-110 group">
          <Phone className="w-6 h-6 group-hover:animate-pulse" />
        </button>
        
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-yellow-300/30 rounded-full flex items-center justify-center text-yellow-300 hover:bg-yellow-300/10 hover:border-yellow-300 transition-all duration-500 hover:scale-110 ${
            scrollY > 300 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <ChevronDown className="w-5 h-5 rotate-180" />
        </button>
      </div>
    </div>
  );
}

export default App;