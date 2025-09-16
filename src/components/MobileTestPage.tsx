import React, { useState } from 'react';
import { 
  Modal, ModalHeader, ModalBody, ModalFooter,
  ConfirmationDialog, LoadingOverlay, Toast, ToastContainer, Dropdown, Tooltip 
} from './ui';
import Button from './forms/Button';
import Input from './forms/Input';
import MobileFormLayout, { FormGroup, FormStack, MobileFormActions } from './forms/MobileFormLayout';
import MobileTransactionCard from './table/MobileTransactionCard';
import MobileChartWrapper from './MobileChartWrapper';
import { useToast } from '../hooks/useToast';
import { Transaction } from './table/TransactionTable';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip } from 'recharts';

const MobileTestPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showLoadingOverlay, setShowLoadingOverlay] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toasts, showToast } = useToast();

  const mockTransaction: Transaction = {
    id: '1',
    date: '2024-01-15',
    description: 'Coffee Shop Purchase',
    category: 'food',
    amount: -4.50,
    type: 'expense',
    status: 'completed',
    account: 'Chase Checking',
    merchant: 'Starbucks'
  };

  const mockChartData = [
    { name: 'Jan', revenue: 4500, expenses: 3200 },
    { name: 'Feb', revenue: 5200, expenses: 3500 },
    { name: 'Mar', revenue: 4800, expenses: 3800 },
    { name: 'Apr', revenue: 6100, expenses: 4200 }
  ];

  const dropdownOptions = [
    { 
      id: '1', 
      label: 'Edit Profile', 
      value: 'edit',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      description: 'Update your account settings'
    },
    { 
      id: '2', 
      label: 'Settings', 
      value: 'settings',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      description: 'Configure app preferences'
    },
    { id: 'divider', label: '', value: '', divider: true },
    { 
      id: '3', 
      label: 'Logout', 
      value: 'logout',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      ),
      description: 'Sign out of your account'
    }
  ];

  const handleConfirmAction = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowConfirmDialog(false);
      showToast({
        type: 'success',
        title: 'Action completed',
        message: 'The mobile-optimized confirmation was successful!'
      });
    }, 2000);
  };

  const handleTransactionClick = (transaction: Transaction) => {
    showToast({
      type: 'info',
      title: 'Transaction Selected',
      message: `You clicked on: ${transaction.description}`
    });
  };

  const simulateLoading = () => {
    setShowLoadingOverlay(true);
    setTimeout(() => {
      setShowLoadingOverlay(false);
      showToast({
        type: 'success',
        title: 'Loading Complete',
        message: 'Mobile loading overlay test finished!'
      });
    }, 3000);
  };

  return (
    <MobileFormLayout 
      title="Mobile UI Tests"
      subtitle="Testing all mobile-optimized components"
      className="bg-gray-50"
    >
      <div className="space-y-mobile-lg">
        
        {/* Touch-Friendly Buttons */}
        <FormGroup label="Touch-Friendly Buttons" description="All buttons meet 44px minimum touch target">
          <FormStack>
            <Button size="md" onClick={() => setShowModal(true)} fullWidth>
              Open Modal (Touch Optimized)
            </Button>
            <Button variant="outline" size="md" onClick={() => setShowConfirmDialog(true)} fullWidth>
              Show Confirmation Dialog
            </Button>
            <Button variant="danger" size="md" onClick={simulateLoading} fullWidth>
              Test Loading Overlay
            </Button>
          </FormStack>
        </FormGroup>

        {/* Mobile Forms */}
        <FormGroup label="Mobile-Optimized Forms" description="Forms with proper spacing and touch targets">
          <FormStack>
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              size="md"
              leftIcon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              size="md"
            />
          </FormStack>
        </FormGroup>

        {/* Toast Notifications */}
        <FormGroup label="Toast Notifications" description="Mobile-optimized toast messages">
          <FormStack direction="horizontal">
            <Button 
              variant="primary" 
              size="sm"
              onClick={() => showToast({
                type: 'success',
                title: 'Success!',
                message: 'Mobile toast notification works perfectly.'
              })}
            >
              Success
            </Button>
            <Button 
              variant="danger" 
              size="sm"
              onClick={() => showToast({
                type: 'error',
                title: 'Error',
                message: 'This is a mobile-friendly error message.'
              })}
            >
              Error
            </Button>
          </FormStack>
        </FormGroup>

        {/* Dropdowns & Tooltips */}
        <FormGroup label="Interactive Elements" description="Dropdowns and tooltips optimized for touch">
          <FormStack>
            <div className="flex justify-center">
              <Dropdown
                trigger={
                  <Button variant="outline">
                    User Menu
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Button>
                }
                options={dropdownOptions}
                onSelect={(option) => {
                  showToast({
                    type: 'info',
                    title: 'Option Selected',
                    message: `You selected: ${option.label}`
                  });
                }}
                searchable
                placement="bottom-left"
              />
            </div>
            
            <div className="flex justify-center">
              <Tooltip content="This tooltip is optimized for mobile touch interactions" placement="top" trigger="click">
                <Button variant="ghost">Tap for Tooltip</Button>
              </Tooltip>
            </div>
          </FormStack>
        </FormGroup>

        {/* Mobile Transaction Card */}
        <FormGroup label="Mobile Transaction Card" description="Card layout for mobile table data">
          <MobileTransactionCard
            transaction={mockTransaction}
            onClick={handleTransactionClick}
          />
        </FormGroup>

        {/* Mobile Chart */}
        <FormGroup label="Mobile Chart" description="Horizontally scrollable chart for mobile">
          <div className="bg-white rounded-lg p-mobile-md border border-gray-200">
            <h3 className="text-mobile-lg font-medium mb-mobile-md">Revenue vs Expenses</h3>
            <MobileChartWrapper minWidth={400} height={200}>
              <AreaChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <ChartTooltip />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
                <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} />
              </AreaChart>
            </MobileChartWrapper>
          </div>
        </FormGroup>

      </div>

      {/* Sticky Mobile Actions */}
      <MobileFormActions>
        <Button variant="outline" fullWidth>
          Secondary Action
        </Button>
        <Button fullWidth>
          Primary Action
        </Button>
      </MobileFormActions>

      {/* Modals */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} size="md">
        <ModalHeader>Mobile-Optimized Modal</ModalHeader>
        <ModalBody>
          <p className="text-mobile-base text-gray-600 mb-mobile-md">
            This modal is optimized for mobile devices with proper spacing, touch targets, and responsive design.
          </p>
          <Input
            label="Test Input"
            placeholder="Try typing here"
            size="md"
          />
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setShowModal(false)}>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>

      <ConfirmationDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmAction}
        title="Mobile Confirmation"
        message="This confirmation dialog is optimized for mobile touch interactions. Are you sure you want to proceed?"
        variant="warning"
        loading={loading}
      />

      <LoadingOverlay isVisible={showLoadingOverlay} message="Loading mobile content..." />
      
      <ToastContainer toasts={toasts} />
    </MobileFormLayout>
  );
};

export default MobileTestPage;