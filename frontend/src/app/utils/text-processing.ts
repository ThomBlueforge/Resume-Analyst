/**
 * Parses the JSON response from the resume analysis API
 * @param jsonText The JSON response text
 * @returns Parsed JSON object or null if parsing fails
 */
export function parseResumeAnalysis(jsonText: string | any) {
  try {
    // If it's already an object, return it
    if (typeof jsonText === 'object' && jsonText !== null) {
      return jsonText;
    }

    // If it's a string, try to parse it
    if (typeof jsonText === 'string') {
      return JSON.parse(jsonText);
    }

    // If it's neither an object nor a string, return null
    return null;
  } catch (e) {
    console.error("Error parsing JSON response:", e);
    return null;
  }
}

/**
 * Extracts a section from text based on start and end markers
 * This function now tries to get data from JSON first, then falls back to text extraction
 * @param text The full text to extract from (could be JSON string)
 * @param startMarker The marker indicating the start of the section
 * @param endMarker The marker indicating the end of the section
 * @returns The extracted section or null if not found
 */
export function extractSection(text: string | any, startMarker: string, endMarker: string): string | null {
  try {
    // First try to parse as JSON if it's a string
    const jsonData = typeof text === 'string' ? parseResumeAnalysis(text) : text;

    if (jsonData && typeof jsonData === 'object') {
      // Map common section markers to JSON paths
      const sectionPathMap: Record<string, string[]> = {
        "Candidate Summary": ["summary", "candidateSummary"],
        "Key Skills": ["summary", "keySkills"],
        "Experience Level": ["summary", "experienceLevel"],
        "Academic Background": ["summary", "academicBackground"],
        "Strengths": ["summary", "strengths"],
        "Areas for Improvement": ["summary", "areasForImprovement"],
        "Role Adaptability": ["summary", "roleAdaptability"],
        "CONTENT_ANALYSIS": ["detailedAnalysis", "content"],
        "FORMAT_ANALYSIS": ["detailedAnalysis", "format"],
        "RESUME_SECTIONS_ANALYSIS": ["detailedAnalysis", "resumeSections"],
        "SKILLS_ANALYSIS": ["detailedAnalysis", "skills"],
        "STYLE_ANALYSIS": ["detailedAnalysis", "style"],
      }

      // Try to get the section from JSON
      const path = sectionPathMap[startMarker];
      if (path) {
        let data = jsonData;
        for (const key of path) {
          if (data && data[key] !== undefined) {
            data = data[key];
          } else {
            data = null;
            break;
          }
        }

        if (data) {
          // If it's an array, join with newlines
          if (Array.isArray(data)) {
            return data.map(item => `- ${item}`).join("\n");
          }

          // If it's an object, stringify it
          if (typeof data === 'object' && data !== null) {
            return JSON.stringify(data, null, 2);
          }

          // Otherwise return as string
          return String(data);
        }
      }
    }

    // Fall back to original text extraction if JSON parsing fails or section not found
    if (!text || typeof text !== 'string' || !startMarker) return null;

    // Rest of the original text extraction logic
    // Try different patterns for section headers
    const patterns = [
      `\\*\\*${startMarker.replace(/\*/g, "\\*")}\\*\\*:`, // **Marker**:
      `\\*\\*${startMarker.replace(/\*/g, "\\*")}\\*\\*`, // **Marker**
      `${startMarker.replace(/\*/g, "\\*")}:`, // Marker:
      startMarker.replace(/\*/g, "\\*"), // Marker
    ]

    let startIndex = -1;
    let headerLength = 0;

    for (const pattern of patterns) {
      const regex = new RegExp(pattern, "i");
      const match = text.match(regex);
      if (match && match.index !== undefined) {
        startIndex = match.index;
        headerLength = match[0].length;
        break;
      }
    }

    if (startIndex === -1) return null;

    // Find the content start (after the marker)
    const contentStartIndex = text.indexOf("\n", startIndex + headerLength);
    const actualStartIndex = contentStartIndex !== -1 ? contentStartIndex + 1 : startIndex + headerLength;

    // If endMarker is provided, search for the end of the section
    if (endMarker) {
      for (const pattern of patterns.map((p) =>
        p.replace(startMarker.replace(/\*/g, "\\*"), endMarker.replace(/\*/g, "\\*")),
      )) {
        const regex = new RegExp(pattern, "i");
        const match = text.substring(actualStartIndex).match(regex);
        if (match && match.index !== undefined) {
          return text.substring(actualStartIndex, actualStartIndex + match.index).trim();
        }
      }

      // Try to find the next section marker if specific end marker not found
      const nextSectionMatch = text.substring(actualStartIndex).match(/\n\*\*|\n[A-Z][A-Za-z]+:/);
      if (nextSectionMatch && nextSectionMatch.index !== undefined) {
        return text.substring(actualStartIndex, actualStartIndex + nextSectionMatch.index).trim();
      }
    }

    // If no end marker found, return the rest of the text
    return text.substring(actualStartIndex).trim();
  } catch (e) {
    console.error("Error extracting section:", e);
    return null;
  }
}

/**
 * Extracts bullet points from a text section
 * @param text The text containing bullet points
 * @returns Array of bullet points
 */
export function extractBulletPoints(text: string | any): string[] {
  // If it's an array, return it formatted
  if (Array.isArray(text)) {
    return text;
  }

  // If it's not a string, return empty array
  if (typeof text !== 'string') return [];

  // If it's already an array in string form, try to parse it
  if (text && text.trim().startsWith("[") && text.trim().endsWith("]")) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {
      // Continue with normal extraction if parsing fails
    }
  }

  if (!text) return [];

  // Match bullet points that start with -, *, or •
  const bulletRegex = /(?:^|\n)\s*[-*•]\s*(.+?)(?=\n\s*[-*•]|\n\n|$)/gs;
  const matches = [...text.matchAll(bulletRegex)];

  if (matches.length === 0) {
    // If no bullet points found, try splitting by newlines
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  }

  return matches.map((match) => match[1].trim());
}

/**
 * Formats a section with bullet points for display
 * @param text The text to format
 * @returns Formatted text with proper bullet points
 */
export function formatSectionWithBullets(text: string): string {
  if (!text) return ""

  // If the text already contains bullet points, return as is
  if (text.includes("- ") || text.includes("• ")) {
    return text
  }

  // Otherwise, try to split by newlines and format as bullet points
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)

  if (lines.length <= 1) {
    return text
  }

  return lines.map((line) => `- ${line}`).join("\n")
}
