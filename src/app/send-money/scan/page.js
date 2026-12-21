"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import PaymentAppModal from "../../../../components/payments/PaymentAppModal";
import jsQR from "jsqr";
import { ArrowLeft, Camera, Upload, QrCode } from "lucide-react";

function readQR(source, width, height) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1600 / Math.max(width, height));

  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);

  return jsQR(data.data, canvas.width, canvas.height)?.data;
}

function parseUPI(payload) {
  const url = new URL(payload);

  if (url.protocol !== "upi:" || url.hostname !== "pay") {
    throw new Error("Please scan a valid UPI payment QR code.");
  }

  for (const key of ["pa", "pn", "am", "cu"]) {
    if (url.searchParams.getAll(key).length > 1) {
      throw new Error("Invalid QR payment details.");
    }
  }

  const upi = url.searchParams.get("pa") || "";
  const name = url.searchParams.get("pn") || "";
  const amount = url.searchParams.get("am") || "";
  const currency = url.searchParams.get("cu") || "INR";

  if (!/^[\w.-]{2,256}@[\w.-]{2,64}$/.test(upi)) {
    throw new Error("Invalid UPI ID in QR code.");
  }

  if (currency !== "INR") {
    throw new Error("Only INR payments are supported.");
  }

  if (amount && (!/^\d+(\.\d{1,2})?$/.test(amount) ||
      !Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
    throw new Error("Invalid QR amount.");
  }

  return { upi, name, amount };
}

export default function ScanPayPage() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const generation = useRef(0);

  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [recipient, setRecipient] = useState(null);
  const [amount, setAmount] = useState("");
  const [review, setReview] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);

  const releaseCamera = useCallback(() => {
    generation.current += 1;
    clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;

    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  useEffect(() => {
    return releaseCamera;
  }, [releaseCamera]);

  function stopCamera() {
    releaseCamera();
    setScanning(false);
  }

  function handleQR(payload) {
    stopCamera();
    setError("");
    setRecipient(null);
    setReview(false);

    try {
      const details = parseUPI(payload);
      setRecipient(details);
      setAmount(details.amount);
    } catch (err) {
      setError(err.message);
    }
  }

  async function startCamera() {
    stopCamera();
    setError("");
    setRecipient(null);
    setReview(false);

    const request = generation.current;
    setScanning(true);

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera unavailable. Please upload a QR image.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });

      if (request !== generation.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }

      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();

      if (request !== generation.current) return;

      timerRef.current = setInterval(() => {
        if (!video.videoWidth) return;

        const result = readQR(video, video.videoWidth, video.videoHeight);

        if (result) handleQR(result);
      }, 350);

    } catch {
      if (request !== generation.current) return;
      stopCamera();
      setError("Unable to access camera. Check permissions or upload a QR image.");
    }
  }

  async function uploadQR(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    stopCamera();
    setError("");
    setRecipient(null);
    setReview(false);

    const request = generation.current;

    if (!file.type.startsWith("image/") || file.size > 10000000) {
      setError("Select a valid image smaller than 10 MB.");
      return;
    }

    let bitmap;

    try {
      bitmap = await createImageBitmap(file);
      if (request !== generation.current) return;

      const result = readQR(bitmap, bitmap.width, bitmap.height);

      if (!result) {
        setError("No QR code found in this image.");
        return;
      }

      handleQR(result);
    } catch {
      if (request === generation.current) {
        setError("Unable to read the QR image.");
      }
    } finally {
      bitmap?.close();
    }
  }

  const validAmount =
    /^\d+(\.\d{1,2})?$/.test(amount) &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0;

  return (
    <main className="min-h-screen bg-[#f0f8fa] px-4 py-10">
      <div className="mx-auto max-w-lg">

        <Link href="/send-money"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-[#0b3d4b]">
          <ArrowLeft size={18} /> Back to Send Money
        </Link>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h1 className="text-2xl font-bold text-[#0b3d4b]">
            Scan & Pay
          </h1>

          <p className="mb-6 mt-2 text-sm text-gray-500">
            Scan a UPI QR code or upload a QR image.
          </p>

          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50">

            <video ref={videoRef} playsInline muted
              className={scanning ? "h-full w-full object-cover" : "hidden"} />

            {!scanning && (
              <div className="text-center text-[#00758b]">
                <QrCode size={90} className="mx-auto mb-4" />
                <p>Scan UPI QR Code</p>
              </div>
            )}

          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">

            <button type="button"
              onClick={scanning ? stopCamera : startCamera}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#00758b] p-3 font-semibold text-white">
              <Camera size={18} />
              {scanning ? "Stop Camera" : "Open Camera"}
            </button>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-cyan-300 p-3 font-semibold text-[#00758b]">
              <Upload size={18} /> Upload QR
              <input type="file" accept="image/*"
                className="hidden" onChange={uploadQR} />
            </label>

          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {recipient && (
            <div className="mt-6 space-y-4 rounded-xl bg-cyan-50 p-5">

              <h2 className="font-bold">Recipient Details</h2>

              <p className="break-words text-sm">
                QR Name: {recipient.name || "Not provided"}
              </p>

              <p className="break-all text-sm">
                UPI ID: {recipient.upi}
              </p>

              <p className="text-sm text-amber-700">
                Recipient verification pending
              </p>

              <label htmlFor="qrAmount" className="block font-semibold">
                Enter Amount (₹)
              </label>

              <input id="qrAmount" inputMode="decimal"
                value={amount}
                readOnly={Boolean(recipient.amount)}
                maxLength={12}
                onChange={e => {
                  setAmount(e.target.value);
                  setReview(false);
                }}
                className="w-full rounded-xl border bg-white p-3 text-xl font-bold" />

              <button type="button" disabled={!validAmount}
                onClick={() => setReview(true)}
                className="w-full rounded-xl bg-[#00758b] py-3 font-bold text-white disabled:opacity-50">
                Review Payment
              </button>

              {review && (
                <div className="space-y-3 rounded-xl bg-white p-4">

                  <h3 className="font-bold">Payment Summary</h3>

                  <p className="text-3xl font-bold text-[#00758b]">
                    ₹{Number(amount).toFixed(2)}
                  </p>

                  <p className="break-all text-sm">{recipient.upi}</p>

                  <button type="button"
                    disabled={!recipient || !validAmount || !review}
                    onClick={() => setShowPaymentApp(true)}
                    className="w-full rounded-xl bg-[#00758b] py-3 font-bold text-white disabled:opacity-50">
                    Pay Now
                  </button>

                  <p className="text-center text-xs text-gray-500">
                    Continue in the finUnique app to complete your payment.
                    No money has been transferred.
                  </p>

                </div>
              )}

            </div>
          )}

        </div>
      </div>
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Scan & Pay"
      />
    </main>
  );
}
