import { Zap, MapPin, Phone, Mail, Clock } from 'lucide-react';
import type { Page } from '../App';

interface FooterProps {
  navigateTo: (page: Page) => void;
}

export default function Footer({ navigateTo }: FooterProps) {
  return (
    <footer className="bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg">Schlünken</div>
                <div className="text-xs text-blue-300">Electrical Installations GmbH</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mt-4">
              Your trusted partner for professional electrical solutions in Pöttsching, Burgenland and surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-amber-400 mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', page: 'home' as Page },
                { label: 'Services', page: 'services' as Page },
                { label: 'Projects', page: 'projects' as Page },
                { label: 'Contact', page: 'contact' as Page },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => navigateTo(item.page)}
                    className="text-blue-200 hover:text-amber-400 text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-amber-400 mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {[
                'Electrical Installations',
                'Photovoltaic Systems',
                'Maintenance & Repairs',
                'Smart Home Solutions',
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => navigateTo('services')}
                    className="text-blue-200 hover:text-amber-400 text-sm transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-amber-400 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-blue-200 text-sm">Lichtenwörther Gasse 2,<br />7033 Pöttsching, Austria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+4326318080" className="text-blue-200 hover:text-amber-400 text-sm transition-colors">
                  +43 2631 8080
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info@schlunken.at" className="text-blue-200 hover:text-amber-400 text-sm transition-colors">
                  info@schlunken.at
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div className="text-blue-200 text-sm">
                  <div>Mon – Fri: 8:00 – 17:00</div>
                  <div>Sat: 9:00 – 12:00</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-xs">
            &copy; {new Date().getFullYear()} Schlünken Electrical Installations GmbH. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-blue-300">
            <span>Pöttsching, Burgenland, Austria</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
