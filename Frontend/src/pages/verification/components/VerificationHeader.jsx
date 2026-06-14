import React from 'react';

/**
 * Verification Header Component
 * Government portal style header matching DRDO official branding
 */
function VerificationHeader() {
  return (
    <header className="bg-blue-900 text-white shadow-lg">
      {/* Main Header Container */}
      <div className="container mx-auto px-4">
        {/* Top Section - Logos and Title */}
        <div className="py-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Left: DRDO Logo Section */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* DRDO Logo */}
            <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
              <img
                src="/img.png"
                alt="DRDO Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-blue-100">DRDO</p>
              <p className="text-xs text-blue-200">Defence Research &</p>
              <p className="text-xs text-blue-200">Development Org</p>
            </div>
          </div>

          {/* Center: Portal Title and Subtitle */}
          <div className="flex-1 text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              Internship Certificate Verification Portal
            </h1>
            <p className="text-xs md:text-sm text-blue-100">
              Defence Research and Development Organisation (DRDO)
            </p>
            <p className="text-xs md:text-sm text-blue-100">
              Ministry of Defence, Government of India
            </p>
          </div>

          {/* Right: Government of India Emblem */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
              <img
                src="/satyamevJayate.png"
                alt="Government of India Emblem"
                className="w-full h-full object-contain "
              />
            </div>
            <div className="hidden sm:block ">
              <p className="text-xs font-semibold text-blue-100">Government</p>
              <p className="text-xs text-blue-200">of</p>
              <p className="text-xs text-blue-200">India</p>
            </div>
          </div>
        </div>

        
      </div>
    </header>
  );
}

export default VerificationHeader;
