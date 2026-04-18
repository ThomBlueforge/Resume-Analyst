import anthropic
from typing import Dict, Any, Optional
from dotenv import load_dotenv
import os
import httpx

load_dotenv()


def generate_tailored_cv(cv_text: str, language: str = "english", job_description: str = None, target_position: str = None, api_key: str = None) -> Dict[str, Any]:
    """
    Generate a tailored resume from an existing CV and a job description.

    Args:
        cv_text (str): The original resume text
        language (str): Language for the output ('english', 'french', 'italian')
        job_description (str, optional): Target job description
        target_position (str, optional): Target job title
        api_key (str): Anthropic API key

    Returns:
        Dict[str, Any]: A dict containing the tailored resume and metadata
    """
    from cv_generator import get_cv_generation_prompt

    selected_prompt = get_cv_generation_prompt(language, job_description, target_position)

    try:
        ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY")
        if not ANTHROPIC_API_KEY:
            print("WARNING: ANTHROPIC_API_KEY not found in environment variables.")
            print("Make sure your .env file contains: ANTHROPIC_API_KEY=your_api_key")

        client = anthropic.Anthropic(
            api_key=ANTHROPIC_API_KEY,
            http_client=httpx.Client()
        )

        response = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=4000,
            messages=[
                {
                    "role": "user",
                    "content": f"{selected_prompt}\n\n{cv_text}"
                }
            ]
        )

        generated_cv = ""

        if hasattr(response, 'content') and isinstance(response.content, list):
            for content_block in response.content:
                if hasattr(content_block, 'text'):
                    generated_cv = content_block.text
                    break

        return {
            "original_cv": cv_text,
            "tailored_cv": generated_cv,
            "target_position": target_position,
            "language": language
        }

    except Exception as e:
        print(f"Error calling Anthropic API: {e}")
        return {
            "error": f"CV generation failed: {str(e)}",
            "original_cv": cv_text,
            "tailored_cv": "",
            "target_position": target_position,
            "language": language
        }
