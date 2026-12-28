"use client";

import { useEffect } from "react";
import {
  getFieldValidationMessage,
  sanitizeFieldValue,
} from "../../lib/formValidation";

function validateForm(form) {
  let firstInvalidField = null;

  for (const field of Array.from(form.elements)) {
    if (typeof field.setCustomValidity !== "function") continue;
    field.setCustomValidity("");
    const message = getFieldValidationMessage(field);
    if (!message) {
      field.removeAttribute("aria-invalid");
      continue;
    }

    field.setCustomValidity(message);
    field.setAttribute("aria-invalid", "true");
    firstInvalidField ||= field;
  }

  return firstInvalidField;
}

export default function FormValidationProvider({ children }) {
  useEffect(() => {
    const onSubmit = (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;

      const invalidField = validateForm(form);
      if (!invalidField) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      invalidField.reportValidity();
    };

    const validateInput = (event) => {
      const field = event.target;
      if (typeof field?.setCustomValidity !== "function") return;

      sanitizeFieldValue(field);
      field.setCustomValidity("");
      field.removeAttribute("aria-invalid");
    };

    const validateBlurredField = (event) => {
      const field = event.target;
      if (typeof field?.setCustomValidity !== "function") return;

      const message = getFieldValidationMessage(field);
      field.setCustomValidity(message);
      if (message) {
        field.setAttribute("aria-invalid", "true");
        field.reportValidity();
      } else {
        field.removeAttribute("aria-invalid");
      }
    };

    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("input", validateInput, true);
    document.addEventListener("change", validateInput, true);
    document.addEventListener("blur", validateBlurredField, true);

    return () => {
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("input", validateInput, true);
      document.removeEventListener("change", validateInput, true);
      document.removeEventListener("blur", validateBlurredField, true);
    };
  }, []);

  return children;
}
