import { Injectable } from '@angular/core';
import OpenAI from 'openai';

@Injectable({
  providedIn: 'root'
})
export class OpenAiService {
  private client = new OpenAI({
    apiKey: 'apiKey',
    dangerouslyAllowBrowser: true
  });

  
  async generateChallenge(
    topic: string,
    difficulty: string,
    concepts: string[]
  ) {

    const response =
      await this.client.responses.create({

      model: 'gpt-5',

      reasoning: {
        effort: 'minimal'
      },

      input: `
Generate a frontend coding challenge.

Topic:
${topic}

Difficulty:
${difficulty}

Concepts:
${concepts.join(', ')}

Return ONLY valid JSON.

{
 "title":"",
 "description":"",
 "requirements":[]
}
`
    });

    return response.output_text;
  }

  async reviewSolution(payload: any) {

    const prompt = `You are reviewing a frontend coding challenge solution.

Your job is to evaluate ONLY whether the user has successfully completed the challenge requirements.

CHALLENGE

Title:
${payload.challenge.title}

Description:
${payload.challenge.description}

Requirements:
${payload.challenge.requirements.join('\n')}

USER SOLUTION

HTML:
${payload.html}

CSS:
${payload.css}

JavaScript:
${payload.javascript}

EVALUATION RULES

1. Judge ONLY against the listed requirements.
2. Assume the code is running inside an online coding playground.
3. Ignore:
   - Accessibility suggestions
   - Semantic HTML suggestions
   - Missing html/head/body/doctype tags
   - SEO considerations
   - Browser compatibility concerns
   - Production architecture concerns
   - Design patterns
   - TypeScript recommendations
   - Performance optimizations unless explicitly required
   - CSS naming conventions
4. Do not invent additional requirements.
5. Do not penalize the solution for things that were not requested.
6. If the requirement works correctly, give credit even if the implementation is simple.
7. Prefer functional correctness over code style.
8. Be encouraging and educational.

SCORING

10 = All requirements fully satisfied
8-9 = Requirements mostly satisfied, minor improvements possible
6-7 = Some requirements missing or partially implemented
3-5 = Major requirements missing
0-2 = Solution does not address the challenge

RETURN ONLY VALID JSON

{
  "score": 0,
  "summary": "",
  "requirementsReview": [
    {
      "requirement": "",
      "status": "Pass|Partial|Fail",
      "feedback": ""
    }
  ],
  "strengths": [],
  "missingRequirements": [],
  "improvements": [],
  "nextStep": ""
}`;
  
    const response =
      await this.client.responses.create({
  
        model: 'gpt-5',
  
        reasoning: {
          effort: 'minimal'
        },
  
        input: prompt
  
      });
  
    return response.output_text;
  }

}