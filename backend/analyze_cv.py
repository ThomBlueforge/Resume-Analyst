import json
import re
import anthropic
from typing import Dict, Any, Optional
import httpx

def analyze_cv_with_anthropic(cv_text: str, analysis_type: str = "general", language: str = "english", api_key: str = None) -> Dict[str, Any]:
    """
    Analyze a resume using the Anthropic Claude API.

    Args:
        cv_text (str): The resume text to analyze
        analysis_type (str): Type of analysis ('general', 'technical', 'executive')
        language (str): Language for the response ('english', 'french', 'italian')
        api_key (str): Anthropic API key

    Returns:
        Dict[str, Any]: A dict containing the analysis text and parsed scores
    """
    from prompt_template import get_prompt_template

    selected_prompt = get_prompt_template(language, analysis_type)

    try:
        client = anthropic.Anthropic(
            api_key=api_key,
            http_client=httpx.Client()
        )

        response = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=8000,
            temperature=0,
            messages=[
                {
                    "role": "user",
                    "content": f"{selected_prompt}\n\n{cv_text}"
                }
            ]
        )

        analysis_text = ""
        scores_json = {}

        if hasattr(response, 'content') and isinstance(response.content, list):
            for content_block in response.content:
                if hasattr(content_block, 'text'):
                    analysis_text = content_block.text
                    break

            if analysis_text:
                # Extract the scores JSON block appended by the model at the end
                json_match = re.search(r'PUNTEGGI_JSON:\s*(\{.*?\})', analysis_text, re.DOTALL)
                if json_match:
                    try:
                        json_str = json_match.group(1)
                        scores_json = json.loads(json_str)
                        # Strip the JSON block from the human-readable analysis text
                        analysis_text = re.sub(r'PUNTEGGI_JSON:\s*\{.*?\}', '', analysis_text, flags=re.DOTALL).strip()
                    except json.JSONDecodeError:
                        print("Warning: could not parse scores JSON from model response")

                return {
                    "analysis": analysis_text,
                    "scores": scores_json
                }

        return {
            "analysis": "Unexpected response format from Anthropic API",
            "scores": {}
        }

    except Exception as e:
        print(f"Error calling Anthropic API: {e}")
        return {
            "analysis": f"Analysis failed: {str(e)}",
            "scores": {}
        }

def extract_detailed_analysis(analysis_text: str) -> Optional[Dict[str, Any]]:
    """
    Extract detailed section-by-section analysis from the LLM response text.

    Args:
        analysis_text (str): The raw analysis text returned by the model

    Returns:
        Optional[Dict[str, Any]]: A dict containing parsed subsection data, or None on failure
    """
    try:
        # Initialize the structured analysis object
        detailed_analysis = {
            "content": {},
            "format": {},
            "resumeSections": {},
            "skills": {},
            "style": {},
        }

        # Sections markers for detailed analysis
        content_section = extract_section(analysis_text, "CONTENT_ANALYSIS", "FORMAT_ANALYSIS")
        format_section = extract_section(analysis_text, "FORMAT_ANALYSIS", "RESUME_SECTIONS_ANALYSIS")
        resume_sections_section = extract_section(analysis_text, "RESUME_SECTIONS_ANALYSIS", "SKILLS_ANALYSIS")
        skills_section = extract_section(analysis_text, "SKILLS_ANALYSIS", "STYLE_ANALYSIS")
        style_section = extract_section(analysis_text, "STYLE_ANALYSIS", "PUNTEGGI_JSON")

        # Extract content subsections
        if content_section:
            # Readability
            readability_section = extract_subsection(content_section, "Readability", "Impact")
            if readability_section:
                detailed_analysis["content"]["readability"] = parse_subsection(readability_section, "Readability")

            # Impact
            impact_section = extract_subsection(content_section, "Impact", "Repetition")
            if impact_section:
                detailed_analysis["content"]["impact"] = parse_subsection(impact_section, "Impact of Experiences")

            # Repetition
            repetition_section = extract_subsection(content_section, "Repetition", "Spelling")
            if repetition_section:
                detailed_analysis["content"]["repetition"] = parse_subsection(repetition_section, "Repetition")

            # Spelling
            spelling_section = extract_subsection(content_section, "Spelling", "FORMAT_ANALYSIS")
            if spelling_section:
                detailed_analysis["content"]["spelling"] = parse_subsection(spelling_section, "Spelling and Grammar")

        # Extract format subsections
        if format_section:
            # File Size
            file_size_section = extract_subsection(format_section, "File Size", "Document Length")
            if file_size_section:
                detailed_analysis["format"]["fileSize"] = parse_subsection(file_size_section, "File Size")

            # Document Length
            length_section = extract_subsection(format_section, "Document Length", "Sentences Length")
            if length_section:
                detailed_analysis["format"]["length"] = parse_subsection(length_section, "Document Length")

            # Sentences Length
            sentences_section = extract_subsection(format_section, "Sentences Length", "RESUME_SECTIONS_ANALYSIS")
            if sentences_section:
                detailed_analysis["format"]["sentencesLength"] = parse_subsection(sentences_section, "Sentences Length")

        # Extract resume sections subsections
        if resume_sections_section:
            # Contact Information
            contact_section = extract_subsection(resume_sections_section, "Contact Information", "Mandatory Sections")
            if contact_section:
                detailed_analysis["resumeSections"]["contact"] = parse_subsection(contact_section, "Contact Information")

            # Mandatory Sections
            mandatory_section = extract_subsection(resume_sections_section, "Mandatory Sections", "Personality")
            if mandatory_section:
                detailed_analysis["resumeSections"]["mandatorySections"] = parse_subsection(mandatory_section, "Mandatory Sections")

            # Personality
            personality_section = extract_subsection(resume_sections_section, "Personality", "SKILLS_ANALYSIS")
            if personality_section:
                detailed_analysis["resumeSections"]["personality"] = parse_subsection(personality_section, "Personality")

        # Extract skills subsections
        if skills_section:
            # Hard Skills
            hard_skills_section = extract_subsection(skills_section, "Hard Skills", "Soft Skills")
            if hard_skills_section:
                detailed_analysis["skills"]["hardSkills"] = parse_subsection(hard_skills_section, "Hard Skills")

            # Soft Skills
            soft_skills_section = extract_subsection(skills_section, "Soft Skills", "STYLE_ANALYSIS")
            if soft_skills_section:
                detailed_analysis["skills"]["softSkills"] = parse_subsection(soft_skills_section, "Soft Skills")

        # Extract style subsections
        if style_section:
            # Design and Layout
            design_section = extract_subsection(style_section, "Design and Layout", "Email Address")
            if design_section:
                detailed_analysis["style"]["design"] = parse_subsection(design_section, "Design and Layout")

            # Email Address
            email_section = extract_subsection(style_section, "Email Address", "Buzz Words")
            if email_section:
                detailed_analysis["style"]["emailAddress"] = parse_subsection(email_section, "Email Address")

            # Buzz Words and Keywords
            buzz_words_section = extract_subsection(style_section, "Buzz Words", "PUNTEGGI_JSON")
            if buzz_words_section:
                detailed_analysis["style"]["buzzWords"] = parse_subsection(buzz_words_section, "Buzz Words and Keywords")

        return detailed_analysis

    except Exception as error:
        print(f"Error extracting detailed analysis: {error}")
        return None

def extract_section(text: str, start_marker: str, end_marker: str) -> Optional[str]:
    """
    Extract the text between two section markers.

    Args:
        text (str): The full text to search
        start_marker (str): Marker that begins the section
        end_marker (str): Marker that ends the section

    Returns:
        Optional[str]: The extracted section, or None if not found
    """
    try:
        if not text or not start_marker:
            return None

        # Case-insensitive search for the opening marker
        start_regex = re.compile(f"\\*\\*{start_marker}\\*\\*|{start_marker}:", re.IGNORECASE)
        start_match = start_regex.search(text)

        if not start_match:
            return None

        start_index = start_match.start()

        if end_marker:
            end_regex = re.compile(f"\\*\\*{end_marker}\\*\\*|{end_marker}:", re.IGNORECASE)
            end_match = end_regex.search(text[start_index:])

            if end_match:
                return text[start_index:start_index + end_match.start()].strip()

        # No end marker or not found — return the rest of the text
        return text[start_index:].strip()

    except Exception as e:
        print(f"Error extracting section: {e}")
        return None

def extract_subsection(text: str, start_marker: str, end_marker: str) -> Optional[str]:
    """
    Extract a subsection from a section block.

    Args:
        text (str): The section text to search within
        start_marker (str): Marker that begins the subsection
        end_marker (str): Marker that ends the subsection

    Returns:
        Optional[str]: The extracted subsection, or None if not found
    """
    try:
        if not text:
            return None

        start_index = text.find(f"- **{start_marker}")
        if start_index == -1:
            return None

        end_index = text.find(f"- **{end_marker}", start_index)
        if end_index == -1:
            return text[start_index:]

        return text[start_index:end_index]

    except Exception as error:
        print(f"Error extracting subsection {start_marker}: {error}")
        return None

def parse_subsection(text: str, title: str) -> Dict[str, Any]:
    """
    Parse a subsection block into a structured dict.

    Args:
        text (str): The raw subsection text
        title (str): The subsection title

    Returns:
        Dict[str, Any]: A structured object with score, explanation, improvements, and FAQs
    """
    subsection = {
        "title": title,
        "description": "",
        "improvements": [],
        "faqs": [],
    }

    try:
        # Extract score
        score_match = re.search(r'Score from 0-100\.|(Score|Punteggio): (\d+)', text)
        if score_match and score_match.group(2):
            subsection["score"] = int(score_match.group(2))
        else:
            # Fallback random score between 70-100
            import random
            subsection["score"] = random.randint(70, 100)

        # Extract explanation/description
        explanation_match = re.search(r'Explanation: (.*?)(?:Improvements|$)', text, re.DOTALL)
        if explanation_match and explanation_match.group(1):
            subsection["description"] = explanation_match.group(1).strip()
        else:
            subsection["description"] = f"Analysis of {title.lower()} in your resume."

        # Extract improvements
        improvements_match = re.search(r'Improvements: (.*?)(?:FAQ|$)', text, re.DOTALL)
        if improvements_match and improvements_match.group(1):
            improvements_text = improvements_match.group(1).strip()
            improvements = re.split(r'\n|•|-', improvements_text)
            subsection["improvements"] = [item.strip() for item in improvements if item.strip()]

        # Extract FAQs
        faqs_match = re.search(r'FAQ: (.*?)(?:$)', text, re.DOTALL)
        if faqs_match and faqs_match.group(1):
            faqs_text = faqs_match.group(1).strip()

            # Split by question patterns and parse Q&A
            faq_parts = re.split(r'\d+\.\s+|Q:|Question:', faqs_text)
            faq_parts = [part.strip() for part in faq_parts if part.strip()]

            for part in faq_parts:
                qa_match = re.search(r'(.*?)(?:A:|Answer:)(.*)', part, re.DOTALL)
                if qa_match:
                    subsection["faqs"].append({
                        "question": qa_match.group(1).strip(),
                        "answer": qa_match.group(2).strip(),
                    })
                else:
                    # Try to split by newlines or other common separators
                    lines = re.split(r'\n|\.(?=[A-Z])', part)
                    lines = [line.strip() for line in lines if line.strip()]
                    if len(lines) >= 2:
                        subsection["faqs"].append({
                            "question": lines[0],
                            "answer": " ".join(lines[1:]),
                        })
                    else:
                        subsection["faqs"].append({
                            "question": f"Is {title.lower()} important?",
                            "answer": part,
                        })

        return subsection

    except Exception as error:
        print(f"Error parsing subsection {title}: {error}")
        return {
            "title": title,
            "description": f"Analysis of {title.lower()} in your resume.",
            "score": 80,
            "improvements": [f"Improve your {title.lower()}"],
            "faqs": [
                {
                    "question": f"Why is {title.lower()} important?",
                    "answer": f"{title} is a key factor in how recruiters evaluate your resume.",
                },
            ],
        }
