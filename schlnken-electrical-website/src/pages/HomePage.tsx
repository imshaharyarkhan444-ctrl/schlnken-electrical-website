import {
  Zap, Sun, Wrench, Cpu, ArrowRight, Shield, Award, Clock,
  ThumbsUp, Star, ChevronRight, Users, MapPin, Quote
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import type { Page } from '../App';

interface HomePageProps {
  navigateTo: (page: Page) => void;
}

/* ─── Hero ─── */
function Hero({ navigateTo }: { navigateTo: (page: Page) => void }) {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="images/hero.jpg"
          alt="Professional electrician performing electrical installation work"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/80 to-blue-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Trusted Electrical Experts in Burgenland</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Schlünken Electrical
            <span className="block text-amber-400">Installations GmbH</span>
          </h1>

          {/* Tagline */}
          <p className="animate-fade-in-up animation-delay-200 text-lg sm:text-xl text-blue-100 max-w-xl mb-10 leading-relaxed">
            Professional electrical solutions you can trust. From residential installations to solar energy systems — serving Pöttsching and all of Burgenland.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigateTo('contact')}
              className="group bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2"
            >
              Request a Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigateTo('services')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            >
              Our Services
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Stats Strip */}
          <div className="animate-fade-in-up animation-delay-500 mt-16 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { value: '25+', label: 'Years Experience' },
              { value: '1000+', label: 'Projects Done' },
              { value: '4.3', label: 'Rating (25 Reviews)' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-xs text-blue-200 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ─── About ─── */
function About({ navigateTo }: { navigateTo: (page: Page) => void }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className={`relative ${isInView ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="images/storefront.jpg"
                alt="Schlünken Electrical Installations storefront in Pöttsching, Austria"
                className="w-full h-80 lg:h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-amber-500 text-white px-6 py-4 rounded-xl shadow-xl">
              <div className="text-2xl font-bold">25+</div>
              <div className="text-xs font-medium text-amber-100">Years of Experience</div>
            </div>
          </div>

          {/* Text Content */}
          <div className={`${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 text-amber-600 bg-amber-50 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <MapPin className="w-4 h-4" />
              Pöttsching, Burgenland
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-6 leading-tight">
              Your Trusted Local Electrical Partner
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Based in Pöttsching, Burgenland, Schlünken Electrical Installations GmbH has been delivering professional electrical solutions for over two decades. Our team of certified electricians combines deep technical expertise with a commitment to customer satisfaction.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We specialize in residential and commercial electrical systems, photovoltaic installations, and smart home technology. Our honest pricing and reliable service have earned us the trust of the local community.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Shield, label: 'Certified Electricians' },
                { icon: Award, label: 'Quality Guaranteed' },
                { icon: Clock, label: 'Reliable & Punctual' },
                { icon: ThumbsUp, label: 'Fair Pricing' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigateTo('contact')}
              className="group flex items-center gap-2 text-blue-700 font-semibold hover:text-amber-600 transition-colors"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Services Preview ─── */
function ServicesPreview({ navigateTo }: { navigateTo: (page: Page) => void }) {
  const { ref, isInView } = useInView();

  const services = [
    {
      icon: Zap,
      title: 'Electrical Installations',
      desc: 'Complete electrical systems for new builds and renovations, from wiring to distribution boards.',
      image: 'images/electrical-panel.jpg',
      alt: 'Professional electrical panel installation',
    },
    {
      icon: Sun,
      title: 'Photovoltaic Systems',
      desc: 'Expert solar panel installation and integration for residential and commercial properties.',
      image: 'images/solar.jpg',
      alt: 'Photovoltaic solar panel installation on rooftop',
    },
    {
      icon: Wrench,
      title: 'Maintenance & Repairs',
      desc: 'Fast, reliable electrical repair services and scheduled maintenance for all systems.',
      image: 'images/hero.jpg',
      alt: 'Electrical maintenance and repair work',
    },
    {
      icon: Cpu,
      title: 'Smart Home Solutions',
      desc: 'Modern home automation systems for lighting, climate, security, and energy management.',
      image: 'images/smart-home.jpg',
      alt: 'Smart home automation control system',
    },
  ];

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mt-3 mb-4">Our Core Services</h2>
          <p className="text-gray-600 leading-relaxed">
            From traditional installations to cutting-edge renewable energy solutions, we deliver expertise across all areas of electrical work.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-amber-200 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
              onClick={() => navigateTo('services')}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
                <div className="absolute bottom-4 left-4 w-11 h-11 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                  <service.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-blue-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className={`text-center mt-12 ${isInView ? 'animate-fade-in-up animation-delay-600' : 'opacity-0'}`}>
          <button
            onClick={() => navigateTo('services')}
            className="group inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-700/25"
          >
            View All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Strengths ─── */
function Strengths() {
  const { ref, isInView } = useInView();

  const strengths = [
    {
      icon: Shield,
      title: 'Certified Electricians',
      desc: 'Our team holds full Austrian electrical certifications, ensuring every job meets the highest safety and quality standards.',
    },
    {
      icon: Sun,
      title: 'Solar Energy Experts',
      desc: 'Deep knowledge in photovoltaic systems and renewable energy integration, helping you save on electricity costs.',
    },
    {
      icon: Award,
      title: 'Fair & Honest Pricing',
      desc: 'Transparent quotes with no hidden fees. We believe in building long-term relationships through trust and fairness.',
    },
    {
      icon: Users,
      title: 'Local & Trusted',
      desc: 'Proudly serving the Pöttsching and Burgenland community for over 25 years. Your neighbours trust us — you can too.',
    },
  ];

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">Built on Experience & Trust</h2>
          <p className="text-blue-200 leading-relaxed">
            When you choose Schlünken, you're choosing a partner who puts quality, safety, and your satisfaction first.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((s, i) => (
            <div
              key={s.title}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-amber-400/30 transition-all duration-500 group ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
            >
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-amber-500/30 transition-colors">
                <s.icon className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm text-blue-200 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Reviews ─── */
function Reviews() {
  const { ref, isInView } = useInView();

  const reviews = [
    {
      name: 'Maria H.',
      location: 'Pöttsching',
      rating: 5,
      text: 'Extremely competent and friendly team. They installed our entire home electrical system and everything works perfectly. Highly recommended!',
    },
    {
      name: 'Thomas W.',
      location: 'Wiener Neustadt',
      rating: 5,
      text: 'Excellent solar panel installation. The Schlünken team really knows their stuff when it comes to photovoltaic systems. Great value for money.',
    },
    {
      name: 'Stefan K.',
      location: 'Neunkirchen',
      rating: 4,
      text: 'Good quality work and fair pricing. There was a small delay with scheduling, but the final result was top-notch. Would use again.',
    },
    {
      name: 'Anna L.',
      location: 'Pöttsching',
      rating: 5,
      text: 'We had a complex renovation project and Schlünken handled it perfectly. The electricians were professional, clean, and very knowledgeable.',
    },
    {
      name: 'Peter M.',
      location: 'Mattersburg',
      rating: 4,
      text: 'Solid work on our commercial property. Took a bit longer than initially quoted to schedule, but the installation itself was done quickly and professionally.',
    },
    {
      name: 'Elisabeth R.',
      location: 'Bad Sauerbrunn',
      rating: 4,
      text: 'Very friendly service. They helped us plan our smart home setup and the installation went smoothly. Good advice on energy-saving solutions.',
    },
  ];

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mt-3 mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
              <Star className="w-5 h-5 fill-amber-400/40 text-amber-400" />
            </div>
            <span className="text-lg font-bold text-blue-900">4.3</span>
            <span className="text-gray-500 text-sm">from 25 reviews</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all duration-300 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
            >
              <Quote className="w-8 h-8 text-blue-100 mb-3" />
              <p className="text-gray-600 text-sm leading-relaxed mb-5">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-blue-900 text-sm">{review.name}</div>
                  <div className="text-xs text-gray-400">{review.location}</div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CTASection({ navigateTo }: { navigateTo: (page: Page) => void }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-amber-500 to-amber-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-700/30 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
        <p className="text-amber-100 text-lg mb-10 max-w-2xl mx-auto">
          Whether it's a new installation, solar system, or electrical repair — we're here to help. Contact us for a free, no-obligation quote.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigateTo('contact')}
            className="group bg-white text-amber-600 hover:bg-blue-900 hover:text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-2xl"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="tel:+4326318080"
            className="flex items-center gap-2 text-white font-semibold border-2 border-white/30 hover:border-white px-8 py-4 rounded-xl transition-all"
          >
            <Zap className="w-5 h-5" />
            Call +43 2631 8080
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default function HomePage({ navigateTo }: HomePageProps) {
  return (
    <>
      <Hero navigateTo={navigateTo} />
      <About navigateTo={navigateTo} />
      <ServicesPreview navigateTo={navigateTo} />
      <Strengths />
      <Reviews />
      <CTASection navigateTo={navigateTo} />
    </>
  );
}
