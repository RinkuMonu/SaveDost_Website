export function requiredMessage(value, label = "This field") {
  return String(value || "").trim().length === 0 ? `${label} is required.` : null;
}

export function nameMessage(value) {
  const trimmed = String(value || "").trim();
  if (trimmed.length === 0) return "Full name is required.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  if (!/^[A-Za-z\s.'-]+$/.test(trimmed)) return "Enter a valid name.";
  return null;
}

export function mobileMessage(value) {
  const phone = String(value || "");
  if (phone.length === 0) return "Mobile number is required.";
  if (!/^[6-9]\d{9}$/.test(phone)) return "Enter a valid 10-digit mobile number starting with 6-9.";
  return null;
}

export function emailMessage(value) {
  const email = String(value || "").trim();
  if (email.length === 0) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  return null;
}

export function pincodeMessage(value) {
  const pincode = String(value || "");
  if (pincode.length === 0) return "Pincode is required.";
  if (!/^\d{6}$/.test(pincode)) return "Enter a valid 6-digit pincode.";
  return null;
}

export function isValidMobile(value) {
  return /^[6-9]\d{9}$/.test(String(value || ""));
}

export function isValidEmail(value) {
  const email = String(value || "").trim();
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPincode(value) {
  return /^\d{6}$/.test(String(value || ""));
}

export function isNonEmpty(value) {
  return String(value || "").trim().length > 0;
}

export function validateField(field, value, otpRequired, otpVerified) {
  switch (field) {
    case "name": return nameMessage(value);
    case "mobile": return mobileMessage(value);
    case "email": return emailMessage(value);
    case "otp": {
      if (otpRequired && !otpVerified) return "OTP verification is required.";
      const otp = String(value || "");
      if (otpRequired && otp.length !== 6) return "Enter the 6-digit OTP.";
      return null;
    }
    default: return null;
  }
}

export function validateStep1(form, otpRequired) {
  if (!isNonEmpty(form.name)) return false;
  if (!isValidMobile(form.mobile)) return false;
  if (otpRequired && !form.otpVerified) return false;
  if (!isValidEmail(form.email)) return false;
  return true;
}

export function validateStep2(form) {
  if (!isNonEmpty(form.addressLine1)) return false;
  if (!isValidPincode(form.pincode)) return false;
  if (!isNonEmpty(form.city)) return false;
  if (!isNonEmpty(form.state)) return false;
  return true;
}

export function validateStep3(form, productType, planRequired, selectedPlan) {
  if (planRequired && !selectedPlan) return false;
  if (productType === "solar" && !form.propertyType) return false;
  if (productType === "banking" && !form.preference) return false;
  if (productType === "payment" && (!form.businessName || !form.monthlyVolume)) return false;
  if (productType === "wifi" && !form.installationTime) return false;
  return true;
}

export function validateStep4(form) {
  return !!form.consentAccepted;
}
