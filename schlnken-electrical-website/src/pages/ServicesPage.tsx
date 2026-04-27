import {
  Zap, Sun, Wrench, Cpu, ArrowRight, Check, Lightbulb,
  Building2, Home, Gauge, BatteryCharging, Wifi
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import type { Page } from '../App';

interface ServicesPageProps {
  navigateTo: (page: Page) => void;
}

/* ─── Service Detail Card ─── */
function ServiceDetail({
  icon: Icon,
  title,
  description,
  features,
  image,
  alt,
  reversed,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  reversed?: boolean;
  index: number;
}) {
  const { ref, isInView } = useInView();

  return (
    <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? 'lg:direction-rtl' : ''}`}>
      {/* Image */}
      <div className={`${reversed ? 'lg:order-2' : ''} ${isInView ? (reversed ? 'animate-slide-in-right' : 'animate-slide-in-left') : 'opacity-0'}`}>
        <div className="relative rounded-2xl overflow-hidden shadow-xl group">
          <img
            src={image}
            alt={alt}
            className="w-full h-72 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
          <div className="absolute top-5 left-5 w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg">
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`${reversed ? 'lg:order-1' : ''} ${isInView ? (reversed ? 'animate-slide-in-left' : 'animate-slide-in-right') : 'opacity-0'}`} style={{ direction: 'ltr' }}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl font-black text-blue-100">0{index}</span>
          <div className="w-12 h-0.5 bg-amber-500" />
        </div>
        <h3 className="text-2xl lg:text-3xl font-bold text-blue-900 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                <Check className="w-3 h-3 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─── Additional Services Grid ─── */
function AdditionalServices() {
  const { ref, isInView } = useInView();

  const extras = [
    { icon: Lightbulb, title: 'LED Lighting Design', desc: 'Energy-efficient lighting solutions for modern spaces.' },
    { icon: Building2, title: 'Commercial Wiring', desc: 'Complete electrical infrastructure for business premises.' },
    { icon: Home, title: 'Home Rewiring', desc: 'Safe, code-compliant rewiring for older properties.' },
    { icon: Gauge, title: 'Energy Audits', desc: 'Assess and optimize your energy consumption.' },
    { icon: BatteryCharging, title: 'EV Charging Stations', desc: 'Home and commercial electric vehicle charging solutions.' },
    { icon: Wifi, title: 'Network Cabling', desc: 'Structured data cabling for home and office.' },
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto mb-14 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl font-bold text-blue-900 mb-4">Additional Services</h2>
          <p className="text-gray-600">Beyond our core offerings, we provide a range of specialized electrical services.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {extras.map((item, i) => (
            <div
              key={item.title}
              className={`bg-white rounded-xl p-6 border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300 group ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.08 + 0.1}s` }}
            >
              <div className="w-11 h-11 bg-blue-50 group-hover:bg-amber-50 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <item.icon className="w-5 h-5 text-blue-600 group-hover:text-amber-600 transition-colors" />
              </div>
              <h4 className="font-bold text-blue-900 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default function ServicesPage({ navigateTo }: ServicesPageProps) {
  const services = [
    {
      icon: Zap,
      title: 'Electrical Installations',
      description:
        'From complete new-build wiring to renovation projects, our certified electricians deliver safe, reliable, and code-compliant electrical installations. We work with both residential and commercial properties across Burgenland.',
      features: [
        'New construction wiring & fit-out',
        'Distribution board installation & upgrades',
        'Socket, switch & lighting installations',
        'Three-phase power connections',
        'Safety inspections & certifications',
      ],
      image: 'images/electrical-panel.jpg',
      alt: 'Professional electrical panel installation with organized wiring',
    },
    {
      icon: Sun,
      title: 'Photovoltaic Systems',
      description:
        'Harness the power of the sun with our expert photovoltaic installations. We design, install, and maintain solar energy systems tailored to your property and energy needs, helping you reduce costs and your carbon footprint.',
      features: [
        'Customized solar system design',
        'Rooftop & ground-mounted installations',
        'Inverter setup & grid connection',
        'Battery storage solutions',
        'Monitoring & maintenance packages',
      ],
      image: 'images/solar.jpg',
      alt: 'Solar photovoltaic panel installation on Austrian residential rooftop',
    },
    {
      icon: Wrench,
      title: 'Maintenance & Repairs',
      description:
        "Electrical issues don't wait - and neither do we. Our experienced team provides rapid-response repairs and scheduled maintenance to keep your electrical systems safe, efficient, and running smoothly.",
      features: [
        'Emergency electrical repairs',
        'Periodic safety inspections',
        'Circuit breaker & fuse replacement',
        'Fault finding & diagnostics',
        'Preventive maintenance contracts',
      ],
      image: 'images/hero.jpg',
      alt: 'Electrician performing electrical maintenance and repair',
    },
    {
      icon: Cpu,
      title: 'Smart Home Solutions',
      description:
        'Transform your home with intelligent automation. We install and configure state-of-the-art smart home systems that let you control lighting, heating, security, and more — all from your smartphone or voice assistant.',
      features: [
        'Smart lighting control systems',
        'Automated climate management',
        'Security & surveillance integration',
        'Voice assistant compatibility',
        'Energy monitoring dashboards',
      ],
      image: 'images/smart-home.jpg',
      alt: 'Modern smart home automation control panel',
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-950 to-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider animate-fade-in">Our Services</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4 animate-fade-in-up animation-delay-100">
            Comprehensive Electrical Solutions
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Expert electrical services tailored to your needs — from installations and solar energy to smart home technology and emergency repairs.
          </p>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, i) => (
            <ServiceDetail
              key={service.title}
              {...service}
              reversed={i % 2 === 1}
              index={i + 1}
            />
          ))}
        </div>
      </section>

      {/* Additional */}
      <AdditionalServices />

      {/* CTA */}
      <section className="py-16 bg-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need an Electrical Service?</h2>
          <p className="text-blue-200 mb-8 max-w-xl mx-auto">
            Get a free, no-obligation quote for any electrical project. Our team is ready to help.
          </p>
          <button
            onClick={() => navigateTo('contact')}
            className="group inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25"
          >
            Request a Quote
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </>
  );
}
