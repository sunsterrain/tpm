// The questions list and the component that shows it had each other's kind of name.
import { moveFiles } from "../refactor.mjs";
const base = "features/marketing/";
console.log(await moveFiles("source", new Map([[`${base}frequentlyAskedQuestions.js`, `${base}questionsAndAnswers.js`]])));
console.log(await moveFiles("source", new Map([[`${base}ShowTitleView.jsx`, `${base}FrequentlyAskedQuestions.jsx`], [`${base}ShowTitleViewElements.jsx`, `${base}FrequentlyAskedQuestionsElements.jsx`]])));
