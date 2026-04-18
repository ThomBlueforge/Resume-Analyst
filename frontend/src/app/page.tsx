import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, BarChart2, Award } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Analyze Your Resume with AI
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get instant feedback, detailed scoring, and professional insights to improve your resume and stand out to employers.
            </p>
            <Link href="/analyze">
              <Button size="lg" className="px-8 py-6 text-lg">
                Analyze My Resume <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-muted/50 p-6 rounded-lg text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Upload Your Resume</h3>
              <p className="text-muted-foreground">
                Upload your resume in PDF, DOCX, or TXT format to get started.
              </p>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Detailed Analysis</h3>
              <p className="text-muted-foreground">
                Our AI analyzes your resume across multiple dimensions and provides comprehensive feedback.
              </p>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Improve Your Resume</h3>
              <p className="text-muted-foreground">
                Use our actionable insights to enhance your resume and increase your chances of landing interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Improve Your Resume?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get professional feedback on your resume in seconds and stand out from the competition.
          </p>
          <Link href="/analyze">
            <Button size="lg" className="px-8 py-6 text-lg">
              Start Free Analysis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-muted mt-auto">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Resume Analyzer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
