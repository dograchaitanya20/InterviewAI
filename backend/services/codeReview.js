import Groq from "groq-sdk";

export async function evaluateCandidate(question, approach, code = "") {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const codeSection = code
    ? `\nCandidate's code (if provided):\n\`\`\`\n${code}\n\`\`\`\n`
    : "";

  const prompt = `You are an expert technical interviewer assistant. An interviewer has asked a coding question and the candidate has verbally explained their approach. Your job is to evaluate the candidate's response.

## Interview Question
"${question}"

## Candidate's Spoken Approach
"${approach}"
${codeSection}

Provide a thorough, structured evaluation in **markdown format** as follows. Be fair, constructive, and specific.

## 📋 Approach Summary
Summarize what the candidate described in 2-3 sentences using clear technical language.

## ✅ Correctness
Is the candidate's approach correct for this problem? Will it produce the right output? Highlight any logical errors or misconceptions.

## ⏱️ Time Complexity
What is the time complexity of the approach described? Is it optimal for this problem?

## 💾 Space Complexity
What is the space complexity? Could it be improved?

## 🔍 Edge Cases
Which edge cases did the candidate mention or handle? Which important ones did they miss? List specific examples.

## 💡 What They Missed
Key optimizations, alternative approaches, or important points the candidate did not mention.

## 🎯 Communication & Clarity
How clearly did the candidate articulate their thought process? Was their explanation structured and easy to follow?

## ⭐ Overall Rating: X/5
Give a final rating from 1 to 5 (can use 0.5 increments like 3.5) with a brief justification.
- 1/5: Poor — fundamentally wrong approach
- 2/5: Below Average — partially correct but major gaps
- 3/5: Average — correct approach with some gaps
- 4/5: Good — solid approach with minor improvements needed
- 5/5: Excellent — optimal approach, great communication

**Rating: X/5**
One-line justification for the rating.`;

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    max_tokens: 2048,
  });

  return response.choices[0].message.content;
}
