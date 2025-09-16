import React, { useState } from 'react';
import { FormProvider, Form, useForm } from './Form';
import Input from './Input';
import Button from './Button';
import FileUpload from './FileUpload';
import Checkbox from './Checkbox';
import Radio, { RadioGroup } from './Radio';
import ProgressIndicator from './ProgressIndicator';

const FormContent: React.FC = () => {
  const { data, setValue, errors, touched, setTouched } = useForm();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 'personal', label: 'Personal Info', description: 'Basic information', completed: currentStep > 0, current: currentStep === 0 },
    { id: 'contact', label: 'Contact', description: 'Contact details', completed: currentStep > 1, current: currentStep === 1 },
    { id: 'preferences', label: 'Preferences', description: 'Your preferences', completed: currentStep > 2, current: currentStep === 2 },
    { id: 'review', label: 'Review', description: 'Review and submit', completed: false, current: currentStep === 3 }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step: any, index: number) => {
    setCurrentStep(index);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Profile</h2>
        <p className="text-gray-600">Fill out the form below to get started</p>
      </div>

      <ProgressIndicator
        steps={steps}
        variant="linear"
        size="md"
        showLabels={true}
        showDescription={false}
        onStepClick={handleStepClick}
      />

      <Form className="bg-white rounded-xl shadow-card p-8">
        {/* Step 1: Personal Information */}
        {currentStep === 0 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Personal Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="firstName"
                label="First Name"
                placeholder="Enter your first name"
                value={data.firstName || ''}
                onChange={(e) => setValue('firstName', e.target.value)}
                onBlur={() => setTouched('firstName', true)}
                error={touched.firstName ? errors.firstName?.message : undefined}
                required
                leftIcon={
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
              />
              
              <Input
                id="lastName"
                label="Last Name"
                placeholder="Enter your last name"
                value={data.lastName || ''}
                onChange={(e) => setValue('lastName', e.target.value)}
                onBlur={() => setTouched('lastName', true)}
                error={touched.lastName ? errors.lastName?.message : undefined}
                required
              />
            </div>

            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              value={data.email || ''}
              onChange={(e) => setValue('email', e.target.value)}
              onBlur={() => setTouched('email', true)}
              error={touched.email ? errors.email?.message : undefined}
              required
              leftIcon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Create a secure password"
              value={data.password || ''}
              onChange={(e) => setValue('password', e.target.value)}
              onBlur={() => setTouched('password', true)}
              error={touched.password ? errors.password?.message : undefined}
              required
              helperText="Password must be at least 8 characters long"
            />
          </div>
        )}

        {/* Step 2: Contact Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Contact Information
            </h3>
            
            <Input
              id="phone"
              type="tel"
              label="Phone Number"
              placeholder="(555) 123-4567"
              value={data.phone || ''}
              onChange={(e) => setValue('phone', e.target.value)}
              leftIcon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="city"
                label="City"
                placeholder="Enter your city"
                value={data.city || ''}
                onChange={(e) => setValue('city', e.target.value)}
              />
              
              <Input
                id="zipCode"
                label="ZIP Code"
                placeholder="12345"
                value={data.zipCode || ''}
                onChange={(e) => setValue('zipCode', e.target.value)}
              />
            </div>

            <FileUpload
              label="Profile Picture"
              helperText="Upload a profile picture (optional)"
              accept="image/*"
              maxSize={5 * 1024 * 1024} // 5MB
              onFilesChange={(files) => setValue('profilePicture', files[0])}
            />
          </div>
        )}

        {/* Step 3: Preferences */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Preferences
            </h3>

            <RadioGroup label="Account Type">
              <Radio
                id="personal"
                name="accountType"
                value="personal"
                label="Personal Account"
                description="For individual use"
                checked={data.accountType === 'personal'}
                onChange={(e) => setValue('accountType', e.target.value)}
                variant="card"
              />
              <Radio
                id="business"
                name="accountType"
                value="business"
                label="Business Account"
                description="For companies and organizations"
                checked={data.accountType === 'business'}
                onChange={(e) => setValue('accountType', e.target.value)}
                variant="card"
              />
            </RadioGroup>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">Notifications</h4>
              
              <Checkbox
                id="emailNotifications"
                label="Email notifications"
                description="Receive updates via email"
                checked={data.emailNotifications || false}
                onChange={(e) => setValue('emailNotifications', e.target.checked)}
              />
              
              <Checkbox
                id="smsNotifications"
                label="SMS notifications"
                description="Receive updates via text message"
                checked={data.smsNotifications || false}
                onChange={(e) => setValue('smsNotifications', e.target.checked)}
                variant="card"
              />
              
              <Checkbox
                id="marketingEmails"
                label="Marketing emails"
                description="Receive promotional content and offers"
                checked={data.marketingEmails || false}
                onChange={(e) => setValue('marketingEmails', e.target.checked)}
              />
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
              Review Your Information
            </h3>
            
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div>
                <h4 className="font-medium text-gray-900">Personal Information</h4>
                <p className="text-gray-600">
                  {data.firstName} {data.lastName} • {data.email}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Contact</h4>
                <p className="text-gray-600">
                  {data.phone} • {data.city} {data.zipCode}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Account Type</h4>
                <p className="text-gray-600 capitalize">
                  {data.accountType || 'Not selected'}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Notifications</h4>
                <div className="text-gray-600 space-y-1">
                  <p>Email: {data.emailNotifications ? 'Enabled' : 'Disabled'}</p>
                  <p>SMS: {data.smsNotifications ? 'Enabled' : 'Disabled'}</p>
                  <p>Marketing: {data.marketingEmails ? 'Enabled' : 'Disabled'}</p>
                </div>
              </div>
            </div>

            <Checkbox
              id="terms"
              label="I agree to the Terms of Service and Privacy Policy"
              checked={data.terms || false}
              onChange={(e) => setValue('terms', e.target.checked)}
              required
              error={touched.terms && !data.terms ? 'You must agree to the terms' : undefined}
            />
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          
          <div className="flex space-x-3">
            {currentStep < steps.length - 1 ? (
              <Button
                type="button"
                onClick={handleNext}
                rightIcon={
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                }
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                loading={false}
                leftIcon={
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                }
              >
                Complete Registration
              </Button>
            )}
          </div>
        </div>
      </Form>
    </div>
  );
};

const FormExample: React.FC = () => {
  const validationRules = {
    firstName: { required: true, minLength: 2 },
    lastName: { required: true, minLength: 2 },
    email: { required: true, email: true },
    password: { required: true, minLength: 8 },
    terms: { required: true }
  };

  const handleSubmit = async (data: any) => {
    console.log('Form submitted:', data);
    // Handle form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert('Form submitted successfully!');
  };

  return (
    <FormProvider
      initialData={{}}
      validationRules={validationRules}
      onSubmit={handleSubmit}
    >
      <FormContent />
    </FormProvider>
  );
};

export default FormExample;