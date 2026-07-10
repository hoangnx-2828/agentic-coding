"use client";

/**
 * Idle golden aura for the Secret Box (pure CSS): a warm halo breathes behind
 * the box. The lively golden sparkles rising off the box come from
 * <SparkleSwirl> in the parent.
 */
export default function SecretBoxAura() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="animate-aura-pulse absolute left-1/2 top-[48%] h-[58%] w-[74%] rounded-full mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,214,120,0.5) 0%, rgba(255,180,60,0.2) 44%, rgba(255,160,40,0) 70%)",
        }}
      />
    </div>
  );
}
