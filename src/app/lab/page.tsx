import { ConceptBench } from "@/components/ConceptBench";

export const metadata = {
  title: "Interactive Lab — NEET Atlas",
  description: "Interactive Physics and Chemistry concept simulators aligned to NCERT chapters.",
};

export default function LabPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[#14171F] sm:text-3xl">
          Interactive Concept Lab
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#525866]">
          Six slider-driven simulators for Optics, Thermodynamics, Chemical Kinetics, Atomic Structure, and Equilibrium. Every readout updates live from standard NCERT equations.
        </p>
      </div>
      <ConceptBench mode="all" />
    </main>
  );
}