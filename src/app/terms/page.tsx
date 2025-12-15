'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, CheckCircle, AlertTriangle, Users, Hammer } from 'lucide-react'

export default function TermsPage() {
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
              <FileText className="h-10 w-10 text-orange-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Terms and Conditions
            </h1>
            <p className="text-lg text-gray-600">
              Terms of service for <span className="text-orange-600 font-semibold">PT PENDAWA LESTARI PERKASA</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: December 2024
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Hammer className="mr-3 h-6 w-6 text-orange-600" />
                Acceptance of Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing and using the services and website of PT PENDAWA LESTARI PERKASA, you accept and agree 
                to be bound by these Terms and Conditions. These terms govern your use of our road construction 
                services, website, and all related services provided by our company.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Company Information</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                  <div>
                    <p><strong>Company Name:</strong> PT PENDAWA LESTARI PERKASA</p>
                    <p><strong>Business Type:</strong> Road Construction Services</p>
                    <p><strong>Address:</strong> Talavera Suite Lt. 15, Talavera Office Park</p>
                  </div>
                  <div>
                    <p><strong>Street:</strong> Jl. Letjen. TB. Simatupang Kav. 22-26</p>
                    <p><strong>City:</strong> Jakarta Selatan, DKI Jakarta</p>
                    <p><strong>Phone:</strong> 085353876138</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-orange-600" />
                Services and Scope
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PT PENDAWA LESTARI PERKASA provides the following road construction services:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Road construction and infrastructure development</li>
                <li>Asphalt paving and surfacing services</li>
                <li>Earthwork and ground preparation</li>
                <li>Drainage systems construction</li>
                <li>Road maintenance and repair services</li>
                <li>Material supply and logistics</li>
                <li>Project consultation and planning</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Client Responsibilities</h2>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700">Provide accurate project specifications and requirements</span>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700">Secure necessary permits and approvals from authorities</span>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700">Provide site access and necessary utilities</span>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700">Make timely payments as per agreed schedule</span>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700">Cooperate with project timeline and coordination</span>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Terms</h2>
              <div className="bg-orange-50 rounded-lg p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-600 font-semibold mr-2">1.</span>
                    <span>Payment terms shall be specified in individual project agreements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 font-semibold mr-2">2.</span>
                    <span>Typical payment structure includes down payment and progress payments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 font-semibold mr-2">3.</span>
                    <span>Final payment upon project completion and acceptance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 font-semibold mr-2">4.</span>
                    <span>Late payments may incur interest charges as specified in agreement</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="mr-3 h-6 w-6 text-orange-600" />
                Limitation of Liability
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PT PENDAWA LESTARI PERKASA shall not be liable for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Delays caused by force majeure events (natural disasters, strikes, etc.)</li>
                <li>Issues arising from client-provided materials or specifications</li>
                <li>Third-party contractor actions beyond our control</li>
                <li>Consequential or indirect damages</li>
                <li>Project delays due to permit or approval processes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Users className="mr-3 h-6 w-6 text-orange-600" />
                Safety and Compliance
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                All construction activities shall comply with:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Indonesian construction safety standards and regulations</li>
                <li>Environmental protection requirements</li>
                <li>Local government zoning and building codes</li>
                <li>Industry best practices for road construction</li>
                <li>Occupational health and safety procedures</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Timeline and Delays</h2>
              <p className="text-gray-700 leading-relaxed">
                Project timelines are estimates based on normal working conditions. Delays may occur due to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>Weather conditions affecting construction activities</li>
                <li>Supply chain disruptions or material shortages</li>
                <li>Unforeseen site conditions or technical challenges</li>
                <li>Regulatory or permit processing delays</li>
                <li>Client-requested changes or modifications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All project plans, designs, technical specifications, and documentation created by 
                PT PENDAWA LESTARI PERKASA remain our intellectual property unless otherwise agreed 
                in writing. Clients are granted usage rights for completed projects only.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Dispute Resolution</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Any disputes arising from our services shall be resolved through:
              </p>
              <ol className="list-decimal list-inside text-gray-700 space-y-2">
                <li>Negotiation between parties</li>
                <li>Mediation through neutral third party</li>
                <li>Arbitration as per Indonesian law</li>
                <li>Court proceedings in Jakarta jurisdiction</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Either party may terminate the agreement under the following conditions:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Material breach of contract terms</li>
                <li>Failure to make timely payments</li>
                <li>Insolvency or bankruptcy of either party</li>
                <li>Force majeure events preventing project completion</li>
                <li>Mutual agreement between both parties</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
              <p className="text-gray-700 leading-relaxed">
                These Terms and Conditions shall be governed by and construed in accordance with 
                the laws of the Republic of Indonesia. Any legal proceedings shall be conducted 
                in the Indonesian language and within the jurisdiction of Jakarta courts.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="bg-orange-50 rounded-lg p-6">
                <p className="text-gray-700 mb-4">
                  For questions about these Terms and Conditions, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Company:</strong> PT PENDAWA LESTARI PERKASA</p>
                  <p><strong>Address:</strong> Talavera Suite Lt. 15, Talavera Office Park, Jl. Letjen. TB. Simatupang Kav. 22-26, Jakarta Selatan, DKI Jakarta</p>
                  <p><strong>Phone:</strong> 085353876138</p>
                  <p><strong>Email:</strong> legal@pendawalestariperkasa.co.id</p>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600">
              By using our services, you acknowledge that you have read, understood, 
              and agree to be bound by these Terms and Conditions of 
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