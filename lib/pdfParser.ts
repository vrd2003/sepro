import type { InternshipFormData } from '@/types';

/**
 * Extracts raw text from a PDF file using pdf.js (client-side, no backend needed).
 */
export async function extractTextFromPDF(file: File): Promise<string> {
    // Dynamically import pdf.js to keep it client-only
    const pdfjsLib = await import('pdfjs-dist');

    // Point worker to the bundled worker (served as static asset)
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items
            .map((item) => ('str' in item ? item.str : ''))
            .join(' ');
        fullText += pageText + '\n';
    }

    return fullText;
}

/**
 * Parses extracted offer-letter text into InternshipFormData fields.
 * Uses regex heuristics to find common patterns in offer letters.
 */
export function parseOfferLetter(text: string): Partial<InternshipFormData> {
    const t = text;

    // ── Company Name ──────────────────────────────────────────────────────────
    const companyPatterns = [
        /(?:from|by|at|company[:\s]+|employer[:\s]+|organization[:\s]+)([A-Z][A-Za-z0-9\s&.,'-]{2,50}?)(?:\n|,|\.|Ltd|Pvt|Inc|LLC|Corp)/i,
        /([A-Z][A-Za-z0-9\s&'-]{2,40}(?:Ltd|Pvt\.\s*Ltd|Inc|LLC|Corp|Technologies|Solutions|Services|Systems)\b)/,
        /Dear\s+(?:Candidate|Applicant),?\s*[\n\r]+(?:.*?[\n\r]+){0,3}([A-Z][A-Za-z0-9\s&'-]{3,40}(?:Ltd|Pvt|Inc|LLC|Corp|Tech|Solutions))/i,
    ];
    let companyName = '';
    for (const p of companyPatterns) {
        const m = t.match(p);
        if (m?.[1]) { companyName = m[1].trim(); break; }
    }

    // ── Email ──────────────────────────────────────────────────────────────────
    const emailMatch = t.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
    const email = emailMatch?.[0] ?? '';

    // ── Salary / Stipend ───────────────────────────────────────────────────────
    const salaryPatterns = [
        /(?:stipend|salary|compensation|remuneration|pay)[^₹$\d]{0,20}(?:of\s+)?[₹$]?\s*([\d,]+(?:\.\d+)?)\s*(?:per\s+month|\/month|p\.?m\.?|monthly)?/i,
        /[₹$]\s*([\d,]+(?:\.\d+)?)\s*(?:per\s+month|\/month|p\.?m\.?|monthly)/i,
        /(?:INR|Rs\.?)\s*([\d,]+(?:\.\d+)?)\s*(?:per\s+month|\/month|p\.?m\.?|monthly)?/i,
    ];
    let salary = '';
    for (const p of salaryPatterns) {
        const m = t.match(p);
        if (m?.[1]) { salary = m[1].replace(/,/g, ''); break; }
    }

    // ── Duration ──────────────────────────────────────────────────────────────
    const durationPatterns = [
        /(?:duration|period|tenure|internship\s+period)[^\d]{0,20}(\d+)\s*(?:month|months|week|weeks)/i,
        /(\d+)[- ](?:month|months)\s+(?:internship|program|programme)/i,
        /(?:from|starting)\s+\w+\s+\d+,?\s+\d{4}\s+to\s+\w+\s+\d+,?\s+\d{4}/i,
    ];
    let duration = '';
    for (const p of durationPatterns) {
        const m = t.match(p);
        if (m?.[1]) { duration = m[1]; break; }
    }
    // Try to compute months from date range if explicit duration not found
    if (!duration) {
        const dateRange = t.match(
            /(?:from|starting)[:\s]+(\w+\s+\d{4})\s+(?:to|until|till)[:\s]+(\w+\s+\d{4})/i
        );
        if (dateRange?.[1] && dateRange?.[2]) {
            const start = new Date(dateRange[1]);
            const end = new Date(dateRange[2]);
            if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
                const months = Math.round(
                    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30)
                );
                if (months > 0) duration = String(months);
            }
        }
    }

    // ── Location / Work Mode ───────────────────────────────────────────────────
    const locationPatterns = [
        /(?:location|based\s+(?:in|at|out\s+of)|office\s+(?:in|at)|site)[:\s]+([A-Za-z\s,]+?)(?:\n|\.|\d)/i,
        /(?:work\s+from\s+home|remote|wfh|hybrid|on-?site|in-?person)/i,
        /([A-Z][a-z]+(?:,\s*[A-Z]{2})?)\s*(?:office|campus|headquarters|HQ)/i,
    ];
    let location = '';
    for (const p of locationPatterns) {
        const m = t.match(p);
        if (m?.[1]) { location = m[1].trim(); break; }
        if (m?.[0] && !m?.[1]) { location = m[0].trim(); break; }
    }

    // ── Description / Role ────────────────────────────────────────────────────
    const descPatterns = [
        /(?:role|position|designation|title)[:\s]+([A-Za-z\s]+?)[\n\r.]/i,
        /(?:you\s+will\s+be\s+working\s+as\s+(?:a|an)\s+)([A-Za-z\s]+?)[\n\r.]/i,
        /(?:job\s+title|internship\s+role)[:\s]+([A-Za-z\s]+?)[\n\r.]/i,
    ];
    let roleLine = '';
    for (const p of descPatterns) {
        const m = t.match(p);
        if (m?.[1]) { roleLine = m[1].trim(); break; }
    }

    // Build a meaningful description from extracted signals
    const descParts: string[] = [];
    if (roleLine) descParts.push(`Role: ${roleLine}.`);
    if (companyName) descParts.push(`Offered by ${companyName}.`);
    if (salary) descParts.push(`Monthly stipend: ₹${salary}.`);
    if (duration) descParts.push(`Duration: ${duration} months.`);
    if (location) descParts.push(`Location: ${location}.`);
    // Fallback: grab first 3 sentences that look descriptive
    if (descParts.length < 2) {
        const sentences = t
            .replace(/\s+/g, ' ')
            .split(/(?<=[.!?])\s+/)
            .filter((s) => s.length > 40 && s.length < 300)
            .slice(0, 3);
        if (sentences.length) descParts.push(...sentences);
    }
    const description = descParts.slice(0, 5).join(' ');

    return {
        companyName: companyName || '',
        email: email || '',
        salary: salary || '',
        duration: duration || '',
        location: location || '',
        description: description || '',
    };
}
