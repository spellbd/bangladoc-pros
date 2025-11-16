
# Security Policy for BanglaDoc Pro

## Our Commitment to Security

BanglaDoc Solutions is committed to ensuring the security of our users and their data. The BanglaDoc Pro add-in is designed with privacy and security as core principles.

## Security Practices

-   **Client-Side Processing**: The majority of the add-in's logic, including all interactions with your document's content, runs locally on your machine within the sandboxed environment provided by Microsoft Office.
-   **No Document Storage**: We **never** store or transmit your document content to our servers. Your documents remain on your device.
-   **Secure API Communication**: All communication with third-party services, such as the Google Gemini API, is performed over encrypted HTTPS channels.
-   **Least Privilege**: The add-in requests only the minimum necessary permissions (`ReadWriteDocument`) to perform its functions.
-   **No Hardcoded Secrets**: API keys and other secrets are not hardcoded in the application's source code. They are loaded from secure environment variables at build time.
-   **Content Security Policy (CSP)**: We implement a strict Content Security Policy to prevent cross-site scripting (XSS) and other injection attacks by limiting the sources from which content can be loaded.

## Vulnerability Reporting

We take security vulnerabilities very seriously. If you believe you have found a security vulnerability in BanglaDoc Pro, please report it to us immediately. We appreciate your efforts to disclose your findings responsibly.

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please send an email to:

**security@example-bangladoc.com** (Note: This is a placeholder email address).

Please include the following details in your report:

-   A description of the vulnerability and its potential impact.
-   A detailed, step-by-step guide on how to reproduce the vulnerability.
-   Any proof-of-concept code, screenshots, or screen recordings that could help us understand the issue.

We will acknowledge receipt of your vulnerability report within 48 hours and will work with you to understand and resolve the issue as quickly as possible. We commit to not taking any legal action against individuals who report vulnerabilities in good faith and in accordance with this policy.
