import { useState, useEffect } from 'react';
import {
  Phone, Mail, MapPin, Clock, CheckCircle, Star,
  Menu, X, Sprout, Leaf, TreeDeciduous, Snowflake,
  Calendar, Award, Shield, Users, ChevronRight
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const services = [
    {
      icon: Sprout,
      title: 'Weekly Lawn Mowing',
      description: 'Professional mowing services to keep your lawn looking pristine all season long.',
      features: ['Pattern mowing', 'Edge trimming', 'Grass clipping removal', 'Flexible scheduling']
    },
    {
      icon: Leaf,
      title: 'Landscaping & Design',
      description: 'Transform your outdoor space with expert landscaping and garden design services.',
      features: ['Bed preparation', 'Mulching', 'Plant installation', 'Hardscape design']
    },
    {
      icon: TreeDeciduous,
      title: 'Seasonal Maintenance',
      description: 'Year-round care including spring cleanup, fall leaf removal, and more.',
      features: ['Spring cleanup', 'Fall leaf removal', 'Aeration', 'Overseeding']
    },
    {
      icon: Snowflake,
      title: 'Winter Services',
      description: 'Keep your property safe and accessible during Michigan winters.',
      features: ['Snow removal', 'Ice management', 'Salting', 'Walkway clearing']
    }
  ];

  const packages = [
    {
      name: 'Basic Care',
      price: '$45',
      frequency: 'per visit',
      features: [
        'Weekly lawn mowing',
        'String trimming',
        'Blowing walkways & driveways',
        'Professional equipment',
        'Reliable scheduling'
      ],
      popular: false
    },
    {
      name: 'Standard Care',
      price: '$65',
      frequency: 'per visit',
      features: [
        'Everything in Basic',
        'Precision edging',
        'Bi-weekly trimming & pruning',
        'Detailed lawn inspection',
        'Priority scheduling',
        'Free service adjustments'
      ],
      popular: true
    },
    {
      name: 'Premium Care',
      price: '$95',
      frequency: 'per visit',
      features: [
        'Everything in Standard',
        'Seasonal fertilization (4x/year)',
        'Spring & fall cleanup',
        'Aeration & overseeding',
        'Weed control treatment',
        'Year-round care plan'
      ],
      popular: false
    }
  ];

  const portfolioImages = [
    { title: 'Residential Lawn Transformation', category: 'Lawn Care' },
    { title: 'Landscape Design Installation', category: 'Landscaping' },
    { title: 'Commercial Property Maintenance', category: 'Commercial' },
    { title: 'Spring Garden Cleanup', category: 'Seasonal' },
    { title: 'Mulch Bed Installation', category: 'Landscaping' },
    { title: 'Fall Leaf Removal', category: 'Seasonal' }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Waterford, MI',
      rating: 5,
      text: 'Kevin and his team have been taking care of our lawn for three seasons now. Always on time, professional, and our yard has never looked better!'
    },
    {
      name: 'John Peterson',
      location: 'White Lake, MI',
      rating: 5,
      text: 'Finally found a reliable lawn service! They show up every week like clockwork and do an amazing job. Highly recommend Kevin\'s Landscaping.'
    },
    {
      name: 'Emily Rodriguez',
      location: 'Clarkston, MI',
      rating: 5,
      text: 'The spring cleanup and mulching service transformed our front yard. Professional work at a fair price. Will definitely use them again!'
    }
  ];

  const faqs = [
    {
      question: 'How often do you mow?',
      answer: 'We offer weekly and bi-weekly mowing schedules depending on your needs and the growing season. During peak growth in spring, weekly service keeps your lawn looking its best.'
    },
    {
      question: 'Do you offer one-time services?',
      answer: 'Absolutely! While we specialize in ongoing maintenance, we also provide one-time services like spring cleanups, fall leaf removal, and special project work.'
    },
    {
      question: 'What\'s included in lawn maintenance?',
      answer: 'Our standard maintenance includes mowing, trimming, edging, and blowing off hard surfaces. Premium packages include fertilization, weed control, and seasonal services.'
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Yes, we are fully licensed and carry comprehensive liability insurance for your protection and peace of mind.'
    },
    {
      question: 'What areas do you service?',
      answer: 'We proudly serve Waterford, White Lake, Clarkston, Auburn Hills, and surrounding Oakland County communities.'
    },
    {
      question: 'Can I skip a week or cancel service?',
      answer: 'Yes! We offer flexible scheduling with no long-term contracts. You can skip weeks or adjust your service as needed.'
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('Thank you! We\'ll contact you within 24 hours to schedule your free evaluation.');
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    setTimeout(() => setFormStatus(''), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 py-4'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Kevin's Landscaping</h1>
                <p className="text-xs text-gray-600">& Lawn Service</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-green-600 transition">Services</button>
              <button onClick={() => scrollToSection('packages')} className="text-gray-700 hover:text-green-600 transition">Pricing</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-gray-700 hover:text-green-600 transition">Our Work</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-green-600 transition">About</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-600 transition">Contact</button>
              <a href="tel:2486733330" className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                <Phone className="h-4 w-4" />
                <span className="font-semibold">(248) 673-3330</span>
              </a>
            </nav>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 text-gray-700">Services</button>
              <button onClick={() => scrollToSection('packages')} className="block w-full text-left py-2 text-gray-700">Pricing</button>
              <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left py-2 text-gray-700">Our Work</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-700">About</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-700">Contact</button>
              <a href="tel:2486733330" className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-lg">
                <Phone className="h-4 w-4" />
                <span className="font-semibold">(248) 673-3330</span>
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                <Shield className="h-4 w-4" />
                <span>Licensed & Insured</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Professional Lawn Care <span className="text-green-600">You Can Trust</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Reliable, consistent lawn maintenance for Waterford and surrounding communities.
                Your lawn deserves the best care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center justify-center space-x-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg"
                >
                  <span>Get Free Lawn Evaluation</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="flex items-center justify-center space-x-2 bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition"
                >
                  <span>See Our Work</span>
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-700">Locally Owned</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-700">No Contracts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-700">On-Time Guarantee</span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-200">
                  <img
                    src="https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Professional lawn care service"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Lawn & Landscape Services
            </h2>
            <p className="text-lg text-gray-600">
              From weekly mowing to complete landscape transformations, we provide all the services
              your property needs to look its best year-round.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-green-600 hover:shadow-lg transition group">
                <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 transition">
                  <service.icon className="h-7 w-7 text-green-600 group-hover:text-white transition" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Kevin's Landscaping?
            </h2>
            <p className="text-lg text-gray-600">
              We're not just another lawn service. We're your neighbors, committed to making
              Waterford's lawns the best in Oakland County.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Calendar className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Consistent Service</h3>
              <p className="text-gray-600">Same day, same quality, every single week without fail.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Reliable Schedule</h3>
              <p className="text-gray-600">On-time service guaranteed or your next visit is free.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Local Expertise</h3>
              <p className="text-gray-600">We know Michigan lawns and what they need to thrive.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fair Pricing</h3>
              <p className="text-gray-600">Transparent pricing with no hidden fees or surprises.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Packages
            </h2>
            <p className="text-lg text-gray-600">
              Choose the level of care that's right for your lawn. All packages include our
              on-time service guarantee and flexible scheduling.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl overflow-hidden transition ${
                  pkg.popular
                    ? 'border-4 border-green-600 shadow-2xl transform scale-105'
                    : 'border-2 border-gray-200 shadow-lg'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-green-600 text-white px-6 py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-green-600">{pkg.price}</span>
                    <span className="text-gray-600 ml-2">{pkg.frequency}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      pkg.popular
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Need a custom solution? We're happy to create a service plan tailored to your specific needs.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-green-600 font-semibold hover:text-green-700 inline-flex items-center"
            >
              Contact us for custom pricing
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Work Speaks for Itself
            </h2>
            <p className="text-lg text-gray-600">
              See the difference professional lawn care makes. These are real results from
              properties just like yours in the Waterford area.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl shadow-lg bg-gray-200 aspect-[4/3] cursor-pointer">
                <img
                  src={`https://images.pexels.com/photos/${[
                    '1453499',
                    '169523',
                    '1094767',
                    '589842',
                    '2132227',
                    '1662159'
                  ][index]}/${index === 0 ? 'pexels-photo-1453499' : index === 1 ? 'pexels-photo-169523' : index === 2 ? 'pexels-photo-1094767' : index === 3 ? 'pexels-photo-589842' : index === 4 ? 'pexels-photo-2132227' : 'pexels-photo-1662159'}.jpeg?auto=compress&cs=tinysrgb&w=600`}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block bg-green-600 text-white text-xs px-3 py-1 rounded-full mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-green-600">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
              What Our Customers Say
            </h2>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-700 mb-6 italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div>
                  <p className="font-bold text-gray-900">{testimonials[activeTestimonial].name}</p>
                  <p className="text-gray-600">{testimonials[activeTestimonial].location}</p>
                </div>
              </div>

              <div className="flex justify-center space-x-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition ${
                      index === activeTestimonial ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proudly Serving Oakland County
            </h2>
            <p className="text-lg text-gray-600">
              Based in Waterford, we provide professional lawn care to surrounding communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
            <div>
              <div className="bg-gray-100 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Areas We Service:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {['Waterford', 'White Lake', 'Clarkston', 'Auburn Hills', 'Lake Orion', 'Pontiac', 'West Bloomfield', 'Commerce Township'].map((area, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-gray-600">
                  Don't see your city? <button onClick={() => scrollToSection('contact')} className="text-green-600 font-semibold hover:text-green-700">Contact us</button> to see if we service your area.
                </p>
              </div>
            </div>

            <div>
              <div className="rounded-xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2939.8!2d-83.3848!3d42.6612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824e1e1e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2s3615%20Richmond%2C%20Waterford%2C%20MI%2048328!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kevin's Landscaping Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About Kevin's Landscaping
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  For over 15 years, Kevin's Landscaping & Lawn Service has been the trusted choice
                  for homeowners and businesses throughout Waterford and Oakland County. What started
                  as a single mower and a passion for quality has grown into a full-service landscape
                  company serving hundreds of satisfied customers.
                </p>
                <p>
                  We understand Michigan lawns. From the challenges of our harsh winters to the lush
                  growth of summer, we know exactly what your lawn needs to thrive. Our team uses
                  professional-grade equipment and proven techniques to deliver consistent, reliable
                  results week after week.
                </p>
                <p>
                  As a locally owned and operated business, we take pride in being part of this
                  community. Your neighbors are our neighbors, and we're committed to making Waterford
                  the best-looking community in Oakland County, one lawn at a time.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl font-bold text-green-600 mb-2">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional lawn care equipment"
                className="rounded-xl shadow-lg"
              />
              <div className="bg-green-600 text-white p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3">Our Service Guarantee</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>On-time service or your next visit is free</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>Professional-grade equipment for superior results</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>Fully licensed and insured for your protection</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>No long-term contracts required</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Got questions? We've got answers. Here are the most common questions we receive.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-gray-50 rounded-lg p-6 group">
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900 text-lg">
                  {faq.question}
                  <ChevronRight className="h-5 w-5 text-gray-500 group-open:rotate-90 transition" />
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Your Free Lawn Evaluation
            </h2>
            <p className="text-lg text-gray-600">
              Ready to have the best-looking lawn on your street? Contact us today for a free,
              no-obligation evaluation and quote.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <a href="tel:2486733330" className="flex items-start space-x-4 group">
                    <div className="bg-green-100 p-3 rounded-lg group-hover:bg-green-600 transition">
                      <Phone className="h-6 w-6 text-green-600 group-hover:text-white transition" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Call Us</div>
                      <div className="text-green-600 text-lg font-bold">(248) 673-3330</div>
                      <div className="text-sm text-gray-600">Click to call on mobile</div>
                    </div>
                  </a>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Location</div>
                      <div className="text-gray-700">3615 Richmond</div>
                      <div className="text-gray-700">Waterford, MI 48328</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Business Hours</div>
                      <div className="text-gray-700">Monday - Friday: 7am - 7pm</div>
                      <div className="text-gray-700">Saturday: 8am - 5pm</div>
                      <div className="text-gray-700">Sunday: Closed</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-600 text-white p-6 rounded-xl">
                <h4 className="font-bold text-lg mb-2">Special Offer</h4>
                <p className="mb-4">
                  Sign up for weekly lawn service and get your first month at 20% off!
                  Mention this offer when you call.
                </p>
                <p className="text-sm opacity-90">
                  New customers only. Cannot be combined with other offers.
                </p>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Request a Free Quote</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                      placeholder="(248) 555-1234"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Service Interested In *
                    </label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                    >
                      <option value="">Select a service</option>
                      <option value="weekly-mowing">Weekly Lawn Mowing</option>
                      <option value="landscaping">Landscaping & Design</option>
                      <option value="seasonal">Seasonal Maintenance</option>
                      <option value="spring-cleanup">Spring Cleanup</option>
                      <option value="fall-cleanup">Fall Cleanup</option>
                      <option value="snow-removal">Snow Removal</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none resize-none"
                      placeholder="Tell us about your lawn care needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition shadow-lg"
                  >
                    Get Free Evaluation
                  </button>

                  {formStatus && (
                    <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center">
                      {formStatus}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-green-600" />
                <div>
                  <div className="font-bold text-lg">Kevin's Landscaping</div>
                  <div className="text-sm text-gray-400">& Lawn Service</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Professional lawn care and landscaping services for Waterford and surrounding communities.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-white transition">Services</button>
                <button onClick={() => scrollToSection('packages')} className="block text-gray-400 hover:text-white transition">Pricing</button>
                <button onClick={() => scrollToSection('portfolio')} className="block text-gray-400 hover:text-white transition">Portfolio</button>
                <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-white transition">About Us</button>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Weekly Lawn Mowing</div>
                <div>Landscaping & Design</div>
                <div>Seasonal Cleanup</div>
                <div>Snow Removal</div>
                <div>Fertilization</div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm">
                <a href="tel:2486733330" className="flex items-center space-x-2 text-gray-400 hover:text-white transition">
                  <Phone className="h-4 w-4" />
                  <span>(248) 673-3330</span>
                </a>
                <div className="flex items-start space-x-2 text-gray-400">
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>3615 Richmond<br />Waterford, MI 48328</span>
                </div>
                <div className="flex items-start space-x-2 text-gray-400">
                  <Clock className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>Mon-Fri: 7am-7pm<br />Sat: 8am-5pm</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Kevin's Landscaping & Lawn Service. All rights reserved.</p>
            <p className="mt-2">Licensed & Insured | Serving Oakland County, Michigan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
