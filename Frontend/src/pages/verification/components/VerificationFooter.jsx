import React from 'react';
import { ExternalLink } from 'lucide-react';

/**
 * Verification Footer Component
 * Professional DRDO-style footer matching official government portals
 */
function VerificationFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white mt-16 py-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content - Three Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left Column - DRDO Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                <img 
                  src="/img.png" 
                  alt="DRDO Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white">DRDO</h4>
                <p className="text-xs text-blue-200">Defence Research and Development</p>
              </div>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed mb-3">
              Defence Research and Development Organisation (DRDO)
            </p>
            <p className="text-sm text-blue-100 leading-relaxed mb-2">
              Ministry of Defence, Government of India
            </p>
            <p className="text-sm font-semibold text-yellow-300 italic">
              भारतीय रक्षा अनुसंधान एवं विकास संस्था
            </p>
          </div>

          {/* Center Column - Important Links */}
          <div>
            <h5 className="font-semibold text-white mb-4 text-lg">
              Important Links
            </h5>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="text-blue-100 hover:text-yellow-300 transition-colors flex items-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  DRDO Official Website
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-blue-100 hover:text-yellow-300 transition-colors flex items-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Careers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-blue-100 hover:text-yellow-300 transition-colors flex items-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column - Note */}
          <div className="bg-blue-800 bg-opacity-50 rounded-lg p-4 border border-blue-700">
            <h5 className="font-semibold text-white mb-3">Note</h5>
            <p className="text-xs text-blue-100 leading-relaxed">
              This is a public verification portal. For formal queries, please contact the respective DRDO establishment.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-700 my-6"></div>

        {/* Bottom Section - Copyright and Credits */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Copyright */}
          <p className="text-xs text-blue-200 text-center md:text-left">
            © {currentYear} Defence Research and Development Organisation (DRDO). All Rights Reserved.
          </p>

          {/* Center: Year */}
          <p className="text-xs text-blue-200"></p>

          {/* Right: Credits */}
          <div className="flex items-center gap-2 text-xs text-blue-200">
            <span>Maintained by</span>
            <span className="font-semibold text-yellow-300">DRDO</span>
          </div>
        </div>

        
      </div>
    </footer>
  );
}

export default VerificationFooter;
