import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { encode } from '@toon-format/toon'

import dotenv from "dotenv";


dotenv.config({
  quiet: true,
});

import caloriesData from "./calories.json" with { type: "json" };

const response = await generateText({
  model: openai("gpt-5"),
  prompt: `You are a nutrition expert. Using the following calorie data, tell me what I should eat in a day to maintain a 2000 calorie diet. Do not exceed 2000 calories.
  Here is the calorie data: ${encode(caloriesData)}`,
});
const { text, usage } = response;

console.log(text);
console.log("Usage stats:", usage);
