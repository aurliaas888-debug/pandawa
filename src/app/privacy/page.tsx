'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, Shield, Eye, Database, UserCheck } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="PT PENDAWA LESTARI PERKASA" className="h-10 w-auto mr-3" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-orange-600">PT PENDAWA LESTARI PERKASA</span>
                <span className="text-xs text-gray-600">Road Construction Specialist</span>
              </div>
            </div>
            
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="bg-orange-100 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <Shield className="h-10 w-10 text-orange-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600">
              Your privacy is important to <span className="text-orange-600 font-semibold">PT PENDAWA LESTARI PERKASA</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: December 2024
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Eye className="mr-3 h-6 w-6 text-orange-600" />
                Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed">
                At PT PENDAWA LESTARI PERKASA, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy outlines how we collect, use, store, and protect your data when you interact with our website, services, 
                and company operations in the road construction industry.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Name and contact details (phone, email, address)</li>
                    <li>Company information and business details</li>
                    <li>Project requirements and specifications</li>
                    <li>Communication records and correspondence</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Technical Information</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>IP address and browsing behavior</li>
                    <li>Device information and browser type</li>
                    <li>Cookies and usage data</li>
                    <li>Access times and pages viewed</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="mr-3 h-6 w-6 text-orange-600" />
                How We Use Your Information
              </h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span>To provide road construction services and project consultations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span>To process project proposals and business inquiries</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span>To communicate with clients regarding project updates</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span>To improve our website and service offerings</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span>To comply with legal and regulatory requirements</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Protection</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PT PENDAWA LESTARI PERKASA implements appropriate security measures to protect your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Secure storage systems with restricted access</li>
                <li>Encryption of sensitive data transmission</li>
                <li>Regular security audits and updates</li>
                <li>Staff training on data protection protocols</li>
                <li>Compliance with Indonesian data protection laws</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <UserCheck className="mr-3 h-6 w-6 text-orange-600" />
                Your Rights
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                As a data subject, you have the following rights:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Right to access your personal information</li>
                <li>Right to correct inaccurate data</li>
                <li>Right to request deletion of your data</li>
                <li>Right to restrict processing of your information</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Sharing</h2>
              <p className="text-gray-700 leading-relaxed">
                We may share your information with trusted third parties only when necessary for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>Project execution with subcontractors and suppliers</li>
                <li>Legal compliance and regulatory requirements</li>
                <li>Business operations with service providers</li>
                <li>Emergency situations requiring disclosure</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website uses cookies to enhance your browsing experience. These cookies help us:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Provide personalized content</li>
                <li>Improve website functionality</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="bg-orange-50 rounded-lg p-6">
                <p className="text-gray-700 mb-4">
                  For questions about this Privacy Policy or to exercise your data rights, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Company:</strong> PT PENDAWA LESTARI PERKASA</p>
                  <p><strong>Address:</strong> Talavera Suite Lt. 15, Talavera Office Park, Jl. Letjen. TB. Simatupang Kav. 22-26, Jakarta Selatan, DKI Jakarta</p>
                  <p><strong>Phone:</strong> 085353876138</p>
                  <p><strong>Email:</strong> privacy@pendawalestariperkasa.co.id</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Updates</h2>
              <p className="text-gray-700 leading-relaxed">
                PT PENDAWA LESTARI PERKASA may update this Privacy Policy periodically to reflect changes in our practices 
                or applicable laws. We will notify you of significant changes by posting the updated policy on our website 
                and updating the "Last updated" date.
              </p>
            </section>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600">
              This Privacy Policy is part of our commitment to transparency and data protection at 
              <span className="text-orange-600 font-semibold"> PT PENDAWA LESTARI PERKASA</span>
            </p>
            <Button 
              className="mt-4 bg-orange-600 hover:bg-orange-700"
              onClick={() => window.location.href = '/'}
            >
              Return to Homepage
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}