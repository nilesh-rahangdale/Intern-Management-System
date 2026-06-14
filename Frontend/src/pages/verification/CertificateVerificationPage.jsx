import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { verifyCertificate, resetVerificationState } from '../../redux/slices/certificateVerificationSlice';
import VerificationHeader from './components/VerificationHeader';
import VerificationSearchCard from './components/VerificationSearchCard';
import VerificationResult from './components/VerificationResult';
import VerificationFooter from './components/VerificationFooter';
import { Skeleton } from '@/components/ui/Skeleton';

/**
 * Certificate Verification Page
 * Public route for verifying DRDO internship certificates
 * Accessible at /public/intern/verify and /public/intern/verify/:certificateId
 */
function CertificateVerificationPage() {
  const { certificateId } = useParams();
  const dispatch = useDispatch();
  
  // Redux state
  const { verificationResult, loading, error } = useSelector(
    (state) => state.certificateVerification
  );
  
  // Local state
  const [searchInput, setSearchInput] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // If certificateId in URL, auto-verify on mount
  useEffect(() => {
    if (certificateId) {
      setSearchInput(certificateId);
      dispatch(verifyCertificate(certificateId));
      setHasSearched(true);
    }
  }, [certificateId, dispatch]);

  // Handle certificate ID search
  const handleVerify = (id) => {
    if (!id.trim()) return;
    
    setSearchInput(id.trim().toUpperCase());
    dispatch(verifyCertificate(id.trim().toUpperCase()));
    setHasSearched(true);
  };

  // Handle QR code scan (will pass certificate ID from QR URL)
  const handleQRScan = (id) => {
    handleVerify(id);
  };

  // Reset verification
  const handleReset = () => {
    setSearchInput('');
    setHasSearched(false);
    dispatch(resetVerificationState());
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex flex-col">
      {/* Header */}
      <VerificationHeader />

      {/* Main Content */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12 lg:py-14">
          <div className="max-w-5xl mx-auto">
            {!hasSearched ? (
              // Search Phase
              <VerificationSearchCard
                onVerify={handleVerify}
                onQRScan={handleQRScan}
                isLoading={loading}
              />
            ) : (
              // Results Phase
              <div className="space-y-6 md:space-y-8">
                {loading ? (
                  // Loading skeletons
                  <div className="space-y-4">
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-48 w-full rounded-lg" />
                    <Skeleton className="h-40 w-full rounded-lg" />
                  </div>
                ) : (
                  // Results
                  <VerificationResult
                    result={verificationResult}
                    error={error}
                    certificateId={searchInput}
                    onReset={handleReset}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <VerificationFooter />
    </div>
  );
}

export default CertificateVerificationPage;
