def get_prompt_template(language, analysis_type):
    """
    Generates a compact JSON-focused prompt template for resume analysis.

    Args:
        language (str): Language of the prompt ('english', 'french', 'italian')
        analysis_type (str): Type of analysis ('general', 'technical', 'executive')

    Returns:
        str: The formatted prompt for resume analysis
    """

    base_template = f"""
    Analyze the following resume and provide a detailed assessment in JSON format.

    Your response MUST be valid JSON with the following structure:

    {{
      "summary": {{
        "candidateSummary": "Brief overview of professional background",
        "keySkills": ["Skill 1", "Skill 2", "Skill 3"],
        "experienceLevel": "Description of career level and progression",
        "academicBackground": "Summary of education and qualifications",
        "strengths": ["Strength 1", "Strength 2", "Strength 3", "Strength 4", "Strength 5"],
        "areasForImprovement": ["Area 1", "Area 2", "Area 3", "Area 4", "Area 5"],
        "roleAdaptability": "Description of suitable positions and career paths"
      }},
      "detailedAnalysis": {{
        "content": {{
          "readability": {{
            "score": 85,
            "explanation": "Brief explanation of readability assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about readability?", "answer": "Answer to the question" }}
            ]
          }},
          "impact": {{
            "score": 75,
            "explanation": "Brief explanation of impact assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about impact?", "answer": "Answer to the question" }}
            ]
          }},
          "repetition": {{
            "score": 90,
            "explanation": "Brief explanation of repetition assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about repetition?", "answer": "Answer to the question" }}
            ]
          }},
          "spelling": {{
            "score": 95,
            "explanation": "Brief explanation of spelling assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about spelling?", "answer": "Answer to the question" }}
            ]
          }}
        }},
        "format": {{
          "fileSize": {{
            "score": 90,
            "explanation": "Brief explanation of file size assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about file size?", "answer": "Answer to the question" }}
            ]
          }},
          "documentLength": {{
            "score": 85,
            "explanation": "Brief explanation of document length assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about document length?", "answer": "Answer to the question" }}
            ]
          }},
          "sentencesLength": {{
            "score": 80,
            "explanation": "Brief explanation of sentences length assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about sentence length?", "answer": "Answer to the question" }}
            ]
          }}
        }},
        "resumeSections": {{
          "contactInformation": {{
            "score": 90,
            "explanation": "Brief explanation of contact information assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about contact information?", "answer": "Answer to the question" }}
            ]
          }},
          "mandatorySections": {{
            "score": 85,
            "explanation": "Brief explanation of mandatory sections assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about mandatory sections?", "answer": "Answer to the question" }}
            ]
          }},
          "personality": {{
            "score": 75,
            "explanation": "Brief explanation of personality assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about personality in resumes?", "answer": "Answer to the question" }}
            ]
          }}
        }},
        "skills": {{
          "hardSkills": {{
            "score": 85,
            "explanation": "Brief explanation of hard skills assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about hard skills?", "answer": "Answer to the question" }}
            ]
          }},
          "softSkills": {{
            "score": 80,
            "explanation": "Brief explanation of soft skills assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about soft skills?", "answer": "Answer to the question" }}
            ]
          }}
        }},
        "style": {{
          "design": {{
            "score": 80,
            "explanation": "Brief explanation of design assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about resume design?", "answer": "Answer to the question" }}
            ]
          }},
          "emailAddress": {{
            "score": 90,
            "explanation": "Brief explanation of email address assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about professional email?", "answer": "Answer to the question" }}
            ]
          }},
          "buzzWords": {{
            "score": 75,
            "explanation": "Brief explanation of buzzwords assessment",
            "improvements": ["Improvement 1", "Improvement 2"],
            "faq": [
              {{ "question": "Common question about keywords?", "answer": "Answer to the question" }}
            ]
          }}
        }}
      }},
      "overallScores": {{
        "total": 82,
        "content": 85,
        "format": 80,
        "resumeSections": 83,
        "skills": 82,
        "style": 80
      }}
    }}

    IMPORTANT: Your response must be ONLY valid JSON with no additional text, explanations, or markdown formatting.

    Resume text:
    """

    # Inject a language-specific opening line so the model responds in the right language
    if language == "french":
        base_template = base_template.replace(
            "Your response MUST be valid JSON",
            "Votre r\u00e9ponse DOIT \u00eatre un JSON valide"
        )
    elif language == "italian":
        base_template = base_template.replace(
            "Your response MUST be valid JSON",
            "La tua risposta DEVE essere un JSON valido"
        )

    # analysis_type ('technical', 'executive') currently uses the same JSON schema;
    # extend here if type-specific fields are needed in the future.
    _ = analysis_type

    return base_template
