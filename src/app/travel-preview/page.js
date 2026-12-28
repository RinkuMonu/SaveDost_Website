"use client";

import { useState } from "react";
import { BusFront, Clock3, Globe2, Plane, PlaneTakeoff, TrainFront } from "lucide-react";
import BusBookingFlow from "../../../components/travel-bus/BusBookingFlow";
import TrainBookingFlow from "../../../components/travel-train/TrainBookingFlow";
import FlightBookingFlow from "../../../components/travel-flight/FlightBookingFlow";
import TravelBookingGuide from "../../../components/TravelBookingGuide";

const travelOptions = [
  { id: "bus", label: "Bus", icon: BusFront, available: true },
  { id: "trains", label: "Trains", icon: TrainFront, available: true },
  { id: "flights", label: "Flights", icon: PlaneTakeoff, available: true },
  { id: "international", label: "Intl. Flights", icon: Globe2, available: false },
];

export default function TravelPreviewPage() {
  const [activeOption, setActiveOption] = useState("bus");
  const selectedOption = travelOptions.find((option) => option.id === activeOption);

  return (
    <section className="font-urbanist-sora bg-[#f7f9fc] px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="width-container-1 mx-auto overflow-x-clip rounded-[24px] border border-[#e6f1f8] bg-white px-4 py-5 shadow-[0_18px_50px_rgba(12,61,76,0.06)] sm:rounded-[28px] sm:px-8 sm:py-7">
        <div className="flex flex-col gap-5 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-1 sm:gap-3 lg:max-w-[720px]">
            {travelOptions.map(({ id, label, icon: Icon, available }) => {
              const isActive = activeOption === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveOption(id)}
                  className={`group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-center text-sm font-semibold transition-all duration-200 sm:flex-row sm:gap-2.5 sm:px-4 sm:py-3 sm:text-[15px] ${
                    isActive
                      ? "bg-[#e8f4ff] text-[#075db7] shadow-[inset_0_0_0_1px_rgba(7,93,183,0.12)]"
                      : "bg-slate-50/70 text-slate-600 hover:bg-[#f2f8ff] hover:text-[#075db7]"
                  }`}
                >
                  <span className="relative inline-flex h-10 w-10 items-center justify-center sm:h-11 sm:w-11">
                    <Icon
                      className="h-7 w-7 transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-8"
                      strokeWidth={1.6}
                    />
                    {id === "international" && (
                      <Plane
                        size={14}
                        strokeWidth={1.8}
                        className="absolute -bottom-0.5 -right-1 rotate-[-12deg] rounded-full bg-white text-[#075db7]"
                      />
                    )}
                    {!available && (
                      <span className="absolute -top-1 left-full ml-1 whitespace-nowrap rounded-full bg-[#e8f6fa] px-1.5 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide text-[#026381] shadow-[0_1px_2px_rgba(2,99,129,0.08)]">
                        Soon
                      </span>
                    )}
                  </span>
                  <span className="max-w-full break-words leading-tight">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 pb-4 text-right lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">
              finUnique
            </p>
            <p className="text-xl font-extrabold text-[#0C3D4C]">Travel</p>
          </div>
        </div>

        {selectedOption?.available ? (
          <div className="mt-5">
            {activeOption === "bus" && <BusBookingFlow />}
            {activeOption === "trains" && <TrainBookingFlow />}
            {activeOption === "flights" && <FlightBookingFlow />}
            {activeOption !== "international" && (
              <TravelBookingGuide
                service={
                  activeOption === "bus"
                    ? "bus-booking"
                    : activeOption === "trains"
                      ? "train-booking"
                      : "flight-booking"
                }
              />
            )}
          </div>
        ) : (
          <div className="mt-5 flex min-h-[160px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#8acddd] bg-[#f4fbfd] px-6 py-8 text-center sm:min-h-[180px] sm:px-8 sm:py-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#026381] shadow-[0_4px_14px_rgba(2,99,129,0.10)] sm:h-14 sm:w-14">
              <Clock3 className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
            </span>
            <h3 className="mt-4 max-w-full text-lg font-bold leading-snug text-[#0C3D4C] sm:text-xl">
              {selectedOption?.label} booking is coming soon
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-gray-600 sm:text-[15px]">
              We are preparing a fast and convenient booking experience.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
