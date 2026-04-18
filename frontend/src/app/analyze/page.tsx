"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Loader2,
  FileText,
  Award,
  Briefcase,
  BookOpen,
  BarChart2,
  AlertCircle,
  Code,
  Brain,
  Lightbulb,
  Download,
  Share2,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Layout,
  FileSpreadsheet,
  Wrench,
  Palette,
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { extractSection } from "../utils/text-processing"

// Define the types
interface Score {
  [key: string]: number
}

interface SubSection {
  [x: string]: any
  title: string
  description: string
  score?: number
  improvements?: string[]
  faqs?: Array<{
    question: string
    answer: string
  }>
}

interface AnalysisSection {
  title: string
  content: string
  icon: (() => React.ReactNode) | React.ReactNode
  scores?: { name: string; value: number }[]
  subSections?: SubSection[]
}

interface DetailedAnalysis {
  content: {
    [key: string]: SubSection
  }
  format: {
    [key: string]: SubSection
  }
  resumeSections: {
    [key: string]: SubSection
  }
  skills: {
    [key: string]: SubSection
  }
  style: {
    [key: string]: SubSection
  }
  [key: string]: { [key: string]: SubSection } // Add index signature
}

interface AnalysisResult {
  filename: string
  analysis: any // Changed from string to any to handle both string and object
  scores: Score
  analysis_type: string
  sections?: AnalysisSection[]
  detailedAnalysis?: DetailedAnalysis
}

// Define the type for section markers
interface SectionMarkers {
  overview: { title: string; start: string }
  skills: { title: string; start: string }
  experience: { title: string; start: string }
  education: { title: string; start: string }
  strengths: { title: string; start: string }
  suitability: { title: string; start: string }
  document: { title: string }
  technical: {
    skillsScore: string
    depthScore: string
    projectsScore: string
    stackScore: string
    growthScore: string
    profile: string
    skills: string
    skillsTitle: string
    depth: string
    depthTitle: string
    projects: string
    projectsTitle: string
    certifications: string
    stackTitle: string
    improvements: string
    growthTitle: string
    recommendations: string
    recommendationsTitle: string
  }
  executive: {
    marketScore: string
    presenceScore: string
    visionScore: string
    profile: string
    leadership: string
    leadershipTitle: string
    vision: string
    visionTitle: string
    management: string
    managementTitle: string
    communication: string
    communicationTitle: string
    market: string
    marketTitle: string
    presence: string
    presenceTitle: string
  }
  scores: {
    overall: string
    skills: string
    experience: string
    education: string
    readability: string
    structure: string
    content: string
    skillsScore: string
    depthScore: string
    projectsScore: string
    stackScore: string
    growthScore: string
    leadershipScore: string
    visionScore: string
    managementScore: string
    communicationScore: string
    marketScore: string
    presenceScore: string
  }
  detailedAnalysis: {
    content: string
    format: string
    resumeSections: string
    skills: string
    style: string
  }
}

function camelToTitleCase(str: string) {
  // Insert a space before all caps and lowercase the string
  const result = str.replace(/([A-Z])/g, ' $1').toLowerCase();

  // Capitalize the first letter
  return result.charAt(0).toUpperCase() + result.slice(1);
}

// Function to get section markers based on language
const getSectionMarkers = (language: string): SectionMarkers => {
  switch (language) {
    case "italian":
      return {
        overview: { title: "Panoramica", start: "PANORAMICA" },
        skills: { title: "Competenze Chiave", start: "COMPETENZE_CHIAVE" },
        experience: { title: "Esperienza Professionale", start: "ESPERIENZA_PROFESSIONALE" },
        education: { title: "Formazione", start: "FORMAZIONE" },
        strengths: { title: "Punti di Forza", start: "PUNTI_DI_FORZA" },
        suitability: { title: "Idoneità", start: "IDONEITA" },
        document: { title: "Qualità del Documento" },
        technical: {
          profile: "Profilo Tecnico",
          skills: "COMPETENZE_TECNICHE",
          skillsTitle: "Competenze Tecniche",
          depth: "PROFONDITA_TECNICA",
          depthTitle: "Profondità Tecnica",
          projects: "PROGETTI",
          projectsTitle: "Progetti",
          certifications: "CERTIFICAZIONI",
          stackTitle: "Stack Tecnologico",
          improvements: "Miglioramenti",
          growthTitle: "Potenziale di Crescita",
          recommendations: "Raccomandazioni",
          recommendationsTitle: "Raccomandazioni Tecniche",
          skillsScore: "",
          depthScore: "",
          projectsScore: "",
          stackScore: "",
          growthScore: "",
        },
        executive: {
          profile: "Profilo Esecutivo",
          leadership: "IMPATTO_LEADERSHIP",
          leadershipTitle: "Impatto di Leadership",
          vision: "VISIONE_STRATEGICA",
          visionTitle: "Visione Strategica",
          management: "GESTIONE_TEAM",
          managementTitle: "Gestione del Team",
          communication: "COMUNICAZIONE",
          communicationTitle: "Comunicazione",
          market: "CONOSCENZA_SETTORE",
          marketTitle: "Conoscenza del Settore",
          presence: "PRESENZA_ESECUTIVA",
          presenceTitle: "Presenza Esecutiva",
          visionScore: "",
          marketScore: "",
          presenceScore: "",
        },
        scores: {
          overall: "Punteggio Complessivo",
          skills: "Competenze",
          experience: "Esperienze",
          education: "Formazione",
          readability: "Leggibilità",
          structure: "Struttura",
          content: "Contenuto",
          skillsScore: "Competenze Tecniche",
          depthScore: "Profondità Tecnica",
          projectsScore: "Progetti",
          stackScore: "Stack Tecnologico",
          growthScore: "Potenziale di Crescita",
          leadershipScore: "Impatto di Leadership",
          visionScore: "Visione Strategica",
          managementScore: "Gestione del Team",
          communicationScore: "Comunicazione",
          marketScore: "Conoscenza del Settore",
          presenceScore: "Presenza Esecutiva",
        },
        detailedAnalysis: {
          content: "Contenuto",
          format: "Formato",
          resumeSections: "Sezioni del CV",
          skills: "Competenze",
          style: "Stile",
        },
      }
    case "french":
      return {
        overview: { title: "Aperçu", start: "APERÇU" },
        skills: { title: "Compétences Clés", start: "COMPÉTENCES_CLÉS" },
        experience: { title: "Expérience Professionnelle", start: "EXPÉRIENCE_PROFESSIONNELLE" },
        education: { title: "Formation", start: "FORMATION" },
        strengths: { title: "Points Forts", start: "POINTS_FORTS" },
        suitability: { title: "Adéquation", start: "ADÉQUATION" },
        document: { title: "Qualité du Document" },
        technical: {
          profile: "Profil Technique",
          skills: "COMPÉTENCES_TECHNIQUES",
          skillsTitle: "Compétences Techniques",
          depth: "PROFONDEUR_TECHNIQUE",
          depthTitle: "Profondeur Technique",
          projects: "PROJETS",
          projectsTitle: "Projets",
          certifications: "CERTIFICATIONS",
          stackTitle: "Stack Technologique",
          improvements: "Améliorations",
          growthTitle: "Potentiel de Croissance",
          recommendations: "Recommandations",
          recommendationsTitle: "Recommandations Techniques",
          skillsScore: "",
          depthScore: "",
          projectsScore: "",
          stackScore: "",
          growthScore: "",
        },
        executive: {
          profile: "Profil Exécutif",
          leadership: "IMPACT_LEADERSHIP",
          leadershipTitle: "Impact du Leadership",
          vision: "VISION_STRATÉGIQUE",
          visionTitle: "Vision Stratégique",
          management: "GESTION_ÉQUIPE",
          managementTitle: "Gestione d'Équipe",
          communication: "COMMUNICATION",
          communicationTitle: "Communication",
          market: "CONNAISSANCE_SECTEUR",
          marketTitle: "Connaissance du Secteur",
          presence: "PRÉSENCE_EXÉCUTIVE",
          presenceTitle: "Présence Exécutive",
          visionScore: "",
          marketScore: "",
          presenceScore: "",
        },
        scores: {
          overall: "Score Global",
          skills: "Compétences",
          experience: "Expérience",
          education: "Formation",
          readability: "Lisibilité",
          structure: "Structure",
          content: "Contenu",
          skillsScore: "Compétences Techniques",
          depthScore: "Profondeur Technique",
          projectsScore: "Projets",
          stackScore: "Stack Technologique",
          growthScore: "Potentiel de Croissance",
          leadershipScore: "Impact du Leadership",
          visionScore: "Vision Stratégique",
          managementScore: "Gestion d'Équipe",
          communicationScore: "Communication",
          marketScore: "Connaissance du Secteur",
          presenceScore: "Présence Exécutive",
        },
        detailedAnalysis: {
          content: "Contenu",
          format: "Format",
          resumeSections: "Sections du CV",
          skills: "Compétences",
          style: "Style",
        },
      }
    default:
      return {
        overview: { title: "Overview", start: "OVERVIEW" },
        skills: { title: "Key Skills", start: "KEY_SKILLS" },
        experience: { title: "Professional Experience", start: "PROFESSIONAL_EXPERIENCE" },
        education: { title: "Education", start: "EDUCATION" },
        strengths: { title: "Strengths", start: "STRENGTHS" },
        suitability: { title: "Suitability", start: "SUITABILITY" },
        document: { title: "Document Quality" },
        technical: {
          profile: "Technical Profile",
          skills: "TECHNICAL_SKILLS",
          skillsTitle: "Technical Skills",
          depth: "TECHNICAL_DEPTH",
          depthTitle: "Technical Depth",
          projects: "PROJECTS",
          projectsTitle: "Projects",
          certifications: "CERTIFICATIONS",
          stackTitle: "Technology Stack",
          improvements: "Improvements",
          growthTitle: "Growth Potential",
          recommendations: "Recommendations",
          recommendationsTitle: "Technical Recommendations",
          skillsScore: "",
          depthScore: "",
          projectsScore: "",
          stackScore: "",
          growthScore: "",
        },
        executive: {
          profile: "Executive Profile",
          leadership: "LEADERSHIP_IMPACT",
          leadershipTitle: "Leadership Impact",
          vision: "STRATEGIC_VISION",
          visionTitle: "Strategic Vision",
          management: "TEAM_MANAGEMENT",
          managementTitle: "Team Management",
          communication: "COMMUNICATION",
          communicationTitle: "Communication",
          market: "INDUSTRY_KNOWLEDGE",
          marketTitle: "Industry Knowledge",
          presence: "EXECUTIVE_PRESENCE",
          presenceTitle: "Executive Presence",
          visionScore: "",
          marketScore: "",
          presenceScore: "",
        },
        scores: {
          overall: "Overall Score",
          skills: "Skills",
          experience: "Experience",
          education: "Education",
          readability: "Readability",
          structure: "Structure",
          content: "Content",
          skillsScore: "Technical Skills",
          depthScore: "Technical Depth",
          projectsScore: "Projects",
          stackScore: "Technology Stack",
          growthScore: "Growth Potential",
          leadershipScore: "Leadership Impact",
          visionScore: "Strategic Vision",
          managementScore: "Team Management",
          communicationScore: "Communication",
          marketScore: "Industry Knowledge",
          presenceScore: "Executive Presence",
        },
        detailedAnalysis: {
          content: "Content",
          format: "Format",
          resumeSections: "Resume Sections",
          skills: "Skills",
          style: "Style",
        },
      }
  }
}

// Hardcoded explanations for why each score is important
const scoreImportanceExplanations: Record<string, string> = {
  // Content scores
  readability:
    "Readability determines how easily recruiters can scan and understand your resume. A clear, readable resume increases your chances of getting noticed.",
  impact:
    "Impact of experiences shows how effectively you communicate your achievements and contributions, helping employers understand your potential value.",

  // Format scores
  length:
    "The optimal resume length ensures you provide enough detail without overwhelming the reader. Too short may seem lacking, too long may not be read.",

  // Resume Sections scores
  contact: "Clear contact information ensures recruiters can easily reach you for opportunities.",
  summary:
    "A strong summary provides a quick overview of your qualifications and career goals, making a good first impression.",
  experience: "Your work experience demonstrates your practical skills and professional growth over time.",
  education: "Education credentials establish your formal qualifications and academic achievements.",

  // Skills scores
  hardSkills:
    "Technical and job-specific skills demonstrate your ability to perform the core functions of the role you're applying for.",
  softSkills: "Interpersonal and transferable skills show how you work with others and adapt to different situations.",

  // Style scores
  design:
    "A well-designed resume with appropriate formatting enhances readability and creates a professional impression.",

  // General scores
  overall: "Your overall score reflects the comprehensive quality of your resume across all evaluation criteria.",
  skills: "Skills showcase your capabilities and match to job requirements.",
  esperienze: "Experience demonstrates your practical application of skills and career progression.",
  formazione: "Education establishes your knowledge foundation and academic credentials.",
  leggibilita: "Readability ensures your resume is easy to scan and understand.",
  struttura: "Structure organizes information logically for better comprehension.",
  contenuto: "Content quality determines how effectively you communicate your qualifications.",
  competenze: "Skills showcase your capabilities and match to job requirements.",
  competenze_tecniche: "Technical skills demonstrate your ability to perform specialized tasks required for the role.",
  profondita_tecnica: "Technical depth shows your level of expertise and mastery in your field.",
  progetti: "Projects provide evidence of your practical application of skills and problem-solving abilities.",
  stack_tecnologico: "Your technology stack shows familiarity with relevant tools and platforms.",
  potenziale_crescita: "Growth potential indicates your ability to learn and adapt to new challenges.",
  impatto_leadership: "Leadership impact demonstrates your ability to guide and influence others.",
  visione_strategica: "Strategic vision shows your ability to plan and think long-term.",
  gestione_team: "Team management reflects your ability to coordinate and develop others.",
  comunicazione: "Communication skills are essential for effective collaboration and information sharing.",
  conoscenza_settore: "Industry knowledge demonstrates your understanding of the specific field.",
  presenza_esecutiva: "Executive presence reflects your ability to command respect and project confidence.",
}

/**
 * Parses the JSON response from the resume analysis API
 * @param jsonText The JSON response text or object
 * @returns Parsed JSON object or null if parsing fails
 */
function parseResumeAnalysis(jsonText: string | any) {
  try {
    // If it's already an object, return it
    if (typeof jsonText === "object" && jsonText !== null) {
      return jsonText
    }

    // If it's a string, try to parse it
    if (typeof jsonText === "string") {
      return JSON.parse(jsonText)
    }

    // If it's neither an object nor a string, return null
    return null
  } catch (e) {
    console.error("Error parsing JSON response:", e)
    return null
  }
}

/**
 * Extracts detailed analysis from JSON
 * @param jsonData The parsed JSON data
 * @returns DetailedAnalysis object or undefined if not found
 */
const extractDetailedAnalysisFromJson = (jsonData: any): DetailedAnalysis | undefined => {
  try {
    if (!jsonData || !jsonData.detailedAnalysis) return undefined

    // Create a deep copy of the detailedAnalysis
    const detailedAnalysis = JSON.parse(JSON.stringify(jsonData.detailedAnalysis));

    // Add title property to each subsection based on its key
    for (const sectionKey in detailedAnalysis) {
      for (const subsectionKey in detailedAnalysis[sectionKey]) {
        // Add the title property if it doesn't exist
        if (!detailedAnalysis[sectionKey][subsectionKey].title) {
          detailedAnalysis[sectionKey][subsectionKey].title = subsectionKey;
        }
      }
    }

    return detailedAnalysis;
  } catch (error) {
    console.error("Error extracting detailed analysis from JSON:", error)
    return undefined
  }
}
export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null)
  const [analysisType, setAnalysisType] = useState<string>("general")
  const [language, setLanguage] = useState<string>("english")
  const [loading, setLoading] = useState<boolean>(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<number | null>(null)
  const [activeDetailedSection, setActiveDetailedSection] = useState<string | null>("content")
  const sectionRefs = useRef<HTMLDivElement[]>([])
  const [showLoadingScreen, setShowLoadingScreen] = useState<boolean>(false)
  const [isMounted, setIsMounted] = useState<boolean>(false)
  const [viewMode, setViewMode] = useState<"summary" | "detailed">("summary")
  const [isDragging, setIsDragging] = useState<boolean>(false)

  // Ensure component is mounted client-side
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const dropped = e.dataTransfer.files[0]
    if (dropped) {
      setFile(dropped)
    }
  }

  // Updated handleSubmit function to handle JSON responses
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!file) return

    setLoading(true)
    setError(null)
    setResult(null)
    setShowLoadingScreen(true) // Show loading screen

    const formData = new FormData()
    formData.append("file", file)
    formData.append("analysis_type", analysisType)
    formData.append("language", language)

    try {
      // Make API request in background
      const fetchData = async () => {
        try {
          const response = await fetch("/api/analyze-cv", {
            method: "POST",
            body: formData,
          })

          if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`)
          }

          const data = await response.json()

          // Check if the analysis is already in JSON format or needs parsing
          if (typeof data.analysis === "string") {
            try {
              // Strip markdown code fences if present (e.g. ```json ... ```)
              let analysisStr = data.analysis.trim()
              if (analysisStr.startsWith("```")) {
                analysisStr = analysisStr
                  .replace(/^```[a-zA-Z]*\n?/, "")
                  .replace(/\n?```$/, "")
                  .trim()
              }
              // Check if the string is valid JSON
              if (analysisStr.startsWith("{") && analysisStr.endsWith("}")) {
                const parsedAnalysis = JSON.parse(analysisStr)
                // If parsing succeeds, update the data object
                data.analysis = parsedAnalysis
              }
            } catch (e) {
              // If parsing fails, keep the original string format
            }
          }

          // Process the analysis into sections
          const processedResult = processAnalysisIntoSections(data)

          setResult(processedResult)
          setActiveSection(0)
          setLoading(false)
          setShowLoadingScreen(false)
        } catch (err) {
          console.error("Error:", err)
          setError(err instanceof Error ? err.message : "An error occurred")
          setLoading(false)
          setShowLoadingScreen(false)
        }
      }

      // Launch request and wait for completion
      fetchData()
    } catch (err) {
      console.error("Error:", err)
      setError(err instanceof Error ? err.message : "An error occurred")
      setLoading(false)
      setShowLoadingScreen(false)
    }
  }

  // Extract detailed analysis sections from LLM response
  const extractDetailedAnalysis = (analysisText: string | any): DetailedAnalysis | undefined => {
    // If analysisText is an object, try to extract detailedAnalysis directly
    if (typeof analysisText === "object" && analysisText !== null) {
      return extractDetailedAnalysisFromJson(analysisText)
    }

    // If it's not a string, return undefined
    if (typeof analysisText !== "string") return undefined

    try {
      // Initialize the detailed analysis object
      const detailedAnalysis: DetailedAnalysis = {
        content: {},
        format: {},
        resumeSections: {},
        skills: {},
        style: {},
      }

      // Extract content analysis sections
      const contentSection = extractSection(analysisText, "CONTENT_ANALYSIS", "FORMAT_ANALYSIS")

      if (contentSection) {
        // Extract readability
        const readabilityMatch = contentSection.match(/Readability: (\d+)\/100([\s\S]*?)(?=Impact of Experiences|$)/)
        if (readabilityMatch) {
          const explanation = extractExplanation(readabilityMatch[2] || "")
          detailedAnalysis.content.readability = {
            title: "Readability",
            description: explanation,
            score: Number.parseInt(readabilityMatch[1], 10),
            improvements: extractImprovements(readabilityMatch[2] || ""),
            faqs: extractFAQs(readabilityMatch[2] || ""),
          }
        }

        // Extract impact of experiences
        const impactMatch = contentSection.match(
          /Impact of Experiences: (\d+)\/100([\s\S]*?)(?=\*\*FORMAT_ANALYSIS\*\*|FORMAT_ANALYSIS|$)/,
        )
        if (impactMatch) {
          const explanation = extractExplanation(impactMatch[2] || "")
          detailedAnalysis.content.impact = {
            title: "Impact of Experiences",
            description: explanation,
            score: Number.parseInt(impactMatch[1], 10),
            improvements: extractImprovements(impactMatch[2] || ""),
            faqs: extractFAQs(impactMatch[2] || ""),
          }
        }
      }

      // Extract format analysis sections
      const formatSection = extractSection(analysisText, "FORMAT_ANALYSIS", "SKILLS_ANALYSIS")

      if (formatSection) {
        // Extract document length
        const lengthMatch = formatSection.match(
          /Document Length: (\d+)\/100([\s\S]*?)(?=\*\*SKILLS_ANALYSIS\*\*|SKILLS_ANALYSIS|$)/,
        )
        if (lengthMatch) {
          const explanation = extractExplanation(lengthMatch[2] || "")
          detailedAnalysis.format.length = {
            title: "Document Length",
            description: explanation,
            score: Number.parseInt(lengthMatch[1], 10),
            improvements: extractImprovements(lengthMatch[2] || ""),
            faqs: extractFAQs(lengthMatch[2] || ""),
          }
        }
      }

      // Extract resume sections analysis
      const resumeSectionsSection =
        extractSection(analysisText, "RESUME_SECTIONS", "SKILLS_ANALYSIS") ||
        extractSection(analysisText, "RESUME SECTIONS", "SKILLS_ANALYSIS")
      if (resumeSectionsSection) {
        // Extract contact information
        const contactMatch = resumeSectionsSection.match(/Contact Information: (\d+)\/100([\s\S]*?)(?=Summary|$)/)
        if (contactMatch) {
          const explanation = extractExplanation(contactMatch[2] || "")
          detailedAnalysis.resumeSections.contact = {
            title: "Contact Information",
            description: explanation,
            score: Number.parseInt(contactMatch[1], 10),
            improvements: extractImprovements(contactMatch[2] || ""),
            faqs: extractFAQs(contactMatch[2] || ""),
          }
        }

        // Extract summary/profile
        const summaryMatch = resumeSectionsSection.match(/Summary\/Profile: (\d+)\/100([\s\S]*?)(?=Experience|$)/)
        if (summaryMatch) {
          const explanation = extractExplanation(summaryMatch[2] || "")
          detailedAnalysis.resumeSections.summary = {
            title: "Summary/Profile",
            description: explanation,
            score: Number.parseInt(summaryMatch[1], 10),
            improvements: extractImprovements(summaryMatch[2] || ""),
            faqs: extractFAQs(summaryMatch[2] || ""),
          }
        }

        // Extract experience section
        const experienceMatch = resumeSectionsSection.match(/Experience Section: (\d+)\/100([\s\S]*?)(?=Education|$)/)
        if (experienceMatch) {
          const explanation = extractExplanation(experienceMatch[2] || "")
          detailedAnalysis.resumeSections.experience = {
            title: "Experience Section",
            description: explanation,
            score: Number.parseInt(experienceMatch[1], 10),
            improvements: extractImprovements(experienceMatch[2] || ""),
            faqs: extractFAQs(contactMatch && contactMatch[2] ? contactMatch[2] : ""),
          }
        }

        // Extract education section
        const educationMatch = resumeSectionsSection.match(
          /Education Section: (\d+)\/100([\s\S]*?)(?=SKILLS_ANALYSIS|$)/,
        )
        if (educationMatch) {
          const explanation = extractExplanation(educationMatch[2] || "")
          detailedAnalysis.resumeSections.education = {
            title: "Education Section",
            description: explanation,
            score: Number.parseInt(educationMatch[1], 10),
            improvements: extractImprovements(educationMatch[2] || ""),
            faqs: extractFAQs(educationMatch[2] || ""),
          }
        }
      }

      // Extract skills analysis sections
      const skillsSection = extractSection(analysisText, "SKILLS_ANALYSIS", "STYLE_ANALYSIS")

      if (skillsSection) {
        // Extract hard skills
        const hardSkillsMatch = skillsSection.match(/Hard Skills: (\d+)\/100([\s\S]*?)(?=Soft Skills|$)/)
        if (hardSkillsMatch) {
          const explanation = extractExplanation(hardSkillsMatch[2] || "")
          detailedAnalysis.skills.hardSkills = {
            title: "Hard Skills",
            description: explanation,
            score: Number.parseInt(hardSkillsMatch[1], 10),
            improvements: extractImprovements(hardSkillsMatch[2] || ""),
            faqs: extractFAQs(hardSkillsMatch[2] || ""),
          }
        }

        // Extract soft skills
        const softSkillsMatch = skillsSection.match(
          /Soft Skills: (\d+)\/100([\s\S]*?)(?=\*\*STYLE_ANALYSIS\*\*|STYLE_ANALYSIS|$)/,
        )
        if (softSkillsMatch) {
          const explanation = extractExplanation(softSkillsMatch[2] || "")
          detailedAnalysis.skills.softSkills = {
            title: "Soft Skills",
            description: explanation,
            score: Number.parseInt(softSkillsMatch[1], 10),
            improvements: extractImprovements(softSkillsMatch[2] || ""),
            faqs: extractFAQs(softSkillsMatch[2] || ""),
          }
        }
      }

      // Extract style analysis sections
      const styleSection =
        extractSection(analysisText, "STYLE_ANALYSIS", "Strengths") ||
        extractSection(analysisText, "STYLE_ANALYSIS", "**Strengths**")

      if (styleSection) {
        // Extract design and layout
        const designMatch = styleSection.match(
          /Design and Layout: (\d+)\/100([\s\S]*?)(?=\*\*Strengths\*\*|Strengths|$)/,
        )
        if (designMatch) {
          const explanation = extractExplanation(designMatch[2] || "")
          detailedAnalysis.style.design = {
            title: "Design and Layout",
            description: explanation,
            score: Number.parseInt(designMatch[1], 10),
            improvements: extractImprovements(designMatch[2] || ""),
            faqs: extractFAQs(designMatch[2] || ""),
          }
        }
      }

      return detailedAnalysis
    } catch (error) {
      console.error("Error extracting detailed analysis:", error)
      return undefined
    }
  }

  // Helper function to extract explanation from a section text
  const extractExplanation = (text: string): string => {
    const explanationMatch = text.match(/Explanation:([\s\S]*?)(?=Improvements:|FAQ:|$)/)
    if (!explanationMatch || !explanationMatch[1]) return text.split(/Improvements:|FAQ:/)[0].trim()
    return explanationMatch[1].trim()
  }

  // Helper function to extract section by markers
  const extractSectionByMarkers = (text: string | any, startMarker: string, endMarker: string): string | null => {
    if (!text || typeof text !== "string") return null

    const startIndex = text.indexOf(startMarker)
    if (startIndex === -1) return null

    const endIndex = endMarker ? text.indexOf(endMarker, startIndex + startMarker.length) : -1
    if (endIndex === -1) {
      return text.substring(startIndex + startMarker.length).trim()
    }

    return text.substring(startIndex + startMarker.length, endIndex).trim()
  }

  // Helper function to extract improvements from a section text
  const extractImprovements = (text: string): string[] => {
    const improvementsMatch = text.match(/Improvements:([\s\S]*?)(?=FAQ:|$)/)
    if (!improvementsMatch || !improvementsMatch[1]) return []

    return improvementsMatch[1]
      .split(/\n\s*-|\n\s*\*|\n\s*•/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
  }

  // Helper function to extract FAQs from a section text
  const extractFAQs = (text: string): Array<{ question: string; answer: string }> => {
    const faqMatch = text.match(/FAQ:([\s\S]*)$/)
    if (!faqMatch || !faqMatch[1]) return []

    const faqText = faqMatch[1].trim()
    const qaMatches = faqText.match(/Q: "(.*?)" A: "(.*?)"|Q: (.*?) A: (.*?)(?=Q:|$)/g)

    if (!qaMatches) return []

    return qaMatches.map((qa) => {
      const parts = qa.match(/Q: "(.*?)" A: "(.*?)"/) || qa.match(/Q: (.*?) A: (.*?)/)
      if (parts && parts.length >= 3) {
        return {
          question: parts[1].trim(),
          answer: parts[2].trim(),
        }
      }
      return {
        question: "Is this important?",
        answer: qa.trim(),
      }
    })
  }

  const scrollToSection = (index: number) => {
    setActiveSection(index)
    if (sectionRefs.current[index]) {
      sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Improved function to process analysis into sections
  const processAnalysisIntoSections = (data: AnalysisResult): AnalysisResult => {
    // Extract sections based on analysis type
    let sections: AnalysisSection[] = []

    // Determine the section markers based on language
    const sectionMarkers = getSectionMarkers(language)

    try {
      // Try to parse the analysis as JSON if it's not already an object
      const jsonData = typeof data.analysis === "object" ? data.analysis : parseResumeAnalysis(data.analysis)

      if (jsonData && (data.analysis_type === "general" || data.analysis_type === "generale")) {
        // Check if the JSON has the expected structure
        if (jsonData.summary) {
          // Use the structured JSON data
          sections = [
            {
              title: "Candidate Summary",
              content: jsonData.summary.candidateSummary || "No candidate summary available.",
              icon: <FileText className="h-5 w-5" />,
              scores: [
                {
                  name: sectionMarkers.scores.overall,
                  value: jsonData.overallScores?.total || data.scores.punteggio_complessivo || 0,
                },
              ],
            },
            {
              title: "Key Skills",
              content: Array.isArray(jsonData.summary.keySkills)
                ? jsonData.summary.keySkills.map((skill: any) => `- ${skill}`).join("\n")
                : "No key skills information available.",
              icon: <Award className="h-5 w-5" />,
              scores: [
                {
                  name: sectionMarkers.scores.skills,
                  value: jsonData.overallScores?.skills || data.scores.competenze || 0,
                },
              ],
            },
            {
              title: "Experience Level",
              content: jsonData.summary.experienceLevel || "No experience level information available.",
              icon: <Briefcase className="h-5 w-5" />,
              scores: [{ name: sectionMarkers.scores.experience, value: data.scores.esperienze || 0 }],
            },
            {
              title: "Academic Background",
              content: jsonData.summary.academicBackground || "No academic background information available.",
              icon: <BookOpen className="h-5 w-5" />,
              scores: [{ name: sectionMarkers.scores.education, value: data.scores.formazione || 0 }],
            },
            {
              title: "Strengths",
              content: Array.isArray(jsonData.summary.strengths)
                ? jsonData.summary.strengths.map((strength: any) => `- ${strength}`).join("\n")
                : "No strengths information available.",
              icon: <BarChart2 className="h-5 w-5" />,
            },
            {
              title: "Areas for Improvement",
              content: Array.isArray(jsonData.summary.areasForImprovement)
                ? jsonData.summary.areasForImprovement.map((area: any) => `- ${area}`).join("\n")
                : "No areas for improvement information available.",
              icon: <AlertCircle className="h-5 w-5" />,
            },
            {
              title: "Role Adaptability",
              content: jsonData.summary.roleAdaptability || "No role adaptability information available.",
              icon: <Briefcase className="h-5 w-5" />,
            },
            {
              title: sectionMarkers.document.title,
              content: "Analysis of the resume's structure, readability, and content quality.",
              icon: <FileText className="h-5 w-5" />,
              scores: [
                {
                  name: sectionMarkers.scores.readability,
                  value: jsonData.overallScores?.content || data.scores.leggibilita || 0,
                },
                {
                  name: sectionMarkers.scores.structure,
                  value: jsonData.overallScores?.format || data.scores.struttura || 0,
                },
                {
                  name: sectionMarkers.scores.content,
                  value: jsonData.overallScores?.content || data.scores.contenuto || 0,
                },
              ],
            },
          ]

          // Extract detailed analysis from JSON
          const detailedAnalysis = extractDetailedAnalysisFromJson(jsonData)
          data.detailedAnalysis = detailedAnalysis

          return {
            ...data,
            sections,
          }
        }
      }
    } catch (error) {
      console.error("Error processing JSON data:", error)
      // Fall back to text extraction if JSON parsing fails
    }

    // If JSON parsing fails or it's not a general analysis, use the original text extraction logic
    if (data.analysis_type === "general" || data.analysis_type === "generale") {
      // Make sure data.analysis is a string for text extraction
      const analysisText = typeof data.analysis === "string" ? data.analysis : JSON.stringify(data.analysis)

      // Extract candidate summary - look for the exact format in the provided example
      const candidateSummarySection = extractSectionByMarkers(analysisText, "**Candidate Summary**:", "**Key Skills**:")

      // Extract key skills
      const keySkillsSection = extractSectionByMarkers(analysisText, "**Key Skills**:", "**Experience Level**:")

      // Extract experience level
      const experienceLevelSection = extractSectionByMarkers(
        analysisText,
        "**Experience Level**:",
        "**Academic Background**:",
      )

      // Extract academic background
      const academicBackgroundSection = extractSectionByMarkers(
        analysisText,
        "**Academic Background**:",
        "**CONTENT_ANALYSIS**",
      )

      // Extract strengths
      const strengthsSection = extractSectionByMarkers(analysisText, "**Strengths**:", "**Areas for Improvement**:")

      // Extract areas for improvement
      const areasForImprovementSection = extractSectionByMarkers(
        analysisText,
        "**Areas for Improvement**:",
        "**Role Adaptability**:",
      )

      // Extract role adaptability
      const roleAdaptabilitySection = extractSectionByMarkers(analysisText, "**Role Adaptability**:", "")

      sections = [
        {
          title: "Candidate Summary",
          content: candidateSummarySection || "No candidate summary available.",
          icon: <FileText className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.overall, value: data.scores.punteggio_complessivo || 0 }],
        },
        {
          title: "Key Skills",
          content: keySkillsSection || "No key skills information available.",
          icon: <Award className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.skills, value: data.scores.competenze || 0 }],
        },
        {
          title: "Experience Level",
          content: experienceLevelSection || "No experience level information available.",
          icon: <Briefcase className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.experience, value: data.scores.esperienze || 0 }],
        },
        {
          title: "Academic Background",
          content: academicBackgroundSection || "No academic background information available.",
          icon: <BookOpen className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.education, value: data.scores.formazione || 0 }],
        },
        {
          title: "Strengths",
          content: strengthsSection || "No strengths information available.",
          icon: <BarChart2 className="h-5 w-5" />,
        },
        {
          title: "Areas for Improvement",
          content: areasForImprovementSection || "No areas for improvement information available.",
          icon: <AlertCircle className="h-5 w-5" />,
        },
        {
          title: "Role Adaptability",
          content: roleAdaptabilitySection || "No role adaptability information available.",
          icon: <Briefcase className="h-5 w-5" />,
        },
        {
          title: sectionMarkers.document.title,
          content: "Analysis of the resume's structure, readability, and content quality.",
          icon: <FileText className="h-5 w-5" />,
          scores: [
            { name: sectionMarkers.scores.readability, value: data.scores.leggibilita || 0 },
            { name: sectionMarkers.scores.structure, value: data.scores.struttura || 0 },
            { name: sectionMarkers.scores.content, value: data.scores.contenuto || 0 },
          ],
        },
      ]

      // Extract detailed analysis from text
      const detailedAnalysis = extractDetailedAnalysis(analysisText)
      data.detailedAnalysis = detailedAnalysis
    } else if (data.analysis_type === "technical" || data.analysis_type === "tecnico") {
      // Keep the original technical analysis processing
      sections = [
        {
          title: sectionMarkers.technical.profile,
          content:
            extractSection(data.analysis, sectionMarkers.technical.skills, sectionMarkers.technical.depth) ||
            "Overview of the candidate's technical profile.",
          icon: <Code className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.overall, value: data.scores.punteggio_complessivo || 0 }],
        },
        {
          title: sectionMarkers.technical.skillsTitle,
          content:
            extractSection(data.analysis, sectionMarkers.technical.skills, sectionMarkers.technical.depth) ||
            "Analysis of programming languages, tools, frameworks, and platforms.",
          icon: <Code className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.technical.skillsScore, value: data.scores.competenze_tecniche || 0 }],
        },
        {
          title: sectionMarkers.technical.depthTitle,
          content:
            extractSection(data.analysis, sectionMarkers.technical.depth, sectionMarkers.technical.projects) ||
            "Evaluation of knowledge depth and practical experience.",
          icon: <Brain className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.technical.depthScore, value: data.scores.profondita_tecnica || 0 }],
        },
        {
          title: sectionMarkers.technical.projectsTitle,
          content:
            extractSection(data.analysis, sectionMarkers.technical.projects, sectionMarkers.technical.certifications) ||
            "Analysis of technical projects, complexity, and impact.",
          icon: <Briefcase className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.technical.projectsScore, value: data.scores.progetti || 0 }],
        },
        {
          title: sectionMarkers.technical.stackTitle,
          content: "Evaluation of the breadth and relevance of technologies.",
          icon: <Code className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.technical.stackScore, value: data.scores.stack_tecnologico || 0 }],
        },
        {
          title: sectionMarkers.technical.growthTitle,
          content:
            extractSection(
              data.analysis,
              sectionMarkers.technical.improvements,
              sectionMarkers.technical.recommendations,
            ) || "Assessment of adaptability to new technologies and growth potential.",
          icon: <BarChart2 className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.technical.growthScore, value: data.scores.potenziale_crescita || 0 }],
        },
        {
          title: sectionMarkers.technical.recommendationsTitle,
          content:
            extractSection(data.analysis, sectionMarkers.technical.recommendations, "PUNTEGGI_JSON") ||
            "Specific recommendations for technical development.",
          icon: <Lightbulb className="h-5 w-5" />,
        },
      ]
    } else if (data.analysis_type === "executive" || data.analysis_type === "esecutivo") {
      // Keep the original executive analysis processing
      sections = [
        {
          title: sectionMarkers.executive.profile,
          content:
            extractSection(data.analysis, sectionMarkers.executive.leadership, sectionMarkers.executive.vision) ||
            "Overview of the candidate's executive profile.",
          icon: <Award className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.scores.overall, value: data.scores.punteggio_complessivo || 0 }],
        },
        {
          title: sectionMarkers.executive.leadershipTitle,
          content:
            extractSection(data.analysis, sectionMarkers.executive.leadership, sectionMarkers.executive.vision) ||
            "Analysis of leadership roles, team size, and organizational impact.",
          icon: <Award className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.leadership, value: data.scores.impatto_leadership || 0 }],
        },
        {
          title: sectionMarkers.executive.visionTitle,
          content:
            extractSection(data.analysis, sectionMarkers.executive.vision, sectionMarkers.executive.management) ||
            "Evaluation of long-term goal setting and concrete results.",
          icon: <Lightbulb className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.visionScore, value: data.scores.visione_strategica || 0 }],
        },
        {
          title: sectionMarkers.executive.managementTitle,
          content:
            extractSection(
              data.analysis,
              sectionMarkers.executive.management,
              sectionMarkers.executive.communication,
            ) || "Assessment of business growth, change management, and talent development.",
          icon: <Briefcase className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.management, value: data.scores.gestione_team || 0 }],
        },
        {
          title: sectionMarkers.executive.communicationTitle,
          content:
            extractSection(data.analysis, sectionMarkers.executive.communication, sectionMarkers.executive.market) ||
            "Analysis of communication skills and stakeholder relations.",
          icon: <FileText className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.communication, value: data.scores.comunicazione || 0 }],
        },
        {
          title: sectionMarkers.executive.marketTitle,
          content:
            extractSection(data.analysis, sectionMarkers.executive.market, sectionMarkers.executive.presence) ||
            "Evaluation of industry understanding and market dynamics.",
          icon: <BarChart2 className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.marketScore, value: data.scores.conoscenza_settore || 0 }],
        },
        {
          title: sectionMarkers.executive.presenceTitle,
          content:
            extractSection(data.analysis, sectionMarkers.executive.presence, "PUNTEGGI_JSON") ||
            "Assessment of authority and overall credibility.",
          icon: <Award className="h-5 w-5" />,
          scores: [{ name: sectionMarkers.executive.presenceScore, value: data.scores.presenza_esecutiva || 0 }],
        },
      ]
    }

    return {
      ...data,
      sections,
    }
  }

  // Function to determine color based on score
  const getScoreColor = (score: number): string => {
    if (score >= 90) return "bg-blue-700"
    if (score >= 75) return "bg-blue-600"
    if (score >= 60) return "bg-blue-500"
    return "bg-blue-400"
  }

  // Function to get badge color based on score
  const getScoreBadgeColor = (score: number): string => {
    if (score >= 90) return "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-900/70"
    if (score >= 75) return "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:hover:bg-blue-900/60"
    if (score >= 60) return "bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:hover:bg-amber-900/60"
    return "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
  }

  // Function to get icon for detailed analysis section
  const getDetailedSectionIcon = (section: string) => {
    switch (section) {
      case "content":
        return <FileText className="h-5 w-5" />
      case "format":
        return <FileSpreadsheet className="h-5 w-5" />
      case "resumeSections":
        return <Layout className="h-5 w-5" />
      case "skills":
        return <Wrench className="h-5 w-5" />
      case "style":
        return <Palette className="h-5 w-5" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  // Function to get icon for improvement status
  const getImprovementIcon = (score: number) => {
    if (score >= 90) return <CheckCircle className="h-4 w-4 text-green-500" />
    if (score >= 75) return <CheckCircle className="h-4 w-4 text-blue-500" />
    if (score >= 60) return <AlertCircle className="h-4 w-4 text-amber-500" />
    return <XCircle className="h-4 w-4 text-red-500" />
  }

  // Function to get detailed section title
  const getDetailedSectionTitle = (section: string): string => {
    if (!result) return section
    const markers = getSectionMarkers(language)
    return markers.detailedAnalysis[section as keyof typeof markers.detailedAnalysis] || section
  }

  // Function to get importance explanation for a score
  const getScoreImportanceExplanation = (scoreKey: string): string => {
    return (
      scoreImportanceExplanations[scoreKey] ||
      "This score helps evaluate the quality and effectiveness of this aspect of your resume."
    )
  }

  const getLanguageName = (code: string): string => {
    const languages: { [key: string]: string } = {
      english: "English",
      italian: "Italiano",
      french: "Français",
    }
    return languages[code] || "English"
  }

  // Helper function to format content with bullet points
  const formatContentWithBulletPoints = (content: string): React.ReactNode => {
    if (!content) return null

    // Remove the "Let's break down the detailed analysis:" text
    content = content.replace("Let's break down the detailed analysis:", "")

    // Split the content by lines
    const lines = content.split("\n").filter((line) => line.trim().length > 0)

    return (
      <>
        {lines.map((line, index) => {
          // Check if the line starts with a bullet point or dash
          if (line.trim().startsWith("-") || line.trim().startsWith("•")) {
            return (
              <div key={index} className="flex items-start gap-2 mb-1">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{line.trim().substring(1).trim()}</span>
              </div>
            )
          } else if (line.trim().startsWith("1.") || line.trim().startsWith("2.") || line.trim().startsWith("3.")) {
            // Handle numbered lists
            return (
              <div key={index} className="flex items-start gap-2 mb-1">
                <span className="text-blue-500 font-medium min-w-[20px]">
                  {line.substring(0, line.indexOf(".") + 1)}
                </span>
                <span>{line.substring(line.indexOf(".") + 1).trim()}</span>
              </div>
            )
          } else {
            return (
              <p key={index} className="mb-2">
                {line}
              </p>
            )
          }
        })}
      </>
    )
  }

  // Avoid hydration mismatch by rendering nothing until the component is mounted client-side
  if (!isMounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      {showLoadingScreen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="bg-card border border-border p-8 rounded-xl shadow-lg max-w-md w-full text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
              <FileText className="absolute inset-0 m-auto h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Analyzing Your Resume</h3>
            <p className="text-muted-foreground mb-4">
              Our AI is reviewing your resume and preparing a comprehensive analysis. This may take a moment...
            </p>
            <div className="w-full bg-primary/20 rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full animate-pulse"></div>
            </div>
            <p className="text-sm text-muted-foreground">Checking format, content, skills, and more</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center p-4 md:p-6 border-b bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-blue-100 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
          <h1 className="text-xl md:text-2xl font-bold">Resume Analysis Tool</h1>
          <div className="w-24"></div> {/* Spacer for alignment */}
        </div>

        {!result ? (
          <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto p-6">
              <h2 className="text-xl font-semibold mb-6">Upload Your Resume</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="cvFile" className="block font-medium">
                    Select Resume File
                  </label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/60"
                    }`}
                    onDragOver={handleDragOver}
                    onDragEnter={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      id="cvFile"
                      accept=".pdf,.docx,.txt"
                      onChange={handleFileChange}
                      required
                      className="hidden"
                    />
                    <label htmlFor="cvFile" className="cursor-pointer">
                      <div className="flex flex-col items-center">
                        <FileText className={`h-10 w-10 mb-2 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium text-foreground">
                          {file ? file.name : isDragging ? "Drop your file here" : "Click to upload or drag and drop"}
                        </span>
                        <span className="text-xs text-muted-foreground mt-1">PDF, DOCX, or TXT (Max 10MB)</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="analysisType" className="block font-medium">
                      Analysis Type
                    </label>
                    <Select value={analysisType} onValueChange={setAnalysisType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select analysis type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Analysis</SelectItem>
                        <SelectItem value="technical">Technical Skills Focus</SelectItem>
                        <SelectItem value="executive">Executive Profile</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="language" className="block font-medium">
                      Response Language
                    </label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="italian">Italiano</SelectItem>
                        <SelectItem value="french">Français</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !file}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-colors"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Resume...
                    </>
                  ) : (
                    "Analyze Resume"
                  )}
                </Button>
              </form>

              {error && (
                <Alert variant="destructive" className="mt-6">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[calc(100vh-64px)]">
            {/* Sidebar */}
            <div className="md:col-span-3 lg:col-span-2 border-r bg-card p-4">
              <div className="sticky top-4">
                <div className="mb-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-lg">
                  <h3 className="font-medium text-sm text-blue-100 mb-2">RESUME ANALYSIS</h3>
                  <p className="font-medium truncate">{result.filename}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold bg-white text-blue-700`}
                    >
                      {result.analysis && typeof result.analysis === "object" && result.analysis.overallScores
                        ? result.analysis.overallScores.total
                        : result.scores.punteggio_complessivo || 0}
                    </div>
                    <div>
                      <span className="font-medium block">
                        {(result.analysis && typeof result.analysis === "object" && result.analysis.overallScores
                          ? result.analysis.overallScores.total
                          : result.scores.punteggio_complessivo || 0) >= 80
                          ? "Excellent"
                          : (result.analysis && typeof result.analysis === "object" && result.analysis.overallScores
                                ? result.analysis.overallScores.total
                                : result.scores.punteggio_complessivo || 0) >= 70
                            ? "Good"
                            : (result.analysis && typeof result.analysis === "object" && result.analysis.overallScores
                                  ? result.analysis.overallScores.total
                                  : result.scores.punteggio_complessivo || 0) >= 60
                              ? "Fair"
                              : "Needs Improvement"}
                      </span>
                      <span className="text-blue-100 text-sm">Overall Score</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Analysis Sections</h4>
                  <div className="flex flex-col space-y-1">
                    {result.sections?.map((section, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className={`w-full justify-start rounded-md ${
                          activeSection === index ? "bg-primary/10 text-primary" : "hover:bg-muted"
                        }`}
                        onClick={() => scrollToSection(index)}
                      >
                        {typeof section.icon === "function" ? section.icon() : section.icon}
                        <span className="ml-2">{section.title}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-sm mb-2">View Mode</h4>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={viewMode === "summary" ? "default" : "outline"}
                      size="sm"
                      className="w-1/2"
                      onClick={() => setViewMode("summary")}
                    >
                      Summary
                    </Button>
                    <Button
                      variant={viewMode === "detailed" ? "default" : "outline"}
                      size="sm"
                      className="w-1/2"
                      onClick={() => setViewMode("detailed")}
                    >
                      Detailed
                    </Button>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-sm mb-2">Actions</h4>
                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" className="justify-start">
                      <Download className="mr-2 h-4 w-4" />
                      Download Report
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share Analysis
                    </Button>
                    <Button variant="ghost" className="justify-start text-red-500 dark:text-red-400 hover:bg-destructive/10">
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Report Issue
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-9 lg:col-span-10 p-4 md:p-6 bg-muted/30">
              {viewMode === "summary" ? (
                // Summary View
                <div className="space-y-6">
                  {result.sections?.map((section, index) => (
                    <Card
                      key={index}
                      ref={(el) => {
                        if (el) sectionRefs.current[index] = el
                      }}
                      className="p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          {typeof section.icon === "function" ? section.icon() : section.icon}
                          <h2 className="text-lg font-semibold">{section.title}</h2>
                        </div>
                        {section.scores && section.scores.length > 0 && (
                          <div className="flex items-center gap-2">
                            {section.scores.map((score, scoreIndex) => (
                              <Badge
                                key={scoreIndex}
                                className={`rounded-full px-3 py-1 text-xs font-medium ${getScoreBadgeColor(
                                  score.value,
                                )}`}
                              >
                                {score.name}: {score.value}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="prose max-w-none">{formatContentWithBulletPoints(section.content)}</div>
                    </Card>
                  ))}
                </div>
              ) : (
                // Detailed View
                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Detailed Analysis</h2>
                    <p className="text-muted-foreground">
                      Explore detailed insights into various aspects of your resume. Select a section to dive deeper:
                    </p>

                    {/* Detailed Analysis Navigation */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {Object.keys(result.detailedAnalysis || {}).map((section) => (
                        <Button
                          key={section}
                          variant={activeDetailedSection === section ? "default" : "outline"}
                          className="justify-start rounded-md"
                          onClick={() => setActiveDetailedSection(section)}
                        >
                          {getDetailedSectionIcon(section)}
                          <span className="ml-2">{getDetailedSectionTitle(section)}</span>
                        </Button>
                      ))}
                    </div>
                  </Card>

                  {/* Detailed Analysis Content */}
                  {result.detailedAnalysis &&
                    activeDetailedSection &&
                    result.detailedAnalysis[activeDetailedSection as keyof DetailedAnalysis] && (
                      <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4">
                          {getDetailedSectionTitle(activeDetailedSection)} Analysis
                        </h3>
                        <div className="space-y-4">
                          {Object.entries(
                            result.detailedAnalysis[activeDetailedSection as keyof DetailedAnalysis] || {},
                          ).map(([key, subSection]) => (
                            <div key={key} className="border rounded-md p-4">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-blue-600 dark:text-blue-400">{camelToTitleCase(subSection.title)}</h4>
                                {subSection.score !== undefined && (
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">Score:</span>
                                    <Badge
                                      className={`rounded-full px-3 py-1 text-xs font-medium ${getScoreColor(subSection.score)} text-white`}
                                    >
                                      {subSection.score}/100
                                    </Badge>
                                  </div>
                                )}
                              </div>
                              <p className="text-muted-foreground">{subSection.explanation} </p>

                              {/* Improvements Section */}
                              {subSection.improvements && subSection.improvements.length > 0 && (
                                <div className="mt-4">
                                  <h5 className="font-semibold text-sm text-foreground mb-2">Improvements:</h5>
                                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                                    {subSection.improvements.map((improvement, index) => (
                                      <li key={index}>{improvement}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* FAQ Section - simplified */}
                              {((subSection.faqs && subSection.faqs.length > 0) || (subSection.faq && subSection.faq.length > 0)) && (
                                <div className="mt-4">
                                  <h5 className="font-semibold text-sm text-foreground mb-2">Most common issue</h5>
                                  <div className="space-y-2">
                                    {(subSection.faqs || subSection.faq).map((faqItem: { question: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; answer: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined }, index: React.Key | null | undefined) => (
                                      <div key={index} className="space-y-1">
                                        <p className="font-medium">{faqItem.question}</p>
                                        <p className="text-muted-foreground">{faqItem.answer}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </Card>
                    )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
