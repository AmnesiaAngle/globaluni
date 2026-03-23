// src/components/Footer.jsx
import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaGraduationCap,
} from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    { href: "#", icon: <FaTwitter />, label: "Twitter" },
    { href: "#", icon: <FaFacebook />, label: "Facebook" },
    { href: "#", icon: <FaInstagram />, label: "Instagram" },
  ];

  const helpLinks = [
    { label: "Student Support", href: "#" },
    { label: "Admissions Help", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Contact Support", href: "#" },
  ];

  const recentPrograms = [
    "Computer Science",
    "Engineering",
    "Business & Economics",
    "Medicine & Health",
    "Arts & Humanities",
    "Law & Social Sciences",
  ];

  return (
    <footer className="bg-indigo-600 text-gray-300 pt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaGraduationCap /> About GlobalUni
            </h2>
            <p className="text-gray-400 mb-4">
              GlobalUni helps students find universities and programs worldwide.
              Search by country, field of study, and apply easily after logging
              in.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-white text-lg"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Help Desk */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaEnvelope /> Help Desk
            </h2>
            <ul className="space-y-2">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white flex items-center gap-2"
                  >
                    <FaEnvelope /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Programs */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaGraduationCap /> Popular Programs
            </h2>
            <ul className="space-y-2">
              {recentPrograms.map((program) => (
                <li key={program}>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-2"
                  >
                    <FaGraduationCap /> {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaPhone /> Contact Us
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1" />
                <span>1063 AADL Logement, Oran, Algeria</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone />
                <a href="tel:+213791975024" className="hover:text-white">
                  +213 791 975 024
                </a>
                |
                <a href="tel:+213797178744" className="hover:text-white">
                  +213 797 178 744
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope />
                <a href="mailto:coldblf@gmail.com" className="hover:text-white">
                  coldblf@gmail.com
                </a>
                |
                <a
                  href="mailto:benkhemisti198@gmail.com"
                  className="hover:text-white"
                >
                  benkhemisti198@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-300 text-sm">
          &copy; All rights reserved | Made with{" "}
          <span className="text-red-500">♥</span> by Belfar Ayoub & Benyezza
          khemissi
        </div>
      </div>
    </footer>
  );
};

export default Footer;
