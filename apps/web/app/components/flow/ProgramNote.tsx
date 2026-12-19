import type { ProgramResponse } from "../../lib/flow";

const ELIGIBILITY_URL = "https://www.utahwatersavers.com/program-eligibility-page";

/**
 * Which rebate program serves this address, said plainly. Three cases:
 * - matched: the city is on a program's list.
 * - paused or closed: the program takes no new applications right now.
 * - unmatched: we could not place the city, so the shared Utah Water Savers
 *   terms are shown and the gardener is sent to the state's list.
 */
export function ProgramNote({
  program,
  place,
}: {
  program: ProgramResponse["program"];
  place: ProgramResponse["place"] | null | undefined;
}) {
  const paused = program.status !== "active";
  if (place && !place.matched) {
    return (
      <div className="fl-program-note fl-program-note--alert" role="note">
        <p>
          <strong>We could not confirm your rebate program.</strong>{" "}
          {place.municipality ? `${place.municipality} is not on our list yet.` : "Your address is outside the cities we know."} The
          rules here are Utah Water Savers' shared terms.
        </p>
        <p>
          Check your city on the{" "}
          <a href={ELIGIBILITY_URL} rel="noreferrer">
            state's eligibility list
          </a>{" "}
          before you apply.
        </p>
      </div>
    );
  }
  return (
    <div className={`fl-program-note${paused ? " fl-program-note--alert" : ""}`} role="note">
      <p>
        {place?.community ? `${place.community}: ` : ""}
        <strong>{program.name}</strong>, run by {program.utilityName}.
      </p>
      {paused && (
        <p>
          <strong>Not taking new applications right now.</strong> {program.amountNote ?? "Check the program's page for when it reopens."} You
          can plan now and apply when it reopens.
        </p>
      )}
    </div>
  );
}
