'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Menu, X, Phone, Mail, MapPin, CheckCircle, HardHat, Truck, Wrench } from 'lucide-react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="PT PENDAWA LESTARI PERKASA" className="h-12 w-auto mr-3" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-orange-600">PT PENDAWA LESTARI PERKASA</span>
                <span className="text-xs text-gray-600">Road Construction Specialist</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">About</a>
              <a href="#services" className="text-gray-700 hover:text-orange-600 transition-colors">Services</a>
              <a href="#projects" className="text-gray-700 hover:text-orange-600 transition-colors">Projects</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
              <a href="/privacy" className="text-gray-700 hover:text-orange-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-orange-600 transition-colors">Terms</a>
            </div>

            <div className="md:hidden flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Home</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-orange-600">About</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Services</a>
              <a href="#projects" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Projects</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Contact</a>
              <a href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Privacy</a>
              <a href="/terms" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Terms</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PT PENDAWA LESTARI PERKASA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Specialized in Road Construction Excellence
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-orange-50">
              Building the future of Indonesia's infrastructure with professional road construction services, 
              quality materials, and experienced team dedicated to creating durable and safe road networks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                View Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About <span className="text-orange-600">PT PENDAWA LESTARI PERKASA</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                PT PENDAWA LESTARI PERKASA is a leading road construction company dedicated to 
                delivering high-quality infrastructure solutions across Indonesia. With years of 
                experience in the industry, we have built a reputation for excellence, reliability, 
                and innovation in road construction and maintenance.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our commitment to quality and safety has made us a trusted partner for both 
                government and private sector projects. We specialize in various aspects of 
                road construction, from initial planning to final implementation.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-orange-600 mr-2" />
                  <span className="text-gray-700">Professional Team</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-orange-600 mr-2" />
                  <span className="text-gray-700">Quality Materials</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-orange-600 mr-2" />
                  <span className="text-gray-700">On-Time Delivery</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-orange-600 mr-2" />
                  <span className="text-gray-700">Safety First</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <MapPin className="h-8 w-8 text-orange-600 mr-4" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Head Office</h3>
                        <p className="text-gray-600">Talavera Suite Lt. 15, Talavera Office Park<br />
                        Jl. Letjen. TB. Simatupang Kav. 22-26<br />
                        Jakarta Selatan, DKI Jakarta</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Phone className="h-8 w-8 text-orange-600 mr-4" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Contact</h3>
                        <p className="text-gray-600">Phone: 085353876138</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-orange-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive road construction solutions tailored to meet the highest industry standards
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <HardHat className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Road Construction</h3>
                <p className="text-gray-600">
                  Complete road construction services from ground preparation to final surfacing, 
                  ensuring durable and high-quality road infrastructure.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Truck className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Material Supply</h3>
                <p className="text-gray-600">
                  High-quality construction materials supply including asphalt, concrete, 
                  and aggregate for road construction projects.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Wrench className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Maintenance</h3>
                <p className="text-gray-600">
                  Road maintenance and repair services to ensure longevity and safety 
                  of existing road infrastructure.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-orange-600">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Successfully completed road construction projects across Indonesia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <HardHat className="h-16 w-16 text-gray-400" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Highway Project {item}</h3>
                  <p className="text-gray-600 mb-4">
                    Major highway construction project connecting key economic zones with 
                    modern infrastructure and safety features.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-orange-600 font-medium">Completed 2024</span>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contact <span className="text-orange-600">Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get in touch with us for your road construction needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-orange-600 mr-4 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Office Address</h4>
                    <p className="text-gray-600">
                      Talavera Suite Lt. 15, Talavera Office Park<br />
                      Jl. Letjen. TB. Simatupang Kav. 22-26<br />
                      Jakarta Selatan, DKI Jakarta
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">085353876138</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">info@pendawalestariperkasa.co.id</p>
                  </div>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send us a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"></textarea>
                  </div>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="PT PENDAWA LESTARI PERKASA" className="h-10 w-auto mr-3" />
                <span className="text-lg font-bold text-orange-400">PT PENDAWA LESTARI PERKASA</span>
              </div>
              <p className="text-gray-400">
                Professional road construction services building Indonesia's infrastructure future.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-orange-400">Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-orange-400">About</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-orange-400">Services</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-orange-400">Projects</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400">Road Construction</span></li>
                <li><span className="text-gray-400">Material Supply</span></li>
                <li><span className="text-gray-400">Maintenance</span></li>
                <li><span className="text-gray-400">Consultation</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Talavera Suite Lt. 15</li>
                <li>Jakarta Selatan</li>
                <li>Phone: 085353876138</li>
                <li>Email: info@pendawalestariperkasa.co.id</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 PT PENDAWA LESTARI PERKASA. All rights reserved. | 
              <a href="/privacy" className="hover:text-orange-400"> Privacy Policy</a> | 
              <a href="/terms" className="hover:text-orange-400"> Terms & Conditions</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}