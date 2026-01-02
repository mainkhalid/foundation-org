import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, PhoneCall, Facebook, Twitter, Instagram, ArrowRight, Heart } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function CharityFooter() {
  const settings = useQuery(api.settings.get, { type: "general" });

  // Default values while loading
  const siteName = settings?.siteName || 'Imani Foundation';
  const siteDescription = settings?.siteDescription || 'Empowering communities through compassion and action. Together, we create lasting change.';
  const contactEmail = settings?.contactEmail || 'hello@imanifoundation.org';
  const contactPhone = settings?.contactPhone || '+254 712 345 678';

  const socialIcons = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' }
  ];

  const usefulLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Our Programs', href: '/programs' },
    { name: 'Get Involved', href: '/volunteer' },
    { name: 'Donate Now', href: '/donate' },
    { name: 'Contact Us', href: '/contact' }
  ];

  const latestNews = [
    { title: 'Community Water Project Launch', date: 'Dec 15, 2024' },
    { title: 'Education Initiative Success', date: 'Dec 10, 2024' },
    { title: 'Healthcare Drive Impact', date: 'Dec 5, 2024' }
  ];

  return (
    <footer className="relative bg-slate-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <Link to="/user" className="inline-block mb-6">
              <h2 className="text-2xl font-bold text-white">
                {siteName.split(' ')[0]} <span className="text-orange-500">{siteName.split(' ').slice(1).join(' ')}</span>
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {siteDescription}
            </p>
            <div className="flex gap-3">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full transition-all duration-300 flex items-center justify-center text-white"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Updates */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Recent Updates
            </h3>
            <ul className="space-y-4">
              {latestNews.map((news, index) => (
                <li key={index}>
                  <a href="#" className="block group">
                    <h4 className="text-gray-300 group-hover:text-orange-500 transition-colors duration-300 text-sm font-medium mb-1">
                      {news.title}
                    </h4>
                    <p className="text-xs text-gray-500">{news.date}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <a href={`mailto:${contactEmail}`} className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <a href={`tel:${contactPhone}`} className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  {contactPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 {siteName}. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Crafted with</span>
              <Heart size={14} className="text-orange-500 fill-orange-500" />
              <span>by <span className="text-orange-500 font-semibold">Khalid</span></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}