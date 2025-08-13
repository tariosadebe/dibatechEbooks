import { Link } from 'react-router-dom'
import { BookOpen, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} width={props.width || 20} height={props.height || 20} {...props}>
    <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.12C19.228 3.5 12 3.5 12 3.5s-7.228 0-9.391.566A2.994 2.994 0 0 0 .502 6.186C0 8.36 0 12 0 12s0 3.64.502 5.814a2.994 2.994 0 0 0 2.107 2.12C4.772 20.5 12 20.5 12 20.5s7.228 0 9.391-.566a2.994 2.994 0 0 0 2.107-2.12C24 15.64 24 12 24 12s0-3.64-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} width={props.width || 20} height={props.height || 20} {...props}>
    <path d="M12.75 2h3.25a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 0 .75.75 3.25 3.25 0 0 0 3.25-3.25.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v3.25A9.75 9.75 0 0 1 12 21.75 9.75 9.75 0 0 1 2.25 12V9.75A.75.75 0 0 1 3 9h2.5a.75.75 0 0 1 .75.75v2.5A3.25 3.25 0 0 0 9.5 15.5a3.25 3.25 0 0 0 3.25-3.25V2.75A.75.75 0 0 1 12.75 2z" />
  </svg>
)

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold">DibaTech eBooks</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your premier destination for FREE technology and business eBooks. Discover comprehensive resources 
              on programming, web development, data science, and more from industry experts.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/diba-tech/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61563414740778" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/diba_tech?s=11" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/officialdibatech?igsh=bzRzMnRyMHhvczRh" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://youtube.com/@dibatech?si=s-PuydiddbxypHM9" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <YoutubeIcon className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@officialdibatech?_t=ZN-8xIOi9VLwCU&_r=1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category/programming-languages" className="text-gray-300 hover:text-white transition-colors">
                  Programming
                </Link>
              </li>
              <li>
                <Link to="/category/web-development" className="text-gray-300 hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/category/data-science" className="text-gray-300 hover:text-white transition-colors">
                  Data Science
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">officialdibatech@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">info@dibatech.ng</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">contact@dibatech.ng</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Lagos, Nigeria</span>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-5 w-5 text-green-400" />
                <a href="https://dibatech.ng" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">dibatech.ng</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 DibaTech. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
                <div>
                  <h3 className="text-lg font-semibold mb-4">DibaTech Services</h3>
                  <div className="relative flex flex-col items-end">
                    <button
                      className="w-full bg-gray-800 text-gray-200 px-4 py-2 rounded-lg flex items-center justify-between focus:outline-none"
                      onClick={() => {
                        const el = document.getElementById('dibatech-dropdown');
                        if (el) el.classList.toggle('hidden');
                      }}
                    >
                      Official Links
                      <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7-7-7 7" /></svg>
                    </button>
                    <ul id="dibatech-dropdown" className="absolute left-0 bottom-12 mb-2 w-full bg-gray-900 border border-gray-700 rounded-lg shadow-lg hidden z-10">
                      <li>
                        <a href="https://dibatech.ng/" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-gray-200 hover:bg-gray-800 whitespace-nowrap">DibaTech Website</a>
                      </li>
                      <li>
                        <a href="https://linker.dibatech.ng/landing" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-gray-200 hover:bg-gray-800 whitespace-nowrap">DibaTech Linker</a>
                      </li>
                      <li>
                        <a href="https://students.dibatech.ng/login" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-gray-200 hover:bg-gray-800 whitespace-nowrap">Students Portal</a>
                      </li>
                    </ul>
                  </div>
                </div>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 