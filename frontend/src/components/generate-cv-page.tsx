"use client"

import { type ChangeEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, Eye, Loader2 } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function GenerateCVPage() {
  const [jobDescription, setJobDescription] = useState("")
  const [targetPosition, setTargetPosition] = useState("")
  const [language, setLanguage] = useState("french")
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [originalPdfUrl, setOriginalPdfUrl] = useState<string | null>(null)

  const handleJobDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setJobDescription(event.target.value)
  }

  const handleTargetPositionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTargetPosition(event.target.value)
  }

  const handleLanguageChange = (value: string) => {
    setLanguage(value)
  }

  const handleCvFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setCvFile(file)
      // Preview the original file
      const url = URL.createObjectURL(file)
      setOriginalPdfUrl(url)
    }
  }

  const handleGenerateCV = async () => {
    if (!cvFile) {
      toast.error("Please select a CV file")
      return
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append("file", cvFile)
      formData.append("job_description", jobDescription)
      formData.append("target_position", targetPosition)
      formData.append("language", language)

      const response = await fetch("/api/generate-cv-pdf", {
        method: "POST",
        headers: {
          "x-skip-rewrite": "true"
        },
        body: formData,
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API error: ${response.status} - ${errorText}`)
      }

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setPdfUrl(url)

      toast.success("Tailored CV generated successfully")
    } catch (error) {
      console.error("Error generating adapted CV:", error)
      toast.error(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!pdfUrl) return

    const link = document.createElement("a")
    link.href = pdfUrl
    link.download = `CV_${targetPosition.replace(/\s+/g, "_") || "Tailored"}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Tailored CV Generator</CardTitle>
          <CardDescription>
            Upload your existing resume and get a tailored PDF version for your target position.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <label htmlFor="targetPosition">Target Position</label>
            <Input
              id="targetPosition"
              placeholder="e.g. Full Stack Developer"
              value={targetPosition}
              onChange={handleTargetPositionChange}
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="jobDescription">Job Description</label>
            <Textarea
              id="jobDescription"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={handleJobDescriptionChange}
              className="min-h-[150px]"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="language">Output Language</label>
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select a language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="french">Français</SelectItem>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="italian">Italiano</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <label htmlFor="cvFile">Your Resume (PDF, DOCX, TXT)</label>
            <Input id="cvFile" type="file" accept=".pdf,.docx,.txt" onChange={handleCvFileChange} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGenerateCV} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Tailored CV"
            )}
          </Button>
        </CardFooter>
      </Card>

      {(originalPdfUrl || pdfUrl) && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Preview</CardTitle>
            <CardDescription>Compare your original resume with the generated tailored version.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={pdfUrl ? "adapted" : "original"} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="original" disabled={!originalPdfUrl}>
                  <FileText className="h-4 w-4 mr-2" />
                  Original
                </TabsTrigger>
                <TabsTrigger value="adapted" disabled={!pdfUrl}>
                  <Eye className="h-4 w-4 mr-2" />
                  Tailored
                </TabsTrigger>
              </TabsList>
              <TabsContent value="original" className="py-4">
                {originalPdfUrl && (
                  <div className="w-full h-[600px] border rounded-lg overflow-hidden">
                    <iframe src={originalPdfUrl} className="w-full h-full" title="Original Resume"></iframe>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="adapted" className="py-4">
                {pdfUrl ? (
                  <div className="w-full h-[600px] border rounded-lg overflow-hidden">
                    <iframe src={pdfUrl} className="w-full h-full" title="Tailored Resume"></iframe>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 border border-border rounded-lg bg-muted/50">
                    <p className="text-muted-foreground">Generate a tailored CV first to preview it here.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
          {pdfUrl && (
            <CardFooter className="flex justify-end">
              <Button onClick={handleDownloadPDF} className="flex items-center">
                <Download className="h-4 w-4 mr-2" />
                Download Tailored CV
              </Button>
            </CardFooter>
          )}
        </Card>
      )}
    </div>
  )
}
