import { useState } from 'react';
import {
  MapPin, Phone, Mail, Clock, Send, CheckCircle,
  Zap, ArrowRight
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

function ContactForm() {
  const { ref, isInView } = useInView();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-10 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-blue-900 mb-3">Thank You!</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Your message has been received. We will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-6 lg:p-10 ${
        isInView ? 'animate-slide-in-right' : 'opacity-0'
      }`}
    >
      <h3 className="text-xl font-bold text-blue-900 mb-1">Send Us a Message</h3>
      <p className="text-sm text-gray-500 mb-6">Fill out the form and we will respond within 24 hours.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
            <input
              type="text"
              required
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
            <input
              type="tel"
              placeholder="+43 ..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Required</label>
          <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm text-gray-600">
            <option value="">Select a service...</option>
            <option>Electrical Installation</option>
            <option>Photovoltaic / Solar System</option>
            <option>Maintenance &amp; Repairs</option>
            <option>Smart Home Solutions</option>
            <option>EV Charging Station</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
          <textarea
            required
            rows={4}
            placeholder="Describe your project or inquiry..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full group bg-amber-500 hover:bg-amber-600 text-white px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 flex items-center justify-center gap-2"
        >
          Send Message
          <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
}

function ContactInfo() {
  const { ref, isInView } = useInView();

  const info = [
    {
      icon: MapPin,
      title: 'Visit Us',
      lines: ['Lichtenwörther Gasse 2', '7033 Pöttsching', 'Burgenland, Austria'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+43 2631 8080'],
      link: 'tel:+4326318080',
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['info@schlunken.at'],
      link: 'mailto:info@schlunken.at',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      lines: ['Mon - Fri: 8:00 - 17:00', 'Sat: 9:00 - 12:00', 'Sun: Closed'],
    },
  ];

  return (
    <div className={`space-y-6 ${isInView ? 'animate-slide-in-left' : 'opacity-0'}`} ref={ref}>
      <div>
        <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-3">Get in Touch</h2>
        <p className="text-gray-600 leading-relaxed">
          Have a question or need a quote? Reach out to us through any of the channels below, or fill out the contact form.
        </p>
      </div>

      <div className="space-y-5">
        {info.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-blue-100 hover:shadow-sm transition-all"
          >
            <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
              <item.icon className="w-5 h-5 text-blue-700" />
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-1">{item.title}</h4>
              {item.lines.map((line) =>
                item.link ? (
                  <a
                    key={line}
                    href={item.link}
                    className="block text-sm text-gray-600 hover:text-amber-600 transition-colors"
                  >
                    {line}
                  </a>
                ) : (
                  <p key={line} className="text-sm text-gray-600">{line}</p>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Emergency Callout */}
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-5 h-5 text-amber-600" />
          <h4 className="font-bold text-amber-800">Emergency Electrical Service</h4>
        </div>
        <p className="text-sm text-amber-700 mb-3">
          Experiencing an electrical emergency? Call us immediately for urgent assistance.
        </p>
        <a
          href="tel:+4326318080"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" />
          Call Now: +43 2631 8080
        </a>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-950 to-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider animate-fade-in">
            Contact Us
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4 animate-fade-in-up animation-delay-100">
            Let's Discuss Your Project
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Get a free, no-obligation quote for any electrical project. We are here to help you with expert advice and professional service.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              title="Schlunken Electrical Installations Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2700.5!2d16.3848!3d47.7483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c3b5f7d4c8b47%3A0x4a2b1c3d4e5f6789!2sLichtenw%C3%B6rther%20Gasse%202%2C%207033%20P%C3%B6ttsching%2C%20Austria!5e0!3m2!1sde!2sat!4v1700000000000!5m2!1sde!2sat"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://maps.google.com/?q=Lichtenw%C3%B6rther+Gasse+2,+7033+P%C3%B6ttsching,+Austria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-700 hover:text-amber-600 font-medium text-sm transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Open in Google Maps
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
