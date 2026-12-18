import { notFound } from "next/navigation";
import TransferForm from "./TransferForm";

export default async function Page({ params }) {
  const { method } = await params;

  if (!["mobile", "upi"].includes(method)) {
    notFound();
  }

  return <TransferForm method={method} />;
}
