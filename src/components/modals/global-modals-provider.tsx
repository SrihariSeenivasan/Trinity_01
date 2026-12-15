"use client";

import React, { createContext, useContext, useState } from "react";
import { PackagingCategory } from "@/data/packaging";
import { ProductEngineeringModal } from "@/components/modals/product-engineering-modal";
import { CustomConfiguratorModal } from "@/components/modals/custom-configurator-modal";
import {
  ConsultationModal,
  ConsultationPrefill,
} from "@/components/modals/consultation-modal";

interface GlobalModalsContextValue {
  openProductModal: (category: PackagingCategory) => void;
  openConfiguratorModal: (category?: PackagingCategory | null) => void;
  openConsultationModal: (prefill?: ConsultationPrefill | null) => void;
}

const GlobalModalsContext = createContext<GlobalModalsContextValue | null>(null);

export function useGlobalModals() {
  const ctx = useContext(GlobalModalsContext);
  if (!ctx) {
    throw new Error("useGlobalModals must be used inside GlobalModalsProvider");
  }
  return ctx;
}

export function GlobalModalsProvider({ children }: { children: React.ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<PackagingCategory | null>(null);
  const [productModalOpen, setProductModalOpen] = useState(false);

  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [configuratorCategory, setConfiguratorCategory] = useState<PackagingCategory | null>(null);

  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationPrefill, setConsultationPrefill] = useState<ConsultationPrefill | null>(null);

  const openProductModal = (category: PackagingCategory) => {
    setSelectedCategory(category);
    setProductModalOpen(true);
  };

  const openConfiguratorModal = (category: PackagingCategory | null = null) => {
    setProductModalOpen(false);
    setConfiguratorCategory(category);
    setTimeout(() => setConfiguratorOpen(true), productModalOpen ? 160 : 0);
  };

  const openConsultationModal = (prefill: ConsultationPrefill | null = null) => {
    setProductModalOpen(false);
    setConfiguratorOpen(false);
    setConsultationPrefill(prefill);
    setTimeout(
      () => setConsultationOpen(true),
      productModalOpen || configuratorOpen ? 160 : 0
    );
  };

  const handleConsultationFromProduct = (category: PackagingCategory) => {
    openConsultationModal({
      categoryName: `${category.titleLight} ${category.titleBold}`,
    });
  };

  const handleConsultationFromSpec = (spec: {
    categoryName: string;
    formatName: string;
    addOns: string[];
  }) => {
    openConsultationModal(spec);
  };

  return (
    <GlobalModalsContext.Provider
      value={{
        openProductModal,
        openConfiguratorModal,
        openConsultationModal,
      }}
    >
      {children}

      <ProductEngineeringModal
        category={selectedCategory}
        open={productModalOpen}
        onOpenChange={setProductModalOpen}
        onSelectCategory={setSelectedCategory}
        onRequestConsultation={handleConsultationFromProduct}
        onOpenConfigurator={(cat) => openConfiguratorModal(cat)}
      />

      <CustomConfiguratorModal
        open={configuratorOpen}
        onOpenChange={setConfiguratorOpen}
        initialCategory={configuratorCategory}
        onSubmitSpec={handleConsultationFromSpec}
      />

      <ConsultationModal
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        prefill={consultationPrefill}
      />
    </GlobalModalsContext.Provider>
  );
}
