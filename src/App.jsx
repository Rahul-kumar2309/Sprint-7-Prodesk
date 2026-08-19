import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { wizardSchema } from './validation';

function App() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Setup React-Hook-Form with Zod Schema
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(wizardSchema),
    mode: 'onChange' // Ensures real-time validation as user types
  });

  // Handle Next Button Click (Only move forward if current step is valid)
  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) fieldsToValidate = ['name', 'email'];
    if (step === 2) fieldsToValidate = ['username', 'password'];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = (data) => {
    console.log("🚀 Final Submission Payload:", data);
    setIsSubmitted(true);
  };

  // Calculate Progress Bar Width
  const progressPercentage = (step / 3) * 100;

  // Check if current step has errors (for disabling the Next button dynamically)
  const hasStepErrors = 
    (step === 1 && (errors.name || errors.email)) ||
    (step === 2 && (errors.username || errors.password));

  // Success Screen
  if (isSubmitted) {
    return (
      <div className="wizard-container success-state">
        <h2>🎉 Success!</h2>
        <p style={{ color: '#0f172a', fontWeight: '500' }}>Your account has been created.</p>
        <p style={{ color: '#64748b', marginTop: '10px' }}>Check the browser console to view the finalized data payload.</p>
      </div>
    );
  }

  return (
    <div className="wizard-container">
      {/* Progress Bar Indicator */}
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
      </div>
      <div className="step-indicator">Step {step} of 3</div>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* STEP 1: Personal Info */}
        {step === 1 && (
          <div className="step-content">
            <h2>Personal Info</h2>
            <p style={{ color: '#64748b', marginBottom: '20px' }}>Tell us a bit about yourself.</p>
            
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="Rahul Kumar" 
                {...register('name')} 
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name.message}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="rahul@example.com" 
                {...register('email')} 
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email.message}</span>}
            </div>
          </div>
        )}

        {/* STEP 2: Account Details */}
        {step === 2 && (
          <div className="step-content">
            <h2>Account Details</h2>
            <p style={{ color: '#64748b', marginBottom: '20px' }}>Set up your secure login credentials.</p>
            
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                placeholder="insnaperz_rahul" 
                {...register('username')} 
                className={errors.username ? 'error' : ''}
              />
              {errors.username && <span className="error-text">{errors.username.message}</span>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Min 8 characters" 
                  {...register('password')} 
                  className={errors.password ? 'error' : ''}
                />
                <button 
                  type="button" 
                  className="toggle-btn" 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password.message}</span>}
            </div>
          </div>
        )}

        {/* STEP 3: Review & Submit */}
        {step === 3 && (
          <div className="step-content">
            <h2>Review & Submit</h2>
            <p style={{ color: '#64748b', marginBottom: '20px' }}>Please double-check your information.</p>
            
            <div className="review-card">
              <div className="review-item">
                <strong>Name:</strong>
                <span>{getValues('name')}</span>
              </div>
              <div className="review-item">
                <strong>Email:</strong>
                <span>{getValues('email')}</span>
              </div>
              <div className="review-item">
                <strong>Username:</strong>
                <span>{getValues('username')}</span>
              </div>
              <div className="review-item">
                <strong>Password:</strong>
                <span>•••••••• (Hidden for security)</span>
              </div>
            </div>
          </div>
        )}

        {/* Global Navigation Buttons */}
        <div className="button-group">
          {step > 1 && (
            <button type="button" className="secondary" onClick={prevStep}>
              Back
            </button>
          )}
          
          {step < 3 ? (
            <button 
              type="button" 
              className="primary" 
              onClick={nextStep}
              disabled={hasStepErrors} 
            >
              Next
            </button>
          ) : (
            <button 
              type="submit" 
              className="primary"
              disabled={!isValid}
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default App;