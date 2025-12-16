import React, { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check, Camera, Upload } from 'lucide-react'

function Register({ onRegister, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    avatar: null
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [avatarPreview, setAvatarPreview] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    
    // Calculate password strength
    if (name === 'password') {
      calculatePasswordStrength(value)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, avatar: 'Please upload an image file' }))
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, avatar: 'Image size should be less than 5MB' }))
        return
      }
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result)
        setFormData(prev => ({ ...prev, avatar: file }))
        // Clear any previous avatar error
        if (errors.avatar) {
          setErrors(prev => ({ ...prev, avatar: '' }))
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const calculatePasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (password.length >= 12) strength++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[^a-zA-Z\d]/.test(password)) strength++
    setPasswordStrength(strength)
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    setIsLoading(true)
    
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const userExists = existingUsers.some(user => user.email === formData.email)
    
    if (userExists) {
      setErrors({ email: 'This email is already registered. Please sign in instead.' })
      setIsLoading(false)
      return
    }
    
    // Save new user to database
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password, // In real app, this should be hashed
      role: 'user',
      avatar: avatarPreview || null, // Save base64 image
      createdAt: new Date().toISOString()
    }
    
    existingUsers.push(newUser)
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers))
    
    // Simulate API call
    setTimeout(() => {
      // Here you would normally make an API call
      // For demo purposes, we'll just simulate successful registration
      const userData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.avatar
      }
      onRegister(userData)
      setIsLoading(false)
    }, 1500)
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 2) return 'bg-red-500'
    if (passwordStrength <= 3) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 2) return 'Weak'
    if (passwordStrength <= 3) return 'Medium'
    return 'Strong'
  }

  const handleGoogleSignUp = async () => {
    setIsLoading(true)
    
    try {
      // For demo purposes, simulate Google OAuth flow
      // In production, replace with real Google OAuth URL
      setTimeout(() => {
        // Mock Google user data
        const googleUser = {
          id: Date.now(),
          name: 'Google User',
          email: 'google.user@gmail.com',
          avatar: 'https://picsum.photos/seed/google-user/200/200.jpg',
          role: 'user',
          provider: 'google'
        }
        
        // Check if user exists in database
        const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
        const userExists = existingUsers.some(u => u.email === googleUser.email)
        
        if (userExists) {
          setErrors({ email: 'This Google account is already registered. Please sign in instead.' })
          setIsLoading(false)
          return
        }
        
        // Auto-register Google user
        const newUser = {
          id: Date.now(),
          name: googleUser.name,
          email: googleUser.email,
          avatar: googleUser.avatar,
          role: 'user',
          provider: 'google',
          createdAt: new Date().toISOString()
        }
        
        existingUsers.push(newUser)
        localStorage.setItem('registeredUsers', JSON.stringify(existingUsers))
        
        // Login user
        const loginData = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          avatar: newUser.avatar
        }
        
        onRegister(loginData)
        setIsLoading(false)
      }, 1500)
    } catch (error) {
      console.error('Google signup error:', error)
      setErrors({ google: 'Failed to sign up with Google. Please try again.' })
      setIsLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8'>
      <div className='w-full max-w-md mx-auto'>
        {/* Logo/Brand Section */}
        <div className='text-center mb-6 sm:mb-8'>
          <div className='inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-3 sm:mb-4'>
            <User className='w-7 h-7 sm:w-8 sm:h-8 text-white' />
          </div>
          <h1 className='text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2'>Create Account</h1>
          <p className='text-xs sm:text-sm text-slate-600 dark:text-slate-400 px-2'>Sign up to get started with your journey</p>
        </div>

        {/* Register Form */}
        <div className='bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800 rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8'>
          <form onSubmit={handleSubmit} className='space-y-4 sm:space-y-5'>
            {/* Avatar Upload */}
            <div className='flex justify-center mb-4 sm:mb-6'>
              <div className='relative'>
                <div className='w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center overflow-hidden'>
                  {avatarPreview ? (
                    <img src={avatarPreview} alt='Avatar' className='w-full h-full object-cover' />
                  ) : (
                    <Camera className='w-8 h-8 sm:w-10 sm:h-10 text-white' />
                  )}
                </div>
                <label
                  htmlFor='avatar-upload'
                  className='absolute bottom-0 right-0 w-6 h-6 sm:w-7 sm:h-7 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors border-2 border-white dark:border-slate-800'
                >
                  <Upload className='w-3 h-3 sm:w-4 sm:h-4 text-white' />
                </label>
                <input
                  id='avatar-upload'
                  type='file'
                  accept='image/*'
                  onChange={handleFileUpload}
                  className='hidden'
                />
              </div>
            </div>
            {errors.avatar && (
              <p className='text-xs text-red-500 text-center -mt-2 sm:-mt-4 mb-2'>{errors.avatar}</p>
            )}

            {/* Name Field */}
            <div className='space-y-2'>
              <label className='text-sm font-medium text-slate-700 dark:text-slate-200'>
                Full Name
              </label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <User className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400' />
                </div>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 bg-slate-50 dark:bg-slate-800 border ${errors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base`}
                  placeholder='John Doe'
                  disabled={isLoading}
                />
              </div>
              {errors.name && (
                <p className='text-xs text-red-500 mt-1'>{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div className='space-y-2'>
              <label className='text-sm font-medium text-slate-700 dark:text-slate-200'>
                Email Address
              </label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Mail className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400' />
                </div>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 bg-slate-50 dark:bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base`}
                  placeholder='you@example.com'
                  disabled={isLoading}
                />
              </div>
              {errors.email && (
                <p className='text-xs text-red-500 mt-1'>{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div className='space-y-2'>
              <label className='text-sm font-medium text-slate-700 dark:text-slate-200'>
                Password
              </label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Lock className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400' />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-slate-50 dark:bg-slate-800 border ${errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base`}
                  placeholder='••••••••'
                  disabled={isLoading}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute inset-y-0 right-0 pr-3 flex items-center'
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300' />
                  ) : (
                    <Eye className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300' />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className='text-xs text-red-500 mt-1'>{errors.password}</p>
              )}
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className='space-y-1 mt-2'>
                  <div className='flex items-center justify-between'>
                    <span className='text-xs text-slate-500 dark:text-slate-400'>Password strength</span>
                    <span className={`text-xs font-medium ${
                      passwordStrength <= 2 ? 'text-red-500' : 
                      passwordStrength <= 3 ? 'text-yellow-500' : 'text-green-500'
                    }`}>
                      {getPasswordStrengthText()}
                    </span>
                  </div>
                  <div className='w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5'>
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                      style={{ width: `${(passwordStrength / 5) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className='space-y-2'>
              <label className='text-sm font-medium text-slate-700 dark:text-slate-200'>
                Confirm Password
              </label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Lock className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400' />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name='confirmPassword'
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 bg-slate-50 dark:bg-slate-800 border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base`}
                  placeholder='••••••••'
                  disabled={isLoading}
                />
                <button
                  type='button'
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className='absolute inset-y-0 right-0 pr-3 flex items-center'
                  disabled={isLoading}
                >
                  {showConfirmPassword ? (
                    <EyeOff className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300' />
                  ) : (
                    <Eye className='h-4 w-4 sm:h-5 sm:w-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300' />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className='text-xs text-red-500 mt-1'>{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className='flex items-start gap-2'>
              <input
                type='checkbox'
                name='terms'
                checked={formData.terms}
                onChange={handleChange}
                className='w-3 h-3 sm:w-4 sm:h-4 text-blue-600 bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded focus:ring-blue-500 focus:ring-2 mt-0.5'
                disabled={isLoading}
              />
              <label className='text-xs sm:text-sm text-slate-600 dark:text-slate-400'>
                I agree to the{' '}
                <a href='#' className='text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium'>
                  Terms & Conditions
                </a>{' '}
                and{' '}
                <a href='#' className='text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium'>
                  Privacy Policy
                </a>
              </label>
            </div>
            {errors.terms && (
              <p className='text-xs text-red-500 mt-1'>{errors.terms}</p>
            )}

            {/* Submit Button */}
            <button
              type='submit'
              disabled={isLoading}
              className='w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm sm:text-base'
            >
              {isLoading ? (
                <>
                  <div className='w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className='w-3 h-3 sm:w-4 sm:h-4' />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className='relative my-4 sm:my-6'>
            <div className='absolute inset-0 flex items-center'>
              <div className='w-full border-t border-slate-200 dark:border-slate-700'></div>
            </div>
            <div className='relative flex justify-center text-sm'>
              <span className='px-2 bg-white/80 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400 text-xs sm:text-sm'>Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className='flex justify-center'>
            <button
              type='button'
              onClick={handleGoogleSignUp}
              disabled={isLoading}
              className='flex items-center justify-center gap-2 py-2.5 sm:py-3 px-4 sm:px-6 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full max-w-xs text-xs sm:text-sm'
            >
              <svg className='w-4 h-4 sm:w-5 sm:h-5' viewBox='0 0 24 24'>
                <path fill='#4285F4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'/>
                <path fill='#34A853' d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'/>
                <path fill='#FBBC05' d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'/>
                <path fill='#EA4335' d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'/>
              </svg>
              <span className='text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200'>Google</span>
            </button>
          </div>

          {/* Sign In Link */}
          <div className='text-center mt-4 sm:mt-6'>
            <p className='text-xs sm:text-sm text-slate-600 dark:text-slate-400'>
              Already have an account?{' '}
              <button
                type='button'
                onClick={onSwitchToLogin}
                disabled={isLoading}
                className='font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-xs sm:text-sm'
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
