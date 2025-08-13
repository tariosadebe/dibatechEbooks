import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { User, Settings, BookOpen, Download, Star, Clock, Bell, Moon, Sun, Globe } from 'lucide-react'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [language, setLanguage] = useState('en')

  // Professional profile info, saved to localStorage
  const defaultProfile = {
    name: '',
    email: '',
    avatar: '',
    joinDate: new Date().toISOString().slice(0, 10)
  }
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile')
    return saved ? JSON.parse(saved) : defaultProfile
  })
  const fileInputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile))
  }, [userProfile])

  const handleProfileUpdate = (field, value) => {
    setUserProfile(prev => ({ ...prev, [field]: value }))
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        setUserProfile(prev => ({ ...prev, avatar: ev.target.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile & Settings</h1>
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="max-w-lg mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg shadow-sm p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Profile</h2>
              {(!userProfile.name || !userProfile.email) ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <img
                    src={userProfile.avatar || 'https://ui-avatars.com/api/?name=User'}
                    alt="Profile"
                    className="w-24 h-24 rounded-full mb-3 object-cover border"
                  />
                  <p className="text-gray-500 mb-4">No profile information found.</p>
                  <button
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                    onClick={() => handleProfileUpdate('name', '')}
                  >
                    Add Profile
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={e => { e.preventDefault(); localStorage.setItem('userProfile', JSON.stringify(userProfile)) }}
                  className="space-y-6"
                >
                  <div className="flex flex-col items-center mb-6">
                    <img
                      src={userProfile.avatar || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userProfile.name || 'User')}
                      alt="Profile"
                      className="w-24 h-24 rounded-full mb-3 object-cover border"
                    />
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      onChange={handleAvatarChange}
                    />
                    <button
                      type="button"
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    >
                      {userProfile.avatar ? 'Change Photo' : 'Add Photo'}
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={userProfile.name}
                      onChange={e => handleProfileUpdate('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={e => handleProfileUpdate('email', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Member Since</label>
                    <input
                      type="text"
                      value={new Date(userProfile.joinDate).toLocaleDateString()}
                      disabled
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>
                  <div className="pt-6">
                    <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors w-full">
                      Edit Profile
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile 