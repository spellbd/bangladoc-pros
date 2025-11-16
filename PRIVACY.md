
# Privacy Policy for BanglaDoc Pro

**Last Updated:** [Current Date]

Thank you for using BanglaDoc Pro. This Privacy Policy explains how we handle your information when you use our Microsoft Word Add-in.

## 1. Data Collection and Usage

BanglaDoc Pro is designed with your privacy as a priority.

### Data We DO NOT Collect

-   We **do not** collect, store, or transmit any personally identifiable information (PII) such as your name, email address, or Microsoft account details.
-   We **do not** store your document content on any external servers. All document analysis happens either within your local Word application or through secure, anonymized API calls.

### Data We Process

-   **Document Content (Locally)**: The add-in reads the text of your active Word document to identify spelling and structural errors. This processing occurs entirely on your device.
-   **Anonymized API Requests (Online Mode)**: When in "Online Mode," snippets of text containing potential errors are sent to the Google Gemini API for analysis. These requests are anonymized and are not associated with you or your document.
-   **Learned Data (Locally)**: To improve your experience, the add-in stores the following information locally on your computer using your browser's IndexedDB storage:
    -   **Corrections**: When you correct a misspelled word, we store the original word and the corrected version to provide better offline suggestions in the future.
    -   **Ignored Words**: Words you choose to "Ignore" are saved so they are not flagged as errors again.

This locally stored data **never leaves your device** and is not transmitted to any server.

## 2. Data Storage and Security

All "Learned Data" is stored securely within your browser's sandboxed IndexedDB. This database is private to your user profile on your computer and cannot be accessed by other websites or applications.

## 3. User Control

You have full control over your locally stored data. You can clear all learned corrections and ignored words at any time from the **Settings** panel within the add-in.

## 4. Third-Party Services

-   **Google Gemini API**: Our online spell-checking feature uses Google's Gemini API. Your use of this feature is subject to Google's Privacy Policy. We only send isolated words or short text snippets required for the analysis.

## 5. Changes to This Privacy Policy

We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy within the add-in and updating the "Last Updated" date.

## 6. Contact Us

If you have any questions about this Privacy Policy, please contact us through the support channels listed in our [Support documentation](./SUPPORT.md).
