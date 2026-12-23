export const levels = [
  { id: "student", name: "Student", who: "New to badminton", text: "Stick to the basics and set up the foundation.", focus: ["Grip", "Footwork", "Technique", "Training habits"], stroke: "net" },
  { id: "athlete", name: "Athlete", who: "Already playing", text: "Build the body and the head for hard matches.", focus: ["Fitness", "Focus", "Temperament", "Learning from every result"], stroke: "drive" },
  { id: "champion", name: "Champion", who: "Competing", text: "Perform when it counts, on court and off it.", focus: ["Playing under pressure", "Resilience", "A winner’s mindset", "Character"], stroke: "clear" },
] as const;

export type LevelId = (typeof levels)[number]["id"];
/** Sent by the level cards, heard by the enquiry form. */
export const chooseLevelEvent = "choose-level";
