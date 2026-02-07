'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';

type Step = 'signup' | 'verify';

export default function SignupPage() {
  const router = useRouter();
  const { signup, verifyOtp } = useAuth();
  
  const [step, setStep] = useState<Step>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      await signup(email, password, name);
      setStep('verify');
      setSuccess('OTP sent to your email. Please check your inbox.');
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await verifyOtp(email, otp);
      router.push('/auth/login?verified=true');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setIsLoading(true);
    try {
      await api.resendOtp(email);
      setSuccess('OTP resent successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        backgroundColor: 'var(--card)',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow-lg)',
        padding: '2.5rem',
      }}>
        {step === 'signup' ? (
          <>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 800,
                marginBottom: '0.5rem',
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Create Account
              </h1>
              <p style={{ color: 'var(--muted-foreground)' }}>
                Join ShopVibe and start shopping
              </p>
            </div>

            {/* Error/Success Message */}
            {error && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#fee2e2',
                color: '#991b1b',
                borderRadius: 'var(--radius)',
                marginBottom: '1.5rem',
                fontSize: '0.875rem',
                textAlign: 'center',
              }}>
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSignup}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                {isLoading ? (
                  <span className="animate-pulse">Creating account...</span>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Terms */}
            <p style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              color: 'var(--muted-foreground)',
              fontSize: '0.75rem',
            }}>
              By signing up, you agree to our{' '}
              <Link href="/terms" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                Terms of Service
              </Link>
              {' '}and{' '}
              <Link href="/privacy" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                Privacy Policy
              </Link>
            </p>

            {/* Login Link */}
            <p style={{
              textAlign: 'center',
              marginTop: '2rem',
              color: 'var(--muted-foreground)',
              fontSize: '0.875rem',
            }}>
              Already have an account?{' '}
              <Link href="/auth/login" style={{
                color: 'var(--primary)',
                textDecoration: 'none',
                fontWeight: 600,
              }}>
                Sign in
              </Link>
            </p>
          </>
        ) : (
          <>
            {/* OTP Verification */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                fontSize: '4rem',
                marginBottom: '1rem',
              }}>
                ✉️
              </div>
              <h1 style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                marginBottom: '0.5rem',
              }}>
                Verify Your Email
              </h1>
              <p style={{ color: 'var(--muted-foreground)' }}>
                We've sent a verification code to<br />
                <strong>{email}</strong>
              </p>
            </div>

            {/* Messages */}
            {error && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#fee2e2',
                color: '#991b1b',
                borderRadius: 'var(--radius)',
                marginBottom: '1.5rem',
                fontSize: '0.875rem',
                textAlign: 'center',
              }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#d1fae5',
                color: '#065f46',
                borderRadius: 'var(--radius)',
                marginBottom: '1.5rem',
                fontSize: '0.875rem',
                textAlign: 'center',
              }}>
                {success}
              </div>
            )}

            {/* OTP Form */}
            <form onSubmit={handleVerifyOtp}>
              <div className="form-group">
                <label className="form-label">Verification Code</label>
                <input
                  type="text"
                  className="input"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem' }}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
              >
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>

            {/* Resend OTP */}
            <p style={{
              textAlign: 'center',
              marginTop: '2rem',
              color: 'var(--muted-foreground)',
              fontSize: '0.875rem',
            }}>
              Didn't receive the code?{' '}
              <button
                onClick={handleResendOtp}
                disabled={isLoading}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Resend OTP
              </button>
            </p>

            {/* Back Button */}
            <button
              onClick={() => setStep('signup')}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'center',
                marginTop: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--muted-foreground)',
                cursor: 'pointer',
                fontSize: '0.875rem',
              }}
            >
              ← Back to signup
            </button>
          </>
        )}
      </div>
    </div>
  );
}
