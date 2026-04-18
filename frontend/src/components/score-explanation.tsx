import type React from "react"
import { AlertCircle, CheckCircle, HelpCircle } from "lucide-react"

interface ScoreExplanationProps {
  scoreType: string
  score?: number
}

export const ScoreExplanation: React.FC<ScoreExplanationProps> = ({ scoreType, score = 0 }) => {
  const getExplanation = () => {
    switch (scoreType.toLowerCase()) {
      case "overall score":
      case "punteggio complessivo":
      case "score global":
        return {
          title: "Why Overall Score Matters",
          description:
            "The overall score provides a comprehensive evaluation of your resume's effectiveness. A higher score indicates a resume that effectively communicates your qualifications and is likely to pass through Applicant Tracking Systems (ATS) and impress hiring managers.",
          tips: [
            "Focus on improving the lowest-scoring sections first",
            "Aim for a score of 75+ for competitive positions",
            "Update your resume regularly to maintain relevance",
          ],
        }
      case "skills":
      case "competenze":
      case "compétences":
        return {
          title: "Why Skills Matter",
          description:
            "Your skills section is crucial for passing ATS filters and demonstrating your capabilities. It should include a balanced mix of technical (hard) and interpersonal (soft) skills relevant to your target position.",
          tips: [
            "Include industry-specific keywords and skills",
            "Quantify skill proficiency where possible",
            "Update skills to reflect current industry standards",
          ],
        }
      case "experience":
      case "esperienze":
      case "expérience":
        return {
          title: "Why Experience Matters",
          description:
            "Your work experience demonstrates your practical application of skills and career progression. Effectively presented experience helps employers understand your potential value to their organization.",
          tips: [
            "Focus on achievements rather than responsibilities",
            "Quantify results with metrics and numbers",
            "Tailor experiences to highlight relevance to target roles",
          ],
        }
      case "education":
      case "formazione":
      case "formation":
        return {
          title: "Why Education Matters",
          description:
            "Your educational background establishes your foundational knowledge and qualifications. It's particularly important for early-career professionals or roles requiring specific academic credentials.",
          tips: [
            "List relevant coursework for entry-level positions",
            "Include certifications and continuing education",
            "Highlight academic achievements and honors",
          ],
        }
      case "readability":
      case "leggibilità":
      case "lisibilité":
        return {
          title: "Why Readability Matters",
          description:
            "A readable resume ensures your qualifications are easily understood by both ATS systems and human reviewers. Clear formatting and language increase the chances of your resume being thoroughly reviewed.",
          tips: [
            "Use bullet points instead of paragraphs",
            "Maintain consistent formatting throughout",
            "Ensure adequate white space for visual clarity",
          ],
        }
      case "structure":
      case "struttura":
        return {
          title: "Why Structure Matters",
          description:
            "A well-structured resume guides the reader through your qualifications in a logical order. Good structure ensures important information stands out and creates a professional impression.",
          tips: [
            "Place most relevant sections at the top",
            "Use clear section headings and consistent formatting",
            "Ensure information flows logically from one section to another",
          ],
        }
      case "content":
      case "contenuto":
      case "contenu":
        return {
          title: "Why Content Matters",
          description:
            "The content of your resume communicates your value proposition to employers. Strong content clearly articulates your achievements, skills, and qualifications relevant to the target position.",
          tips: [
            "Use action verbs to begin bullet points",
            "Include industry-specific keywords and terminology",
            "Focus on accomplishments rather than duties",
          ],
        }
      case "technical skills":
      case "competenze tecniche":
      case "compétences techniques":
        return {
          title: "Why Technical Skills Matter",
          description:
            "Technical skills demonstrate your ability to perform specific tasks required for the role. These are often the first qualifications screened by ATS systems and technical recruiters.",
          tips: [
            "List skills in order of relevance to the target role",
            "Include proficiency levels for key technical skills",
            "Stay current with industry-standard technologies",
          ],
        }
      case "design and layout":
      case "design et mise en page":
        return {
          title: "Why Design and Layout Matter",
          description:
            "The visual presentation of your resume creates the first impression. A clean, professional design enhances readability and demonstrates attention to detail.",
          tips: [
            "Maintain consistent spacing and alignment",
            "Use a professional, ATS-friendly font",
            "Ensure adequate margins and white space",
          ],
        }
      case "strengths":
      case "punti di forza":
      case "points forts":
        return {
          title: "Why Highlighting Strengths Matters",
          description:
            "Identifying your key strengths helps employers quickly understand your unique value proposition. These are the qualities that differentiate you from other candidates with similar qualifications.",
          tips: [
            "Connect strengths to specific achievements",
            "Include both technical and soft skill strengths",
            "Ensure strengths align with job requirements",
          ],
        }
      case "areas for improvement":
      case "aree di miglioramento":
      case "axes d'amélioration":
        return {
          title: "Why Addressing Improvement Areas Matters",
          description:
            "Understanding areas for improvement shows self-awareness and a growth mindset. Addressing these areas proactively demonstrates your commitment to professional development.",
          tips: [
            "Frame weaknesses as opportunities for growth",
            "Mention steps you're taking to improve",
            "Focus on improvements relevant to your career goals",
          ],
        }
      case "role adaptability":
      case "adattabilità al ruolo":
      case "adaptabilité au rôle":
        return {
          title: "Why Role Adaptability Matters",
          description:
            "Your ability to adapt to different roles and environments is increasingly valued by employers. Demonstrating adaptability shows you can thrive in changing conditions and take on new challenges.",
          tips: [
            "Highlight examples of successful transitions",
            "Showcase diverse experiences across industries or functions",
            "Emphasize transferable skills applicable to various roles",
          ],
        }
      case "hard skills":
        return {
          title: "Why Hard Skills Matter",
          description:
            "Hard skills are specific, teachable abilities that can be defined and measured. They're essential for performing job-specific tasks and are often what get your resume past initial screening systems.",
          tips: [
            "Match hard skills to those mentioned in job descriptions",
            "Provide evidence of skill application in past roles",
            "Include certifications that validate your skills",
          ],
        }
      case "soft skills":
        return {
          title: "Why Soft Skills Matter",
          description:
            "Soft skills relate to how you work and interact with others. They demonstrate your ability to function effectively in a team environment and adapt to workplace challenges.",
          tips: [
            "Provide examples that demonstrate soft skills in action",
            "Include communication, leadership, and problem-solving abilities",
            "Balance technical skills with interpersonal qualities",
          ],
        }
      case "document length":
        return {
          title: "Why Document Length Matters",
          description:
            "The ideal resume length balances comprehensive information with conciseness. Most recruiters spend only seconds initially scanning a resume, making optimal length crucial for engagement.",
          tips: [
            "Aim for 1-2 pages for most positions",
            "Be more concise for early-career roles",
            "Focus on recent and relevant experience",
          ],
        }
      case "impact of experiences":
        return {
          title: "Why Impact Matters",
          description:
            "Demonstrating the impact of your experiences shows employers the value you've brought to previous organizations. Quantifiable achievements are more compelling than simple job descriptions.",
          tips: [
            "Use metrics and numbers to quantify achievements",
            "Highlight improvements you've implemented",
            "Connect your actions to business outcomes",
          ],
        }
      default:
        return {
          title: "Why This Aspect Matters",
          description:
            "Every element of your resume contributes to your professional narrative. Optimizing each component helps create a compelling presentation that resonates with hiring managers and showcases your unique qualifications.",
          tips: [
            "Align this aspect with industry expectations",
            "Customize content to highlight relevant strengths",
            "Review regularly to ensure continued relevance",
          ],
        }
    }
  }

  const explanation = getExplanation()
  const getIcon = () => {
    if (score >= 80) return <CheckCircle className="h-5 w-5 text-green-500" />
    if (score >= 60) return <HelpCircle className="h-5 w-5 text-amber-500" />
    return <AlertCircle className="h-5 w-5 text-red-500" />
  }

  return (
    <div className="mt-2 bg-muted/50 p-3 rounded-md border border-border">
      <div className="flex items-center gap-2 mb-2">
        {getIcon()}
        <h5 className="text-sm font-medium text-foreground">{explanation.title}</h5>
      </div>
      <p className="text-xs text-muted-foreground mb-2">{explanation.description}</p>
      {explanation.tips && explanation.tips.length > 0 && (
        <div className="mt-2">
          <p className="text-xs font-medium text-foreground mb-1">Quick Tips:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            {explanation.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-1.5">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
