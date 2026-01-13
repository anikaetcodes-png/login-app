import './App.css'
import { useState, useEffect } from 'react'
import { auth } from './firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  onAuthStateChanged,
  signOut
} from 'firebase/auth'
import Popup from './Popup'
import StemValleyPage from './StemValleyPage'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)

  // Popup State
  const [popup, setPopup] = useState({ show: false, message: '', type: '' })

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const closePopup = () => {
    setPopup({ ...popup, show: false })
  }

  const handleLogout = async () => {
    try {
      await signOut(auth)
      // No need to setPopup here, UI updates automatically
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) return

    try {
      if (isLogin) {
        // Login Logic
        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        console.log('Login successful:', userCredential.user)
        // Popup will show briefly before redirect (or we can skip it since redirect is obvious)
        setPopup({
          show: true,
          message: 'Login Successful! Redirecting...',
          type: 'success'
        })
      } else {
        // Sign Up Logic
        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        console.log('Account created:', userCredential.user)
        setPopup({
          show: true,
          message: 'Account created successfully! Welcome.',
          type: 'success'
        })
      }
    } catch (error) {
      console.error('Auth error:', error)
      let errorMessage = 'Authentication failed.'

      // Handle Firebase errors
      if (error.code === 'auth/user-not-found') errorMessage = 'No user found with this email.'
      if (error.code === 'auth/wrong-password') errorMessage = 'Incorrect password.'
      if (error.code === 'auth/email-already-in-use') errorMessage = 'This email is already in use.'
      if (error.code === 'auth/weak-password') errorMessage = 'Password should be at least 6 characters.'
      if (error.code === 'auth/too-many-requests') errorMessage = 'Too many attempts. Try again later.'
      if (error.code === 'auth/invalid-credential') errorMessage = 'Invalid email or password.'

      setPopup({
        show: true,
        message: errorMessage,
        type: 'error'
      })
    }
  }

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    if (!email) {
      setPopup({
        show: true,
        message: 'Please enter your email first to reset your password.',
        type: 'error'
      })
      return
    }
    try {
      await sendPasswordResetEmail(auth, email)
      setPopup({
        show: true,
        message: 'Password reset email sent! Check your inbox.',
        type: 'success'
      })
    } catch (error) {
      console.error('Reset password error:', error)
      setPopup({
        show: true,
        message: 'Error sending reset email: ' + error.message,
        type: 'error'
      })
    }
  }

  if (loading) {
    return <div className="loading-screen">Loading...</div>
  }

  // If user is logged in, show the Dashboard
  if (user) {
    return <StemValleyPage user={user} onLogout={handleLogout} />
  }

  // Otherwise, show the Login Page
  return (
    <div className="container">
      {popup.show && (
        <Popup
          message={popup.message}
          type={popup.type}
          onClose={closePopup}
        />
      )}

      <div className="waves-bg">
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
      </div>
      <div className="login-box">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="login-subtext">
          {isLogin ? 'Please enter your details to sign in' : 'Enter your details to get started'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
              placeholder="Enter password"
            />
          </div>

          {isLogin && (
            <div className="forgot-password-link">
              <a href="#" onClick={handleForgotPassword}>Forgot Password?</a>
            </div>
          )}

          <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>

          <div className="toggle-container">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Sign Up' : 'Login'}
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
