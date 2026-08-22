import { ReviewResult, Language } from '../types';

export interface ReviewRequestPayload {
  code: string;
  language: Language | string;
  focus?: string;
}

export async function submitCodeReview(payload: ReviewRequestPayload): Promise<ReviewResult> {
  const response = await fetch('/api/review', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage = 'Failed to analyze code. Please try again.';
    try {
      const errorData = await response.json();
      if (errorData.error) {
        let errStr = String(errorData.error);
        if (errStr.includes('{')) {
          try {
            const parsed = JSON.parse(errStr);
            if (parsed?.error?.message) {
              errStr = parsed.error.message;
            } else if (parsed?.message) {
              errStr = parsed.message;
            }
          } catch {
            // ignore
          }
        }
        errorMessage = errStr;
      }
    } catch {
      errorMessage = `Server error (${response.status}): ${response.statusText}`;
    }
    throw new Error(errorMessage);
  }

  const data: ReviewResult = await response.json();
  return data;
}

export async function checkServerHealth(): Promise<{ status: string; aiConfigured: boolean }> {
  try {
    const res = await fetch('/api/health');
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // ignore
  }
  return { status: 'unknown', aiConfigured: false };
}
