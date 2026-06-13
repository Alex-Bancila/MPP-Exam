import { faker } from '@faker-js/faker';
import type { Article } from '../types/article.js';

faker.seed(42);

const rnd = {
  name:    () => faker.person.fullName(),
  company: () => faker.company.name(),
  int:     (min: number, max: number) => faker.number.int({ min, max }),
  product: () => faker.commerce.product(),
  adj:     () => faker.word.adjective(),
  noun:    () => faker.word.noun(),
  date:    () => faker.date.between({ from: '2025-01-01', to: '2026-06-13' }).toISOString().split('T')[0],
  building: () => faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E']),
};

const templates: (() => Omit<Article, 'id' | 'imageUrl'>)[] = [
  // --- Science ---
  () => {
    const researcher = rnd.name();
    const company    = rnd.company();
    const pct        = rnd.int(20, 95);
    const n          = rnd.int(80, 500);
    const months     = rnd.int(6, 30);
    const product    = rnd.product();
    const critic     = rnd.name();
    return {
      title:    `Study Links ${product} Exposure to Improved Memory Performance`,
      date:     rnd.date(),
      tagline:  `Researchers at ${company} say the discovery could change how students prepare for exams.`,
      author:   researcher,
      category: 'Science',
      body:
        `Researchers at ${company} have published a study suggesting that regular exposure to ${product} may improve short-term memory performance by up to ${pct}%. The research, led by Dr. ${researcher}, involved ${n} university students monitored over ${months} months.\n\n` +
        `Participants who followed the prescribed regimen scored consistently higher on standardized memory tests. "The results genuinely surprised us," said ${researcher}. "We expected a modest effect, but the data showed something far more significant than our models predicted."\n\n` +
        `The study has attracted both praise and criticism. Dr. ${critic}, a professor of cognitive science, called the methodology "promising but incomplete." The team plans to publish a follow-up paper by the end of the year, pending additional funding from the university research committee.`,
    };
  },

  // --- Opinion ---
  () => {
    const author   = rnd.name();
    const room     = rnd.int(100, 499);
    const weeks    = rnd.int(3, 18);
    const official = rnd.name();
    return {
      title:    `The Printer in Room ${room} Has Not Worked for ${weeks} Weeks`,
      date:     rnd.date(),
      tagline:  `An opinion piece on institutional neglect, broken equipment, and the will to survive the semester.`,
      author,
      category: 'Opinion',
      body:
        `It has been ${weeks} weeks since the printer in Room ${room} last produced a document that resembled the one sent to it. The situation has progressed from mildly inconvenient to genuinely surreal. Last Tuesday, it printed a shopping list belonging to someone who graduated in 2019.\n\n` +
        `The administration, when contacted, responded that the issue was "under review." That was two weeks ago. ${official}, the facilities coordinator, was unavailable for comment, though a note on his door suggested he was also "under review."\n\n` +
        `We do not ask for much. We ask only that the machines we pay fees to maintain actually function at a basic level. The printer in Room ${room} is not a printer anymore. It is a monument to institutional indifference. It deserves either repair or a dignified retirement. We, the students, deserve better.`,
    };
  },

  // --- Culture ---
  () => {
    const author    = rnd.name();
    const city      = faker.location.city();
    const attendees = rnd.int(80, 400);
    const artist    = rnd.name();
    return {
      title:    `An Evening at the ${city} Student Arts Festival: When Art Meets Confusion`,
      date:     rnd.date(),
      tagline:  `The annual student arts festival delivered unexpected moments and at least one genuine revelation.`,
      author,
      category: 'Culture',
      body:
        `The annual student arts festival opened last Friday to a crowd of approximately ${attendees} people — a mix of curious first-years, skeptical professors, and one man who appeared to be waiting for a bus and simply never left.\n\n` +
        `The evening's highlights included a twelve-minute interpretive dance piece that divided the audience between those who found it moving and those who found it baffling. A photography exhibition on the second floor drew quiet admiration, particularly a series of portraits taken in the university canteen at seven-thirty in the morning.\n\n` +
        `"Art should make you feel something," said ${artist}, one of the exhibiting students. "Even if that something is mild discomfort." On that measure, the festival was a complete success. The next edition is planned for spring, assuming the main hall is available and the interpretive dance group can agree on a theme.`,
    };
  },

  // --- Investigation ---
  () => {
    const author   = rnd.name();
    const building = rnd.building();
    const official = rnd.name();
    const weeks    = rnd.int(4, 14);
    return {
      title:    `Where Did the Furniture from Building ${building} Disappear?`,
      date:     rnd.date(),
      tagline:  `An investigation into the mysterious disappearance of chairs, tables, and at least one entire bookshelf.`,
      author,
      category: 'Investigation',
      body:
        `${weeks} weeks ago, students arriving at Building ${building} noticed that the furniture in the common room had vanished. Not reduced. Not rearranged. Vanished. Where twelve chairs and two large tables once stood, there is now only a clean floor and a faint outline where the carpet used to be darker.\n\n` +
        `Our editorial team filed an inquiry with the facilities office. After ${Math.floor(weeks / 2)} days, we received a reply stating that the items had been "relocated for maintenance purposes." No destination for this maintenance was specified. We followed up. The follow-up was not answered.\n\n` +
        `${official}, when approached in the corridor, said he was not aware of any furniture relocation and recommended we speak to facilities. Facilities recommended we speak to ${official}. The furniture remains missing. The investigation continues.`,
    };
  },

  // --- Entertainment ---
  () => {
    const author = rnd.name();
    return {
      title:    `Your Academic Horoscope for the Coming Weeks`,
      date:     rnd.date(),
      tagline:  `The stars have reviewed your study schedule and have several concerns.`,
      author,
      category: 'Entertainment',
      body:
        `ARIES: Mercury is in retrograde, which explains why your laptop stopped working the night before the deadline. The stars suggest submitting your assignment by hand and pretending this was always the plan.\n\n` +
        `TAURUS: A strong week for overconfidence. You will enter the exam convinced you studied the right chapters. You did not study the right chapters. The stars are sorry.\n\n` +
        `GEMINI: The alignment of Jupiter and Saturn indicates that your group project partners will each assume someone else is writing the introduction. No one will write the introduction. Consider writing it yourself at two in the morning.\n\n` +
        `SCORPIO: A mysterious stranger will sit next to you in the lecture hall and ask to borrow a pen. You will never see the pen again. This is not a metaphor. It is a pen.\n\n` +
        `PISCES: Neptune encourages deep reflection this week. Unfortunately, deep reflection does not count as exam preparation. The stars recommend a more balanced approach, ideally one that involves occasionally reading the textbook.`,
    };
  },

  // --- Politics ---
  () => {
    const author   = rnd.name();
    const official = rnd.name();
    const adj      = rnd.adj();
    const policy   = `${adj.charAt(0).toUpperCase() + adj.slice(1)} Campus Initiative`;
    const for_     = rnd.int(200, 800);
    const against  = rnd.int(80, for_ - 20);
    return {
      title:    `Student Council Votes on the "${policy}"`,
      date:     rnd.date(),
      tagline:  `A close vote, a heated debate, and one microphone that stopped working at the worst possible moment.`,
      author,
      category: 'Politics',
      body:
        `The student council met on Thursday evening to vote on the proposed "${policy}", a measure that would restructure how student activity fees are allocated across campus organisations. The vote passed ${for_} to ${against}, though not without considerable debate.\n\n` +
        `The discussion ran for nearly three hours. ${official}, representing the economics faculty, argued that the current system "rewards inertia over innovation." A counter-argument was made by the arts faculty representative, who noted that the proposal contained the word "restructure" eleven times without ever clarifying what would actually change.\n\n` +
        `Following the vote, ${author} from the student welfare committee released a statement calling the result "a step forward, even if we are not entirely sure in which direction." The administration has thirty days to respond. Students are encouraged to attend the next open council session, which will be announced via email, eventually.`,
    };
  },

  // --- Technology ---
  () => {
    const author  = rnd.name();
    const company = rnd.company();
    const product = rnd.product();
    const pct     = rnd.int(30, 90);
    const n       = rnd.int(200, 1000);
    const expert  = rnd.name();
    return {
      title:    `${company} Claims New ${product} System Reduces Study Time by ${pct}%`,
      date:     rnd.date(),
      tagline:  `The announcement has divided educators, fascinated students, and confused everyone's parents.`,
      author,
      category: 'Technology',
      body:
        `${company} announced this week that its new ${product}-based learning system has demonstrated a ${pct}% reduction in average study time during internal testing. The system, which uses adaptive algorithms to personalise study materials, was piloted with ${n} students over two semesters.\n\n` +
        `"The technology meets students where they are," said a company spokesperson. "It understands not just what you know, but what you are likely to forget by Thursday." The claim was met with polite applause and several unanswered questions about data privacy.\n\n` +
        `Dr. ${expert}, an educational technology researcher, called the results "interesting but premature." She noted that previous studies on adaptive learning systems had shown mixed results depending on subject matter and student motivation. ${company} says a full academic review will be published next quarter. Until then, students are advised to continue studying by conventional means, just in case.`,
    };
  },

  // --- Science (second) ---
  () => {
    const author      = rnd.name();
    const institution = rnd.company();
    const pct         = rnd.int(15, 55);
    const n           = rnd.int(300, 1000);
    const coauthor    = rnd.name();
    return {
      title:    `Late-Night Studying Linked to Lower Exam Scores, Study Finds`,
      date:     rnd.date(),
      tagline:  `A study from ${institution} finds that students who sleep before midnight perform ${pct}% better on analytical tasks.`,
      author,
      category: 'Science',
      body:
        `A new study from ${institution} has found that students who consistently sleep before midnight score an average of ${pct}% higher on analytical reasoning tests compared to those with irregular sleep schedules. The research, co-authored by ${author} and ${coauthor}, tracked ${n} students across four academic years.\n\n` +
        `The findings challenge the common student belief that late-night study sessions are an effective strategy. "The brain consolidates information during sleep," explained ${author}. "Staying awake until three in the morning to review notes is, in most cases, counterproductive. The notes are still there in the morning. So is the information, if you slept."\n\n` +
        `The study controlled for course difficulty, prior academic performance, and caffeine intake. Students who reported sleeping more than seven hours on weeknights showed the strongest performance gains. The researchers recommend that universities consider later start times for morning lectures — a suggestion the administration has described as "worth discussing at a future date to be determined."`,
    };
  },
];

// Picsum image seeds chosen to vaguely match each article's category
const IMAGE_SEEDS = [
  'science-lab',      // Science
  'office-desk',      // Opinion
  'gallery-art',      // Culture
  'empty-room',       // Investigation
  'stars-night',      // Entertainment
  'meeting-hall',     // Politics
  'tech-laptop',      // Technology
  'sleep-study',      // Science (second)
];

export const articles: Article[] = templates.map((template, i) => ({
  id: i + 1,
  imageUrl: `https://picsum.photos/seed/${IMAGE_SEEDS[i]}/900/500`,
  ...template(),
}));
