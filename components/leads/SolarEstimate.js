"use client";

export function SolarEstimate({ product, form }) {
  const estimator = product?.config?.estimator;
  if (!estimator) return null;

  const unitRate = Number(estimator.unitRate || 0);
  const savingsPercent = Number(estimator.savingsPercent || 0);
  const monthlyBill = Number(form.monthlyBill || 0);

  let estimateText = null;
  if (unitRate > 0 && savingsPercent > 0 && monthlyBill > 0) {
    const units = monthlyBill / unitRate;
    const monthlySaving = units * unitRate * (savingsPercent / 100);
    const annualSaving = monthlySaving * 12;
    estimateText = (
      <>
        <p className="text-sm text-slate-600">{`Approximately ${Math.round(monthlySaving).toLocaleString("en-IN")}/month (${Math.round(annualSaving).toLocaleString("en-IN")}/year) at ${savingsPercent}% offset.`}</p>
      </>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F0FDF4] p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[#15803d] font-bold text-sm">&#10004;</span>
        <h3 className="text-sm font-bold text-[#0C3D4C]">{estimator.label || "Approximate estimate"}</h3>
      </div>
      {estimateText || (
        <p className="text-sm text-slate-600">Fill in your bill and roof area above to see your estimate.</p>
      )}
    </div>
  );
}

export default SolarEstimate;
