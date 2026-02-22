import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.HF_API_KEY;
const API_URL = "https://router.huggingface.co/v1/chat/completions";

export const generateJD = async (data) => {
    const prompt = `
    You are an expert technical recruiter and a professional content writer. Your task is to generate a comprehensive, engaging, and professional job description (JD) for a given role.

    Job Title: ${data.job_title}
    Company: ${data.company_name}
    Location: ${data.location}
    Experience: ${data.experience_min} - ${data.experience_max} years
    Job Type: ${data.employment_type}
    Monthly Salary: ₹${data.salary_min.toLocaleString()} - ₹${data.salary_max.toLocaleString()}

    The job description should be well-structured, easy to read, and appealing to potential candidates. It must include the following sections:

    1. Job Title
    2. Company Overview (Brief description of ${data.company_name})
    3. Role Summary (4-6 sentences about the position)
    4. Key Responsibilities (Use "• " for each bullet point, 5-8 points)
    5. Required Qualifications (Use "• " for each bullet point, 5-8 points)
    6. Preferred Qualifications (Optional, use "• " for each bullet point)
    7. What We Offer (Benefits, perks, work culture - use "• " for bullets)
    8. Location Details
    9. Call to Action (How to apply)

    Tone: Professional, enthusiastic, and inclusive.
    Length: Approximately 500-700 words.
    Formatting: 
    - Do NOT use Markdown header syntax like "#" or "##". 
    - To make a heading, write the heading text and then on the next line place a row of dashes "-------" to underline it.
    - Use the unicode character "•" for all bullet points. Do NOT use "*" or "-".

    Generate the complete job description now.`;

    const response = await axios.post(API_URL, {
        model: "Qwen/Qwen2.5-7B-Instruct",
        messages: [{ role: "user", content: prompt }],
        max_new_tokens: 1200,
        temperature: 0.1,
    },
        {
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
            },
        });
    return response.data.choices[0].message.content;
};