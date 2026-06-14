import React from 'react';
import {
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  Shield,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/Accordion';

/**
 * Verification Result Component
 * Displays certificate verification results with success/error states
 */
function VerificationResult({ result, error, certificateId, onReset }) {
  const payload = result || null;
  const data = payload?.data || null;
  const isValid = data?.valid === true;

  if (error) {
    // Error State
    return (
      <div className="space-y-6">
        {/* Error Banner */}
        <Card className="border-2 border-red-200 bg-red-50 overflow-hidden">
          <div className="flex items-start gap-4 p-6 md:p-8">
            <div className="shrink-0">
              <AlertCircle className="w-12 h-12 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-red-900 mb-2">
                Certificate Could Not Be Verified
              </h3>
              <p className="text-red-700 mb-4">
                The provided certificate could not be found or validated in our system.
              </p>
              <div className="flex items-center gap-4">
                <Badge className="bg-red-600 hover:bg-red-700 text-white text-base px-4 py-2">
                  INVALID
                </Badge>
                <p className="text-sm font-semibold text-red-800">
                  Status: Certificate Not Found
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Error Details Card */}
        <Card className="border-slate-200">
          <div className="p-6">
            <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Error Details
            </h4>

            <Accordion type="single" collapsible>
              <AccordionItem value="technical-details">
                <AccordionTrigger className="hover:text-blue-600">
                  Technical Information
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-sm font-mono bg-slate-50 p-4 rounded-lg">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Error Code:</span>
                      <span className="text-red-600 font-semibold">
                        CERTIFICATE_NOT_FOUND
                      </span>
                    </div>
                    <Separator className="bg-slate-200" />
                    <div className="flex justify-between">
                      <span className="text-slate-600">Certificate ID:</span>
                      <span className="text-slate-900">{certificateId}</span>
                    </div>
                    <Separator className="bg-slate-200" />
                    <div className="flex justify-between">
                      <span className="text-slate-600">Error Message:</span>
                      <span className="text-red-600">{error}</span>
                    </div>
                    <Separator className="bg-slate-200" />
                    <div className="flex justify-between">
                      <span className="text-slate-600">Timestamp:</span>
                      <span className="text-slate-900">
                        {new Date().toLocaleString('en-IN', {
                          timeZone: 'Asia/Kolkata'
                        })}
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Card>

        {/* Information Card */}
        <Card className="bg-blue-50 border-blue-200">
          <div className="p-6">
            <h4 className="font-semibold text-blue-900 mb-3">💡 Troubleshooting Tips</h4>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Double-check the certificate ID from your certificate document</li>
              <li>• Ensure the ID is entered correctly (Certificate IDs are case-sensitive)</li>
              <li>• The certificate may not have been issued yet</li>
              <li>• Contact DRDO HR if you believe this is an error</li>
            </ul>
          </div>
        </Card>

        {/* Back Button */}
        <div>
          <Button
            onClick={onReset}
            variant="outline"
            className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 py-3"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Try Another Certificate
          </Button>
        </div>
      </div>
    );
  }

  // Success/Invalid State
  if (payload) {
    const {
      certificateId: certId,
      internId,
      internName,
      issuedBy,
      issuedAt,
      message: dataMessage,
    } = data || {};
    const { timestamp, message: apiMessage } = payload || {};
    const verificationMessage = dataMessage || apiMessage || '';

    return (
      <div className="space-y-6">
        {/* Result Banner */}
        <Card
          className={
            isValid
              ? 'border-2 border-green-200 bg-linear-to-r from-green-50 to-emerald-50 overflow-hidden'
              : 'border-2 border-red-200 bg-red-50 overflow-hidden'
          }
        >
          <div className="flex items-start gap-4 p-6 md:p-8">
            <div className="shrink-0">
              {isValid ? (
                <CheckCircle className="w-12 h-12 text-green-600 animate-pulse" />
              ) : (
                <AlertCircle className="w-12 h-12 text-red-600" />
              )}
            </div>
            <div className="flex-1">
              <h3
                className={
                  isValid
                    ? 'text-2xl font-bold text-green-900 mb-2'
                    : 'text-2xl font-bold text-red-900 mb-2'
                }
              >
                {isValid
                  ? 'Certificate Verified Successfully'
                  : 'Certificate Could Not Be Verified'}
              </h3>
              <p className={isValid ? 'text-green-700 mb-4' : 'text-red-700 mb-4'}>
                {isValid
                  ? 'The certificate is authentic and has been successfully validated in the DRDO system.'
                  : verificationMessage ||
                    'The provided certificate could not be validated in the system.'}
              </p>
              <Badge
                className={
                  isValid
                    ? 'bg-green-600 hover:bg-green-700 text-white text-base px-4 py-2'
                    : 'bg-red-600 hover:bg-red-700 text-white text-base px-4 py-2'
                }
              >
                {isValid ? '✓ VALID' : 'INVALID'}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Certificate Information Card */}
        <Card className="border-slate-200 shadow-md">
          <div className="p-6 md:p-8">
            <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Certificate Details
            </h4>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Column 1 */}
              <div className="space-y-5">
                {/* Certificate ID */}
                <div className="pb-4 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Certificate ID</p>
                  <p className="text-lg font-mono text-slate-900 word-break">
                    {certId || certificateId}
                  </p>
                </div>

                {/* Intern ID */}
                <div className="pb-4 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Intern ID</p>
                  <p className="text-lg font-mono text-slate-900">
                    {internId || 'N/A'}
                  </p>
                </div>

                {/* Issue Date */}
                <div className="pb-4">
                  <p className="text-sm font-semibold text-slate-600 mb-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Issue Date
                  </p>
                  <p className="text-lg text-slate-900">
                    {issuedAt ? new Date(issuedAt).toLocaleDateString('en-IN') : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-5">
                {/* Intern Name */}
                <div className="pb-4 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Intern Name</p>
                  <p className="text-lg text-slate-900">
                    {internName || 'N/A'}
                  </p>
                </div>

                {/* Issued By */}
                <div className="pb-4 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-600 mb-1 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Issued By
                  </p>
                  <p className="text-lg text-slate-900">
                    {issuedBy || 'N/A'}
                  </p>
                </div>

                {/* Status */}
                <div className="pb-4">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Verification Status</p>
                  <Badge
                    className={
                      isValid
                        ? 'bg-green-100 text-green-800 font-semibold py-1 px-3'
                        : 'bg-red-100 text-red-800 font-semibold py-1 px-3'
                    }
                  >
                    {isValid ? 'VALID' : 'INVALID'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Card>

      

        {/* Verification Metadata */}
        <Card className="bg-slate-50 border-slate-200">
          <div className="p-6 md:p-8">
            <h4 className="text-sm font-bold text-slate-900 mb-4">VERIFICATION METADATA</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-600 font-medium">Verified On</p>
                <p className="text-slate-900 font-mono">
                  {timestamp
                    ? new Date(timestamp).toLocaleString('en-IN', {
                        timeZone: 'Asia/Kolkata',
                      })
                    : new Date().toLocaleString('en-IN', {
                        timeZone: 'Asia/Kolkata',
                      })}
                </p>
              </div>
              <div>
                <p className="text-slate-600 font-medium">Verification Source</p>
                <p className="text-slate-900 font-mono">
                  {'DRDO Blockchain Verification Network'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Information Card */}
        <Card className="bg-blue-50 border-blue-200">
          <div className="p-6">
            <h4 className="font-semibold text-blue-900 mb-3">ℹ️ About This Portal</h4>
            <p className="text-sm text-blue-800 leading-relaxed">
              This portal allows public verification of internship certificates issued by the Defence Research and 
              Development Organisation (DRDO). Verification results are obtained directly from the official certificate 
              validation system and blockchain network. All verifications are recorded for audit purposes.
            </p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={onReset}
            variant="outline"
            className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50 py-3"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Verify Another Certificate
          </Button>
          <Button
            onClick={() => window.print()}
            className="flex-1 bg-blue-900 hover:bg-blue-800 text-white py-3"
          >
            🖨️ Print Results
          </Button>
        </div>
      </div>
    );
  }

  // No result yet
  return null;
}

export default VerificationResult;
