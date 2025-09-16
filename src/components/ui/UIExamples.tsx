import React, { useState } from 'react';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ConfirmationDialog,
  LoadingOverlay,
  Toast,
  ToastContainer,
  Dropdown,
  Tooltip
} from './index';
import Button from '../forms/Button';
import { useModal } from '../../contexts/ModalContext';
import { useToast } from '../../hooks/useToast';

const UIExamples: React.FC = () => {
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showLoadingOverlay, setShowLoadingOverlay] = useState(false);
  const [confirmVariant, setConfirmVariant] = useState<'danger' | 'warning' | 'info' | 'success'>('danger');
  const [loading, setLoading] = useState(false);
  
  const { openModal, closeModal } = useModal();
  const { toasts, showToast } = useToast();

  const dropdownOptions = [
    { id: '1', label: 'Edit Profile', value: 'edit', icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    )},
    { id: '2', label: 'Settings', value: 'settings', icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )},
    { id: 'divider', label: '', value: '', divider: true },
    { id: '3', label: 'Logout', value: 'logout', icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    )}
  ];

  const handleConfirmAction = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowConfirmDialog(false);
      showToast({
        type: 'success',
        title: 'Action completed',
        message: 'The action was performed successfully.'
      });
    }, 2000);
  };

  const openComplexModal = () => {
    openModal('complex-modal', ComplexModalContent, {
      title: 'Complex Modal Example',
      onClose: () => closeModal('complex-modal')
    });
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">UI Components Examples</h1>
        <p className="text-gray-600">Interactive examples of all modal and popup components.</p>
      </div>

      {/* Modals Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Modals</h2>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setShowBasicModal(true)}>
            Basic Modal
          </Button>
          <Button variant="outline" onClick={openComplexModal}>
            Complex Modal (Context)
          </Button>
        </div>
      </section>

      {/* Confirmation Dialogs Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Confirmation Dialogs</h2>
        <div className="flex flex-wrap gap-3">
          <Button 
            variant="danger" 
            onClick={() => {
              setConfirmVariant('danger');
              setShowConfirmDialog(true);
            }}
          >
            Delete Action
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              setConfirmVariant('warning');
              setShowConfirmDialog(true);
            }}
          >
            Warning Dialog
          </Button>
          <Button 
            variant="outline" 
            onClick={() => {
              setConfirmVariant('info');
              setShowConfirmDialog(true);
            }}
          >
            Info Dialog
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              setConfirmVariant('success');
              setShowConfirmDialog(true);
            }}
          >
            Success Dialog
          </Button>
        </div>
      </section>

      {/* Loading Overlays Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Loading Overlays</h2>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setShowLoadingOverlay(true)}>
            Full Screen Loading
          </Button>
        </div>
        
        <div className="relative bg-gray-50 rounded-lg p-8 h-40">
          <LoadingOverlay isVisible={showLoadingOverlay} variant="inline" />
          <p className="text-gray-600">This container shows an inline loading overlay.</p>
          <Button 
            variant="outline" 
            onClick={() => setShowLoadingOverlay(!showLoadingOverlay)}
            className="mt-4"
          >
            Toggle Inline Loading
          </Button>
        </div>
      </section>

      {/* Toast Notifications Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Toast Notifications</h2>
        <div className="flex flex-wrap gap-3">
          <Button 
            variant="primary"
            onClick={() => showToast({
              type: 'success',
              title: 'Success!',
              message: 'Your action was completed successfully.'
            })}
          >
            Success Toast
          </Button>
          <Button 
            variant="danger"
            onClick={() => showToast({
              type: 'error',
              title: 'Error occurred',
              message: 'Something went wrong. Please try again.'
            })}
          >
            Error Toast
          </Button>
          <Button 
            variant="outline"
            onClick={() => showToast({
              type: 'warning',
              title: 'Warning',
              message: 'Please review your settings before continuing.'
            })}
          >
            Warning Toast
          </Button>
          <Button 
            variant="outline"
            onClick={() => showToast({
              type: 'info',
              title: 'Information',
              message: 'Here\'s some helpful information for you.',
              action: {
                label: 'Learn More',
                onClick: () => console.log('Learn more clicked')
              }
            })}
          >
            Info Toast with Action
          </Button>
        </div>
      </section>

      {/* Dropdowns Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Dropdowns</h2>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Basic Dropdown</p>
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
            />
          </div>
          
          <div>
            <p className="text-sm text-gray-600 mb-2">Searchable Dropdown</p>
            <Dropdown
              trigger={
                <Button variant="outline">
                  Choose Option
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Button>
              }
              options={[
                ...dropdownOptions,
                { id: '4', label: 'Analytics', value: 'analytics', description: 'View your analytics dashboard' },
                { id: '5', label: 'Billing', value: 'billing', description: 'Manage your subscription' },
                { id: '6', label: 'Support', value: 'support', description: 'Get help from our team' }
              ]}
              onSelect={(option) => {
                showToast({
                  type: 'info',
                  title: 'Option Selected',
                  message: `You selected: ${option.label}`
                });
              }}
              searchable
              placement="bottom-right"
            />
          </div>
        </div>
      </section>

      {/* Tooltips Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Tooltips</h2>
        <div className="flex flex-wrap gap-6">
          <Tooltip content="This is a helpful tooltip on top" placement="top">
            <Button variant="outline">Hover me (top)</Button>
          </Tooltip>
          
          <Tooltip content="This tooltip appears on the right side" placement="right">
            <Button variant="outline">Hover me (right)</Button>
          </Tooltip>
          
          <Tooltip 
            content={
              <div>
                <div className="font-medium">Rich Tooltip</div>
                <div className="text-xs opacity-90">This tooltip has multiple lines of content with formatting.</div>
              </div>
            } 
            placement="bottom"
            trigger="click"
          >
            <Button variant="primary">Click for tooltip</Button>
          </Tooltip>
          
          <Tooltip content="Focus tooltip appears when focused" placement="left" trigger="focus">
            <input 
              type="text" 
              placeholder="Focus me for tooltip" 
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </Tooltip>
        </div>
      </section>

      {/* Basic Modal */}
      <Modal isOpen={showBasicModal} onClose={() => setShowBasicModal(false)}>
        <ModalHeader>Basic Modal Example</ModalHeader>
        <ModalBody>
          <p className="text-gray-600">
            This is a basic modal with header, body, and footer sections. 
            It demonstrates the clean styling and smooth animations.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setShowBasicModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setShowBasicModal(false)}>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmAction}
        title={`${confirmVariant.charAt(0).toUpperCase() + confirmVariant.slice(1)} Confirmation`}
        message={`This is a ${confirmVariant} confirmation dialog. Are you sure you want to proceed?`}
        variant={confirmVariant}
        loading={loading}
      />

      {/* Toast Container */}
      <ToastContainer toasts={toasts} />
    </div>
  );
};

const ComplexModalContent: React.FC<{ title: string; onClose: () => void }> = ({ title, onClose }) => {
  return (
    <Modal isOpen={true} onClose={onClose} size="lg">
      <ModalHeader>{title}</ModalHeader>
      <ModalBody>
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a complex modal opened using the modal context. It demonstrates how you can 
            manage modals globally throughout your application.
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Modal Features:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Global modal state management</li>
              <li>• Multiple modals support</li>
              <li>• Automatic cleanup</li>
              <li>• Customizable props</li>
            </ul>
          </div>
        </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default UIExamples;