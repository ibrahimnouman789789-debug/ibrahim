import fs from "fs";
import path from "path";

// Define TypeScript interfaces for our database records
export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  submittedAt: string;
}

export interface InquirySubmission {
  id: string;
  name: string;
  email: string;
  description: string;
  budgetRange: string;
  timeline: string;
  fileName?: string;
  additionalRequirements?: string;
  submittedAt: string;
}

export interface NewsletterSignup {
  id: string;
  email: string;
  subscribedAt: string;
}

// Database schema
interface DatabaseSchema {
  contacts: ContactSubmission[];
  inquiries: InquirySubmission[];
  newsletter: NewsletterSignup[];
}

const DB_FILE_PATH = path.join(process.cwd(), "data", "db.json");

// Helper to ensure data directory and database file exist
function initDb(): DatabaseSchema {
  const defaultData: DatabaseSchema = {
    contacts: [],
    inquiries: [],
    newsletter: []
  };

  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE_PATH)) {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }

    const fileContent = fs.readFileSync(DB_FILE_PATH, "utf-8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Database initialization failed, using in-memory fallback:", error);
    return defaultData;
  }
}

// Write data helper
function saveDb(data: DatabaseSchema) {
  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write to database file:", error);
  }
}

// Export database interface functions
export const db = {
  // Save a general contact submission
  saveContact: async (submission: Omit<ContactSubmission, "id" | "submittedAt">): Promise<ContactSubmission> => {
    const data = initDb();
    const newSubmission: ContactSubmission = {
      ...submission,
      id: Math.random().toString(36).substring(2, 9),
      submittedAt: new Date().toISOString()
    };
    data.contacts.push(newSubmission);
    saveDb(data);
    return newSubmission;
  },

  // Save a multi-step project inquiry
  saveInquiry: async (submission: Omit<InquirySubmission, "id" | "submittedAt">): Promise<InquirySubmission> => {
    const data = initDb();
    const newSubmission: InquirySubmission = {
      ...submission,
      id: Math.random().toString(36).substring(2, 9),
      submittedAt: new Date().toISOString()
    };
    data.inquiries.push(newSubmission);
    saveDb(data);
    return newSubmission;
  },

  // Save a newsletter subscription
  saveNewsletter: async (email: string): Promise<NewsletterSignup | null> => {
    const data = initDb();
    
    // Avoid duplicates
    if (data.newsletter.some(sub => sub.email.toLowerCase() === email.toLowerCase())) {
      return null;
    }

    const newSignup: NewsletterSignup = {
      id: Math.random().toString(36).substring(2, 9),
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString()
    };
    data.newsletter.push(newSignup);
    saveDb(data);
    return newSignup;
  },

  // Retrieve all records for validation/reporting
  getContacts: async (): Promise<ContactSubmission[]> => {
    const data = initDb();
    return data.contacts;
  },

  getInquiries: async (): Promise<InquirySubmission[]> => {
    const data = initDb();
    return data.inquiries;
  },

  getNewsletter: async (): Promise<NewsletterSignup[]> => {
    const data = initDb();
    return data.newsletter;
  }
};
