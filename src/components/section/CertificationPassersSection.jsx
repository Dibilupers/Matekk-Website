import PasserSpotlight from "./PasserSpotlight";

export default function CertificationPassersSection() {
  return (
    <section
      aria-labelledby="certification-passers-heading"
      className="py-10 md:py-15 px-[2.063rem] md:px-16 xl:px-[7.438rem] space-y-6"
    >
      <div className="text-center space-y-2">
        <h3 id="certification-passers-heading">
          Our Recent <span className="text-[#1775EE]">Certification Passers</span>
        </h3>
        <p>
          Celebrating our <strong>CCNA</strong> and{" "}
          <strong>CCNP ENCOR</strong> passers.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        <PasserSpotlight
          coursePrefix="CCNA Passer"
          className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#EBF5FD] px-3 py-3 shadow-xl w-full sm:w-80"
        />
        <PasserSpotlight
          coursePrefix="CCNP ENCOR Passer"
          className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#EBF5FD] px-3 py-3 shadow-xl w-full sm:w-80"
        />
      </div>
    </section>
  );
}
