
# BanglaDoc Pro - Word Add-in

## Overview

**BanglaDoc Pro** is a powerful, production-grade Microsoft Word Add-in designed to enhance the quality of Bangla writing. It provides advanced spell checking and document structuring suggestions, leveraging both online AI capabilities and a robust offline learning engine. This add-in is built with a modern web stack (React, TypeScript, Vite, Tailwind CSS) and adheres to all Microsoft AppSource compliance policies.

## Features

-   **Intelligent Spell Checker**:
    -   **Online Mode**: Connects to the Gemini API for highly accurate, context-aware spelling suggestions.
    -   **Offline Mode**: Utilizes a local IndexedDB database that learns from your corrections to provide suggestions even without an internet connection.
    -   **Seamless Fallback**: Automatically switches between online and offline modes based on network availability.
-   **Document Structure Analysis**:
    -   Identifies formatting inconsistencies like double spacing, overly long paragraphs, and more.
    -   Provides one-click "Fix" actions to automatically correct structural issues.
-   **User-Friendly Interface**:
    -   A clean, accessible, and modern task pane built with React and Tailwind CSS.
    -   Clear presentation of errors and suggestions.
    -   Easy navigation between spelling, structure, and settings panels.
-   **AppSource Ready**:
    -   Built to meet all technical, security, and content requirements for publication on the Microsoft AppSource store.

## Prerequisites

-   [Node.js](https://nodejs.org/) (LTS version recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   A Microsoft 365 subscription that includes Office on the web or desktop.

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd bangladoc-pro-word-addin
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment variables:
    -   Copy the `.env.development` file to a new file named `.env.local`.
    -   Open `.env.local` and add your Gemini API key:
        ```
        VITE_GEMINI_API_KEY="your-actual-gemini-api-key"
        ```

## Development Mode

To run the add-in in development mode, which includes a local HTTPS server and hot-reloading:

```bash
npm run dev
```

This will start a Vite development server at `https://localhost:3000`.

### Sideloading the Add-in

To test the add-in in Microsoft Word, you need to "sideload" the manifest file.

#### Word on the Web

1.  Open Word in your browser (e.g., at [office.com](https://office.com)).
2.  Open a document.
3.  Go to **Insert > Add-ins**.
4.  In the Office Add-ins dialog, select **MY ADD-INS**, click **Manage My Add-ins**, and then **Upload My Add-in**.
5.  Browse to the project folder and select the `manifests/manifest.xml` file.
6.  Once uploaded, the "BanglaDoc Pro" group should appear on the "Home" tab of the ribbon. Click the "Check Document" button to open the task pane.

#### Word on Windows (Desktop)

1.  Create a network share folder (e.g., `C:\AddinManifests`).
2.  Copy the `manifests/manifest.xml` file into this folder.
3.  Open Word, go to **File > Options > Trust Center > Trust Center Settings...**.
4.  Select **Trusted Add-in Catalogs**.
5.  In the **Catalog Url** box, enter the path to your network share (e.g., `\\localhost\AddinManifests`) and click **Add catalog**.
6.  Select the **Show in Menu** checkbox and click **OK**.
7.  Now, go to **Insert > My Add-ins**. In the dialog, select **SHARED FOLDER**.
8.  Select "BanglaDoc Pro" to install it. The button will appear on the Home tab.

#### Word on macOS (Desktop)

1.  Copy the `manifests/manifest.xml` file to `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/`. If the `wef` folder does not exist, create it.
2.  Open Word, go to **Insert > My Add-ins**.
3.  The add-in should be available to select.

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This will compile the TypeScript and bundle the assets into the `dist` folder. You would then update the URLs in the `manifest.xml` to point to your production server hosting the contents of the `dist` folder.

## Offline Engine Deep Dive

The offline system is powered by IndexedDB, a browser database, managed via the `Dexie.js` library.

-   **Data Storage**:
    -   `corrections`: Stores mappings from a misspelled word to a user-selected correction. It also tracks the frequency (`count`) of each correction.
    -   `ignoredWords`: Stores a list of words that the user has marked as "Ignore".
-   **Learning Algorithm**: When a user accepts a suggestion, the `(original, corrected)` pair is stored. If the pair already exists, its `count` is incremented. This simple frequency-based learning helps prioritize the most common corrections.
-   **Online/Offline Switching**: The app uses `navigator.onLine` to detect the network status.
    -   When **online**, it primarily uses the Gemini API but supplements its suggestions with learned offline corrections.
    -   When **offline**, it relies exclusively on the data stored in IndexedDB to provide suggestions.

## Testing Guide

To run the comprehensive test suite:

```bash
npm run test
```

This will execute both unit tests (for logic and services) and integration tests (for React components) using Vitest and React Testing Library. The tests include mocks for the Office.js API, Gemini API, and IndexedDB to ensure reliable and isolated testing without external dependencies.

## License

This project is licensed under the MIT License. See the [TERMS.md](./TERMS.md) file for details.
