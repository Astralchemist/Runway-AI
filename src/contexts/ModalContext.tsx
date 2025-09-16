import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ModalState {
  id: string;
  component: React.ComponentType<any>;
  props: any;
}

export interface ModalContextType {
  modals: ModalState[];
  openModal: (id: string, component: React.ComponentType<any>, props?: any) => void;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
  isModalOpen: (id: string) => boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export interface ModalProviderProps {
  children: React.ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [modals, setModals] = useState<ModalState[]>([]);

  const openModal = useCallback((id: string, component: React.ComponentType<any>, props: any = {}) => {
    setModals(prev => {
      // Remove existing modal with same id to prevent duplicates
      const filtered = prev.filter(modal => modal.id !== id);
      return [...filtered, { id, component, props }];
    });
  }, []);

  const closeModal = useCallback((id: string) => {
    setModals(prev => prev.filter(modal => modal.id !== id));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
  }, []);

  const isModalOpen = useCallback((id: string) => {
    return modals.some(modal => modal.id === id);
  }, [modals]);

  const value: ModalContextType = {
    modals,
    openModal,
    closeModal,
    closeAllModals,
    isModalOpen
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
      <ModalRenderer />
    </ModalContext.Provider>
  );
};

const ModalRenderer: React.FC = () => {
  const { modals } = useModal();

  return (
    <>
      {modals.map(({ id, component: Component, props }) => (
        <Component key={id} {...props} />
      ))}
    </>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};