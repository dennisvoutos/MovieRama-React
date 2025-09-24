import { useState, useCallback } from "react";

export const useModal = () => {
  const [modalState, setModalState] = useState({
    visible: false,
    item: null,
    loading: false,
  });

  const openModal = useCallback((item) => {
    setModalState({
      visible: true,
      item,
      loading: false,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({
      visible: false,
      item: null,
      loading: false,
    });
  }, []);

  const setModalLoading = useCallback((loading) => {
    setModalState((prev) => ({
      ...prev,
      loading,
    }));
  }, []);

  const updateModalItem = useCallback((item) => {
    setModalState((prev) => ({
      ...prev,
      item,
    }));
  }, []);

  return {
    modalState,
    openModal,
    closeModal,
    setModalLoading,
    updateModalItem,
  };
};
