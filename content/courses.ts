/**
 * Every course we teach, by subject and board.
 * VERIFY BEFORE USE: codes were checked against Cambridge and Pearson pages on 8 Dec 2026.
 * Specifications change. Re-check against the boards' sites before each exam season.
 */
export type Board = "Cambridge" | "Edexcel";
export type Course = { board: Board; level: string; name: string; code?: string };

export const COURSES: Record<string, Course[]> = {
  maths: [
    { board: "Cambridge", level: "IGCSE", name: "Mathematics", code: "0580" },
    { board: "Cambridge", level: "IGCSE", name: "Additional Mathematics", code: "0606" },
    { board: "Cambridge", level: "IGCSE", name: "International Mathematics", code: "0607" },
    { board: "Cambridge", level: "O Level", name: "Mathematics D", code: "4024" },
    { board: "Cambridge", level: "O Level", name: "Additional Mathematics", code: "4037" },
    { board: "Cambridge", level: "AS and A Level", name: "Mathematics", code: "9709" },
    { board: "Cambridge", level: "AS and A Level", name: "Mechanics (Mathematics 9709)", code: "9709 Paper 4" },
    { board: "Cambridge", level: "AS and A Level", name: "Probability & Statistics 1 (Mathematics 9709)", code: "9709 Paper 5" },
    { board: "Cambridge", level: "A Level", name: "Probability & Statistics 2 (Mathematics 9709)", code: "9709 Paper 6" },
    { board: "Cambridge", level: "A Level", name: "Further Mathematics", code: "9231" },
    { board: "Cambridge", level: "A Level", name: "Further Mechanics (Further Mathematics 9231)", code: "9231 Paper 3" },
    { board: "Cambridge", level: "A Level", name: "Further Probability & Statistics (Further Mathematics 9231)", code: "9231 Paper 4" },
    { board: "Edexcel", level: "International GCSE", name: "Mathematics A", code: "4MA1" },
    { board: "Edexcel", level: "International GCSE", name: "Mathematics B", code: "4MB1" },
    { board: "Edexcel", level: "International GCSE", name: "Further Pure Mathematics", code: "4PM1" },
    { board: "Edexcel", level: "IAL", name: "Mathematics", code: "YMA01" },
    { board: "Edexcel", level: "IAL", name: "Further Mathematics", code: "YFM01" },
    { board: "Edexcel", level: "IAL", name: "Pure Mathematics", code: "YPM01" },
    { board: "Edexcel", level: "IAL", name: "Mechanics 1 (M1)", code: "WME01" },
    { board: "Edexcel", level: "IAL", name: "Mechanics 2 (M2)", code: "WME02" },
    { board: "Edexcel", level: "IAL", name: "Mechanics 3 (M3, Further Maths)", code: "WME03" },
    { board: "Edexcel", level: "IAL", name: "Statistics 1 (S1)", code: "WST01" },
    { board: "Edexcel", level: "IAL", name: "Statistics 2 (S2)", code: "WST02" },
    { board: "Edexcel", level: "IAL", name: "Statistics 3 (S3, Further Maths)", code: "WST03" },
  ],
  physics: [
    { board: "Cambridge", level: "IGCSE", name: "Physics", code: "0625" },
    { board: "Cambridge", level: "O Level", name: "Physics", code: "5054" },
    { board: "Cambridge", level: "AS and A Level", name: "Physics", code: "9702" },
    { board: "Edexcel", level: "International GCSE", name: "Physics", code: "4PH1" },
    { board: "Edexcel", level: "IAL", name: "Physics", code: "YPH11" },
  ],
  chemistry: [
    { board: "Cambridge", level: "IGCSE", name: "Chemistry", code: "0620" },
    { board: "Cambridge", level: "O Level", name: "Chemistry", code: "5070" },
    { board: "Cambridge", level: "AS and A Level", name: "Chemistry", code: "9701" },
    { board: "Edexcel", level: "International GCSE", name: "Chemistry", code: "4CH1" },
    { board: "Edexcel", level: "IAL", name: "Chemistry", code: "YCH11" },
  ],
  biology: [
    { board: "Cambridge", level: "IGCSE", name: "Biology", code: "0610" },
    { board: "Cambridge", level: "O Level", name: "Biology", code: "5090" },
    { board: "Cambridge", level: "AS and A Level", name: "Biology", code: "9700" },
    { board: "Edexcel", level: "International GCSE", name: "Biology", code: "4BI1" },
    { board: "Edexcel", level: "IAL", name: "Biology", code: "YBI11" },
  ],
  "computer-science": [
    { board: "Cambridge", level: "IGCSE", name: "Computer Science", code: "0478" },
    { board: "Cambridge", level: "O Level", name: "Computer Science", code: "2210" },
    { board: "Cambridge", level: "AS and A Level", name: "Computer Science", code: "9618" },
    { board: "Edexcel", level: "International GCSE", name: "Computer Science", code: "4CP0" },
    // TODO(founder): the new Edexcel IAL Computer Science starts teaching Sept 2026. Add its code once confirmed.
    { board: "Edexcel", level: "IAL", name: "Computer Science (new from September 2026)" },
  ],
  ict: [
    { board: "Cambridge", level: "IGCSE", name: "ICT", code: "0417" },
    { board: "Cambridge", level: "AS and A Level", name: "Information Technology", code: "9626" },
    { board: "Edexcel", level: "International GCSE", name: "ICT", code: "4IT1" },
    { board: "Edexcel", level: "IAL", name: "Information Technology" },
  ],
};

export const SUBJECT_LABEL: Record<string, string> = {
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  "computer-science": "Computer Science",
  ict: "ICT",
};

export const coursesForBoard = (board: Board) =>
  Object.entries(COURSES).map(([slug, list]) => ({
    slug,
    label: SUBJECT_LABEL[slug],
    courses: list.filter((c) => c.board === board),
  }));
