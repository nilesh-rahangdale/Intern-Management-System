import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { QrCode, Search, Loader } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

/**
 * Verification Search Card Component
 * Allows users to input certificate ID or scan QR code
 * Supports URL-based certificate ID extraction
 */
function VerificationSearchCard({ onVerify, onQRScan, isLoading }) {
  const [certificateId, setCertificateId] = useState('');
  const [error, setError] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannerError, setScannerError] = useState('');
  const [isScannerLoading, setIsScannerLoading] = useState(false);
  const scannerRef = useRef(null);

  // Handle certificate ID input change
  const handleInputChange = (e) => {
    const value = e.target.value.toUpperCase();
    setCertificateId(value);
    setError('');
  };

  // Handle verify button click
  const handleVerifyClick = () => {
    if (!certificateId.trim()) {
      setError('Please enter a Certificate ID');
      return;
    }

    if (certificateId.length < 5) {
      setError('Certificate ID must be at least 5 characters');
      return;
    }

    onVerify(certificateId);
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleVerifyClick();
    }
  };

  const extractCertificateId = (value) => {
    if (!value) return '';
    const normalized = String(value).trim();
    const urlMatch = normalized.match(/\/public\/intern\/verify\/([A-Z0-9]+)/i);
    if (urlMatch?.[1]) return urlMatch[1].toUpperCase();
    const genericMatch = normalized.match(/verify\/([A-Z0-9]+)/i);
    if (genericMatch?.[1]) return genericMatch[1].toUpperCase();
    const idMatch = normalized.match(/[A-Z]{4}\d{4}CERT\d{5,}/i);
    if (idMatch?.[0]) return idMatch[0].toUpperCase();
    return '';
  };

  const closeScanner = async () => {
    setIsScannerOpen(false);
    setIsScannerLoading(false);
    setScannerError('');

    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
      } catch (err) {
        // Ignore stop errors when scanner is already stopped
      }
      try {
        await scannerRef.current.clear();
      } catch (err) {
        // Ignore clear errors when scanner was not initialized
      }
      scannerRef.current = null;
    }
  };

  const handleScanResult = (decodedText) => {
    const extractedId = extractCertificateId(decodedText);
    if (!extractedId) {
      setScannerError('Unable to extract certificate ID from this QR code.');
      return;
    }

    setCertificateId(extractedId);
    setError('');
    onQRScan(extractedId);
    closeScanner();
  };

  const handleQRScan = () => {
    setIsScannerOpen(true);
  };

  useEffect(() => {
    if (!isScannerOpen) return undefined;

    let isActive = true;
    const startScanner = async () => {
      try {
        setScannerError('');
        setIsScannerLoading(true);

        const html5QrCode = new Html5Qrcode('qr-reader');
        scannerRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 240, height: 240 } },
          (decodedText) => {
            if (!isActive) return;
            handleScanResult(decodedText);
          },
          () => {}
        );
      } catch (err) {
        if (!isActive) return;
        setScannerError('Unable to access camera. Please allow camera permission.');
      } finally {
        if (isActive) setIsScannerLoading(false);
      }
    };

    startScanner();

    return () => {
      isActive = false;
      closeScanner();
    };
  }, [isScannerOpen]);

 
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-6 md:p-8">
          {/* Title */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-blue-900 mb-1">
              Verify Your Certificate
            </h2>
            <p className="text-sm text-slate-600">
              Enter your certificate ID below to verify its authenticity
            </p>
          </div>

          {/* Search Input Section */}
          <div className="space-y-5">
            {/* Certificate ID Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Certificate ID
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="e.g., DRDO2026CERT00000"
                  value={certificateId}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                  className="pl-11 py-3 text-sm border-slate-300 focus:border-blue-600 focus:ring-blue-600 bg-white"
                />
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {/* Verify Button */}
              <Button
                onClick={handleVerifyClick}
                disabled={isLoading || !certificateId.trim()}
                className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Verify Certificate
                  </>
                )}
              </Button>

              {/* QR Scan Button */}
              <Button
                onClick={handleQRScan}
                disabled={isLoading}
                variant="outline"
                className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold py-3 rounded-lg"
              >
                <QrCode className="w-4 h-4 mr-2" />
                Scan QR Code
              </Button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2">How to Verify</h4>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>• Find your certificate ID on your internship certificate</li>
              <li>• Enter it above or scan the QR code from your certificate</li>
              <li>• Click "Verify Certificate" to check authenticity</li>
              <li>• Get instant verification results with certificate details</li>
            </ul>
          </div>
        </div>
      </Card>

      {isScannerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-xl border border-slate-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Scan QR Code</h3>
                <p className="text-xs text-slate-500">
                  Align the QR code within the frame to verify.
                </p>
              </div>
              <button
                type="button"
                onClick={closeScanner}
                className="text-slate-500 hover:text-slate-700 text-sm font-semibold"
              >
                Close
              </button>
            </div>

            <div className="p-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div id="qr-reader" className="w-full" />
                {isScannerLoading && (
                  <p className="mt-4 text-sm text-slate-600">
                    Starting camera...
                  </p>
                )}
                {scannerError && (
                  <p className="mt-4 text-sm text-red-600 font-medium">{scannerError}</p>
                )}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Tip: If scanning fails, ensure camera permission is enabled and try again.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerificationSearchCard;
