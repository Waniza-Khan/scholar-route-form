// ── useFormStorage ───────────────────────────────────────────
// Har field change par localStorage mein save karta hai
// Tab close / crash hone par bhi data safe rahega
// ─────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";

const STORAGE_KEY = "scholarcraft_wizard_data";

export const defaultFormData = {
  // Step 1
  department:     "",
  researchType:   "",
  abstract:       "",
  keywords:       "",
  methodology:    "",
  // Step 2
  supervisorName: "",
  supervisorEmail:"",
  institution:    "",
  resources:      [],
  fundingSource:  "",
  teamSize:       "1",
  // Step 3
  startDate:      "",
  defenseDate:    "",
  milestones:     "",
  commitments:    "",
};

export const useFormStorage = () => {
  const [isClientReady, setIsClientReady]   = useState(false);
  const [formData,      setFormData]        = useState(defaultFormData);
  const [currentStep,   setCurrentStep]     = useState(1);

  // Hydration — load from localStorage on mount
  useEffect(() => {
    setIsClientReady(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData(parsed.formData || defaultFormData);
        setCurrentStep(parsed.currentStep || 1);
      }
    } catch (_) {}
  }, []);

  // Auto-save on every change
  useEffect(() => {
    if (!isClientReady) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ formData, currentStep }));
  }, [formData, currentStep, isClientReady]);

  const updateField = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
    setFormData(defaultFormData);
    setCurrentStep(1);
  };

  return { isClientReady, formData, currentStep, setCurrentStep, updateField, clearStorage };
};
