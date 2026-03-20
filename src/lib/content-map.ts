import { Phase } from "./types";

export const ROLES = [
  { value: "veterinarian", label: "Veterinarian (DVM)" },
  { value: "vet-technician", label: "Vet Technician" },
  { value: "receptionist", label: "Receptionist / Front Desk" },
  { value: "practice-manager", label: "Practice Manager" },
  { value: "inventory-manager", label: "Inventory Manager" },
] as const;

export type RoleValue = (typeof ROLES)[number]["value"];

export const PHASES: Phase[] = [
  {
    id: 0,
    title: "Getting Started",
    description: "Welcome to Digitail! Set up your account, explore the dashboard, and learn the basics of navigating the platform.",
    modules: [
      {
        id: "your-profile-account",
        title: "Your Profile & Account",
        lessons: [
          {
            articleId: "5045791",
            title: "Change your Password",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5993101",
            title: "Two-factor authentication with TypingDNA",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5043043",
            title: "Customize your Profile",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5043046",
            title: "Set your Schedule",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4968038",
            title: "Add your Signature or Stamp",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "platform-navigation",
        title: "Platform Navigation",
        lessons: [
          {
            articleId: "11501972",
            title: "Overview of the My Dashboard Page",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "6228300",
            title: "Overview of the Notification Center",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "12478217",
            title: "Setting Personal Notification Preferences",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "13575497",
            title: "Quick Search: Navigate Digitail in Seconds [Beta]",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "13844688",
            title: "Time Clock (Beta)",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "onboarding-support",
        title: "Onboarding & Support",
        lessons: [
          {
            articleId: "5142146",
            title: "How to Contact Support",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "12305577",
            title: "Placement rationale of the support chat icon",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
    ],
  },
  {
    id: 1,
    title: "Before the Patient Arrives: Scheduling",
    description: "Master scheduling, calendar management, client creation, and online bookings before patients arrive.",
    modules: [
      {
        id: "calendar-appointments",
        title: "Calendar & Appointments",
        lessons: [
          {
            articleId: "5796951",
            title: "New Calendar Update",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991707",
            title: "Overview of the Calendar",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991674",
            title: "Add an appointment",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991679",
            title: "Add a quick appointment",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991677",
            title: "Reschedule an appointment",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991678",
            title: "Cancel an appointment",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6235317",
            title: "Mark an appointment as no-show",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12621926",
            title: "Calendar search: Next available slot (NAS)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4968027",
            title: "Appointments sync with Google Calendar",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13376724",
            title: "Recommended Visits: How to Add, Assign, and Schedule",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "client-patient-creation-from-calendar",
        title: "Client & Patient Creation from Calendar",
        lessons: [
          {
            articleId: "13002393",
            title: "Add a new client and/or patient from the calendar",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991641",
            title: "Add a new Client / Patient",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6228135",
            title: "Quick Search for Patients, Clients, or Contact Persons",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "online-bookings",
        title: "Online Bookings",
        lessons: [
          {
            articleId: "12305660",
            title: "Customize appointment visibility & display order (Online Booking)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991728",
            title: "Review Appointment Requests",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10126102",
            title: "Booking Online Appointments for multiple pets",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10515705",
            title: "Collecting Deposits for Appointments",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10137720",
            title: "How to fill in Forms and Select Services When Booking an Appointment Online",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "tasks",
        title: "Tasks",
        lessons: [
          {
            articleId: "5188197",
            title: "Add and manage tasks",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "import-historical-records",
        title: "Import & Historical Records",
        lessons: [
          {
            articleId: "5007814",
            title: "Import Clients & Patients",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6268633",
            title: "Add Historical / External Medications",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "The Patient Arrives: Check-in & Client Management",
    description: "Handle patient check-in, client registration, and data management when patients arrive at the clinic.",
    modules: [
      {
        id: "client-patient-registration",
        title: "Client & Patient Registration",
        lessons: [
          {
            articleId: "4991649",
            title: "Add new Patients to the same Client",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991646",
            title: "Edit Client Information",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991668",
            title: "Edit Patient Information",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991660",
            title: "Client Profile Overview",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991658",
            title: "Patient Health Card Overview",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5998626",
            title: "Patient Timeline Overview",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9392377",
            title: "Primary and Secondary Owners (co-owners)",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6449806",
            title: "Preview / Download Patient's Preventive History",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9398630",
            title: "Email is taken, but I can't find the client",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9004855",
            title: "PetLink Microchip Integration",
            roles: {
              "veterinarian": null,
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "client-patient-data-management",
        title: "Client & Patient Data Management",
        lessons: [
          {
            articleId: "4991645",
            title: "Archive Patients",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991648",
            title: "Change Patient's Owner",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9362282",
            title: "Merge Clients or Patients",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5387337",
            title: "Changelog for Client Information",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5387319",
            title: "Track Changes of Patient Information",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "intake-process",
        title: "Intake Process",
        lessons: [
          {
            articleId: "5327158",
            title: "Request Signatures Electronically",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8409582",
            title: "Tails AI Patient Intake",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "flowboard-whiteboard",
        title: "Flowboard & Whiteboard",
        lessons: [
          {
            articleId: "5815348",
            title: "The Flowboard",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8500136",
            title: "The Whiteboard",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "8246756",
            title: "Bulk actions to Download/Email Documents from Flowboard",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "The Visit: Clinical Workflow",
    description: "Streamline clinical processes — SOAP records, documentation, labs, charts, treatment plans, and more.",
    modules: [
      {
        id: "soap-records",
        title: "SOAP Records",
        lessons: [
          {
            articleId: "10029284",
            title: "Adding Products/Services to a Record/Counter Sale",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4992617",
            title: "Billing section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5021820",
            title: "Record overview",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5042635",
            title: "Record Statuses: Draft, Open, Closed",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5042689",
            title: "Autosave records",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5028175",
            title: "Record summary",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5025954",
            title: "Overview of the Subjective section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5025986",
            title: "Overview the Objective section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5026193",
            title: "Overview of the Assessment section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5026209",
            title: "Overview of the Plan section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4992617",
            title: "Billing section",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5669495",
            title: "Add comments / notes & user mentions",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5028132",
            title: "Share records with others",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "4992718",
            title: "Share the record summary",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12045378",
            title: "How to write in a product or service",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "clinical-documentation",
        title: "Clinical Documentation",
        lessons: [
          {
            articleId: "11184090",
            title: "Generate Discharge Notes",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "5063101",
            title: "Generate Prescriptions and Refills",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305748",
            title: "How can I access and manage historical medication records?",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305796",
            title: "Manage and update pet vaccination records",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "8105721",
            title: "Create and Share Certificates",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9820459",
            title: "Manage prescriptions through Vetsource",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "10323086",
            title: "Manage prescriptions through Vetcove",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9912472",
            title: "How to add a Rabies Tag to the patient's visit or profile?",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "clinical-charts",
        title: "Clinical Charts",
        lessons: [
          {
            articleId: "9250964",
            title: "Manage and Create Body Maps",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "8428361",
            title: "Create a Dental Chart",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "11021899",
            title: "Create an Anesthesia Chart",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "11972206",
            title: "Sync monitoring charts from Digicare to Digitail",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "treatment-plans",
        title: "Treatment Plans",
        lessons: [
          {
            articleId: "5327262",
            title: "Create, Sync and E-Sign a Treatment Plan",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305622",
            title: "What is the difference between treatment plans and treatments, and how to create one?",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "labs-diagnostics",
        title: "Labs & Diagnostics",
        lessons: [
          {
            articleId: "9006025",
            title: "Order Microvet Lab tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "6162137",
            title: "Order Zoetis Lab tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "8556454",
            title: "Order Heska Lab tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "7438052",
            title: "Order Sound SmartPACS",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "7036467",
            title: "Order Ellie Diagnostics tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "6916971",
            title: "Order IDEXX Web PACS",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "6162117",
            title: "Order Antech Lab tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "6161999",
            title: "Order IDEXX Lab tests",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "13703750",
            title: "VetSnap Integration",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
        ],
      },
      {
        id: "ai-dictation",
        title: "AI Dictation",
        lessons: [
          {
            articleId: "8684084",
            title: "Tails AI Dictation",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "8656757",
            title: "Tails AI Dictation for Quick SOAPs",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "11628025",
            title: "Customize Tails AI Dictation for Quick SOAPs",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10718415",
            title: "How to Customize Training Data in Tails Quick SOAP Classic",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10655624",
            title: "Sync Your Tails VIP SOAP Notes to Digitail PIMS",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "10027948",
            title: "Tails AI Assistant – SOAP Verification",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Check-out & Billing",
    description: "Handle invoicing, payments, discounts, refunds, and end-of-day accounting.",
    modules: [
      {
        id: "invoicing-basics",
        title: "Invoicing Basics",
        lessons: [
          {
            articleId: "5817384",
            title: "Sale / Invoice Statuses",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5030853",
            title: "Generate and Share Invoices",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5631964",
            title: "Generate a Consolidated Invoice",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6455157",
            title: "Price Checker",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13844358",
            title: "Preselling Products not in stock (Coming Soon)",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "payments",
        title: "Payments",
        lessons: [
          {
            articleId: "5042095",
            title: "Record Payments",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8587363",
            title: "Scan QR to Pay Invoices",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12016993",
            title: "Prevent Duplicate Transactions (Payments/Refunds)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10130871",
            title: "Charge using CareCredit",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9215231",
            title: "Preview/Share Payment & Refund Receipts",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4954756",
            title: "Charge using VetPay",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9026589",
            title: "Charge using Digitail Secure Payments (DSP)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9969153",
            title: "Tails AI Assistant – Voice to Invoice",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "accounting-eod",
        title: "Accounting & EOD",
        lessons: [
          {
            articleId: "12764480",
            title: "Understanding Open Invoice Accounting",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10454986",
            title: "How to Write Off Bad Debt",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6464837",
            title: "How to Generate a Client Statement",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6460239",
            title: "Keep track of Client Balances",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5042251",
            title: "Payments Reports – End of Day",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9293395",
            title: "DSP - End-of-day reporting",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13550917",
            title: "End of Day (EOD) Management & Reconciliation (Beta)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "discounts-credits",
        title: "Discounts & Credits",
        lessons: [
          {
            articleId: "10471083",
            title: "How are Discounts Applied to a Sale?",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5029464",
            title: "Apply Discounts to a Record/Counter Sale",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9612986",
            title: "Issuing and Voiding Credit Notes",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9863649",
            title: "Why does the client have a credit balance?",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "refunds-returns",
        title: "Refunds & Returns",
        lessons: [
          {
            articleId: "5745101",
            title: "Refund a Payment",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6627453",
            title: "Returning Products & Refunding Product Payments",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10304420",
            title: "Crediting Services",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305772",
            title: "Perform a reversal refund and use client credit to close a balance",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305782",
            title: "Payment reversals and refunds managed between Digitail and Stripe",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305566",
            title: "How do I handle refund limitations when processing credit notes with payment terminals",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Client Communication & Pet Portal",
    description: "Communicate with clients via messaging, the pet portal, wellness plans, VoIP, and telemedicine.",
    modules: [
      {
        id: "pet-portal",
        title: "Pet Portal",
        lessons: [
          {
            articleId: "12016991",
            title: "Manage appointment cancellations/rescheduling in the app",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5050540",
            title: "Discover the Pet Parent App",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5050613",
            title: "How the Portal is integrated with the PIMS",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5050650",
            title: "Invite Clients to the App",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5050594",
            title: "Download & Access the Pet Parent App",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5007822",
            title: "The Patient Profile in the App",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9938103",
            title: "Document sharing in the app",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9937823",
            title: "Chat with the clinic",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5051724",
            title: "Requesting an Appointment through the Pet Portal",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5051748",
            title: "Manage an Appointment through the App",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12016991",
            title: "Manage appointment cancellations/rescheduling in the app",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9797807",
            title: "How to remove a pet from Digitail mobile app?",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10118505",
            title: "Reset Your Digitail Pet Parent App Password",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305756",
            title: "How update pet information in the Digitail app",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "12601847",
            title: "How to Use the Digitail Pet Parent App to Manage Your Pet's Care",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "client-messaging",
        title: "Client Messaging",
        lessons: [
          {
            articleId: "6359650",
            title: "Chat with Clients",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6635947",
            title: "Search Chat conversations & messages",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4992879",
            title: "Send a Direct Message to a Client",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6836023",
            title: "Schedule Chat messages",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6590185",
            title: "Assign users to Chat conversations",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6538283",
            title: "Add Client Comms - Phone Logs or Other Interactions",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6765456",
            title: "Centralize all Client Notifications & Communication",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8406749",
            title: "2-Way SMS",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4955054",
            title: "All Communication Tools in one place",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9453562",
            title: "Tails AI Dictation – Summarize Your Phone Logs",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "telemedicine",
        title: "Telemedicine",
        lessons: [
          {
            articleId: "6360013",
            title: "Telemedicine & Telehealth Services",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5901122",
            title: "Telemedicine Appointments",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "voip-phone",
        title: "VoIP & Phone",
        lessons: [
          {
            articleId: "13179499",
            title: "Make VoIP calls from within Digitail [Closed Beta]",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9755681",
            title: "VoIP integration with Fetchit",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6929218",
            title: "VoIP integration with Kontak",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305606",
            title: "Integrate clinic phone system + enable SMS texting",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12035308",
            title: "Connect Digitail with Dodo to sync client calls",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "advanced-communication",
        title: "Advanced Communication",
        lessons: [
          {
            articleId: "9776718",
            title: "ReviewTrackers Integration",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11092747",
            title: "ReviewTree integration",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11196367",
            title: "Get started with the myBalto integration",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "automation-reminders",
        title: "Automation & Reminders",
        lessons: [
          {
            articleId: "12305618",
            title: "Notify users about upcoming vaccinations & preventative care",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6954125",
            title: "Coupon and Rebate automation with Greenline",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9571921",
            title: "Tails AI Assistant – Automate Client Communication",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9859250",
            title: "Tails AI Assistant – Chat Automation",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "wellness-plans",
        title: "Wellness Plans",
        lessons: [
          {
            articleId: "12377209",
            title: "Wellness Plans in Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11066834",
            title: "Assign a Plan to a Patient",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11066852",
            title: "Activate Benefits for Enrolled pets",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "11600060",
            title: "Benefit usage tracking",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11066899",
            title: "Wellness payments issues, collections, retries and refunds",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Inventory & Stock",
    description: "Manage products, stock levels, purchase orders, suppliers, and inventory integrations.",
    modules: [
      {
        id: "stock-alerts",
        title: "Stock Alerts",
        lessons: [
          {
            articleId: "4992569",
            title: "Manage Stock Alerts",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "stock-management-basics",
        title: "Stock Management Basics",
        lessons: [
          {
            articleId: "12165540",
            title: "Stock Page Overview",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5055380",
            title: "Add and Manage Products",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5046093",
            title: "Adjust Stock Quantities",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "6686930",
            title: "Edit Product Expiration Dates and Batch (Lot) numbers",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5055432",
            title: "Import Products",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "12305789",
            title: "Troubleshoot missing inventory items",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "13305113",
            title: "New Update Stock (Beta): Adjusting Stock Levels in Bulk",
            roles: {
              "veterinarian": null,
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "pricing-margins",
        title: "Pricing & Margins",
        lessons: [
          {
            articleId: "5462695",
            title: "Adjust Product Prices",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "10458077",
            title: "Minimum Pricing & Volume Discounting",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "13906225",
            title: "Auto-Increase & Override Sale Price on Purchase Orders (Beta)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "purchase-orders-suppliers",
        title: "Purchase Orders & Suppliers",
        lessons: [
          {
            articleId: "9466966",
            title: "Add a new Supplier",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "9448011",
            title: "Purchase Orders List",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5046117",
            title: "Purchase Orders - Add Products to Stock",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5046301",
            title: "Overview of the Shopping List",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "12646366",
            title: "The recommended stock ordering workflow",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "inventory-integrations",
        title: "Inventory Integrations",
        lessons: [
          {
            articleId: "5060499",
            title: "Shop every supplier at once with Vetcove",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "11895529",
            title: "Link products & order from CDMV through Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "9479593",
            title: "Easier inventory with Inventory Ally",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "5046070",
            title: "Barcode Scanner Integration",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "6704933",
            title: "Maximize safety & efficiency with Cubex",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Reporting & Analytics",
    description: "Generate financial, operational, clinical, and stock reports to analyze practice performance.",
    modules: [
      {
        id: "operational-reports",
        title: "Operational Reports",
        lessons: [
          {
            articleId: "10173445",
            title: "Appointments Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5992702",
            title: "Track the Appointment Source",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10019453",
            title: "Track Public Calendar Conversions",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9853697",
            title: "Summarized Production Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9853862",
            title: "Detailed Production Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8021225",
            title: "Reminder Protocols Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10173445",
            title: "Appointments Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8021294",
            title: "Visits Report",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10720888",
            title: "Flowboard Report (Overview)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11019867",
            title: "Client Report (Overview)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12304986",
            title: "Client Emails Export",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11419970",
            title: "Clinic Performance Metrics Dashboard",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13844715",
            title: "Timesheet Report (Beta)",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
        ],
      },
      {
        id: "financial-reports",
        title: "Financial Reports",
        lessons: [
          {
            articleId: "5042127",
            title: "Sales Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9892527",
            title: "Sales Report vs Payments Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10458106",
            title: "Sales Analysis Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "9992219",
            title: "Credit Balance Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8030998",
            title: "Accounts Receivable Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10449938",
            title: "Historical AR Total (How-to)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9853412",
            title: "Discounts Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11047908",
            title: "Staff Commissions (Sales-Based)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11067026",
            title: "Wellness Plans Reporting and Insights",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "stock-reports",
        title: "Stock Reports",
        lessons: [
          {
            articleId: "7926467",
            title: "Product Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "9286893",
            title: "Stock Movement Report",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "clinical-reports",
        title: "Clinical Reports",
        lessons: [
          {
            articleId: "9286841",
            title: "Vaccination Report",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8028537",
            title: "Lab Tests Report",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5063097",
            title: "Controlled Substances Report",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
        ],
      },
      {
        id: "advanced-analytics",
        title: "Advanced Analytics",
        lessons: [
          {
            articleId: "12060480",
            title: "AAHA Codes",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10183109",
            title: "Power BI Reports in Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13700954",
            title: "Using Digitail Redshift for Advanced Reporting & Analytics",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Platform Setup & Administration",
    description: "Configure clinic settings, schedules, services, templates, users, security, integrations, and more.",
    modules: [
      {
        id: "clinic-schedule-setup",
        title: "Clinic Schedule Setup",
        lessons: [
          {
            articleId: "4991690",
            title: "Set up the clinic's schedule",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8774583",
            title: "Set up schedule templates",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11748492",
            title: "Calendar rules & schedule templates (Team Scheduling)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10752323",
            title: "New Team Scheduling: set up your team's schedule",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12119515",
            title: "Add a public holiday/day off (Team Scheduling)",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305540",
            title: "Configure calendar for flexible scheduling & transitions",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305786",
            title: "Calendar greyed out in Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12526001",
            title: "Why are my appointments starting 5 minutes off?",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5101213",
            title: "Add, Edit or Assign Rooms and Kennels",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "services-catalog-setup",
        title: "Services & Catalog Setup",
        lessons: [
          {
            articleId: "10727349",
            title: "Automate task management with task templates",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9728354",
            title: "Tax Implementation",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991703",
            title: "Set up Visit/Appointment Types",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5046084",
            title: "Add and Manage Services",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "8560112",
            title: "Adjust Service Prices",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "5189027",
            title: "Setting Up Discount Templates",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "11155026",
            title: "Setting Up Forms and Add-On Services for Visit Types",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "online-booking-setup",
        title: "Online Booking Setup",
        lessons: [
          {
            articleId: "4991723",
            title: "Enable Online Bookings from your Website",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4991722",
            title: "Enable Online Bookings from Google Maps",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9367107",
            title: "Review your Online Booking Page",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "communication-setup",
        title: "Communication Setup",
        lessons: [
          {
            articleId: "6359805",
            title: "Set Up Chat users",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8731196",
            title: "Set up Reminder Protocols",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9366695",
            title: "Customize Client Notifications & Reminders",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9759770",
            title: "Redirect Emails to a specific Folder",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "clinic-profile-preferences",
        title: "Clinic Profile & Preferences",
        lessons: [
          {
            articleId: "5043097",
            title: "Set up the Clinic's Profile",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10045906",
            title: "Set up the Clinic's Preferences",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5043104",
            title: "Set up the Clinic's Fiscal Information",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "9749650",
            title: "Manage your Digitail Subscription",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5043100",
            title: "Set up Series & No. for Documents",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12016989",
            title: "Manage payments for Digitail account & payment issues",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5020995",
            title: "Multi-locations Workflow",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "users-roles-permissions",
        title: "Users, Roles & Permissions",
        lessons: [
          {
            articleId: "5043093",
            title: "Add or Edit Users/Staff Members",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5043095",
            title: "Add, Edit, or Delete User Roles & Permissions",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12305610",
            title: "Why does a team member fail to save when their details are added?",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "security-access",
        title: "Security & Access",
        lessons: [
          {
            articleId: "12000849",
            title: "Manage Login and Security Settings in Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "7000297",
            title: "Set an Automatic Logout",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8656131",
            title: "Set up Okta with Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "clinical-templates-config",
        title: "Clinical Templates & Config",
        lessons: [
          {
            articleId: "5042634",
            title: "Create SOAP/Record Templates",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5043103",
            title: "Set up Forms and Certificates",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5992864",
            title: "Automate Dose Guidelines",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5992737",
            title: "Set up Canned Treatment Plans (Estimates)",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "5043101",
            title: "Create Shortcuts for Diagnoses",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4855694",
            title: "Set Reference Values for Lab Results",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "hardware-setup",
        title: "Hardware & Setup",
        lessons: [
          {
            articleId: "5046068",
            title: "Label Printer Customization & Integration",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "12085136",
            title: "Troubleshooting Label Printing in Digitail",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
          {
            articleId: "13335523",
            title: "Digitail Hardware Recommendations",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": "good-to-know",
            },
          },
        ],
      },
      {
        id: "lab-integration-setup",
        title: "Lab Integration Setup",
        lessons: [
          {
            articleId: "9006168",
            title: "Set up Microvet Labs with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4954748",
            title: "Set up IDEXX Labs with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4855182",
            title: "Set up Antech Labs with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "8556399",
            title: "Set up Heska Labs with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "7036451",
            title: "Set up Ellie Diagnostics Labs with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "7438031",
            title: "Set up Sound with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "6916916",
            title: "Set up IDEXX Web PACS with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "4885472",
            title: "Set up Zoetis (VetFUSE) with Digitail",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12231958",
            title: "Connect Greywind to access multiple lab partners",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12638610",
            title: "Digitail Integration Setup Guide for Modeus Vet S8",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13200885",
            title: "Digitail–Vetsource Integration Guide",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "13604708",
            title: "Migrating from Heska to Antech V6",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "payments-dsp-setup",
        title: "Payments & DSP Setup",
        lessons: [
          {
            articleId: "10852209",
            title: "Set up DSP & Terminals",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "10722701",
            title: "1099-K Form FAQ for Clinics Using DSP",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "wellness-plans-setup",
        title: "Wellness Plans Setup",
        lessons: [
          {
            articleId: "11066682",
            title: "Getting Started with Digitail Wellness Plans",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "good-to-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
      {
        id: "ai-automation-setup",
        title: "AI & Automation Setup",
        lessons: [
          {
            articleId: "11832176",
            title: "Tails Intake Agent Settings: Complete Configuration Guide",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
  {
    id: 9,
    title: "AI Features Deep Dive",
    description: "Explore Tails AI Assistant, advanced dictation, AI practice management, and productivity tools.",
    modules: [
      {
        id: "productivity-tools",
        title: "Productivity Tools",
        lessons: [
          {
            articleId: "4954785",
            title: "Easy snippets with TextBlaze",
            roles: {
              "veterinarian": "good-to-know",
              "vet-technician": "good-to-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "12812966",
            title: "In-Practice Patient Workflows — Interactive Demos",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "tails-ai-assistant",
        title: "Tails AI Assistant",
        lessons: [
          {
            articleId: "8658432",
            title: "Tails AI Assistant",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "12649348",
            title: "Mastering Tails AI Prompts",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
          {
            articleId: "9776731",
            title: "Tails AI Assistant – Summarize Patient's Profile",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "good-to-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9611715",
            title: "Tails AI Assistant – Analyze patient's files with Vision Capabilities",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": null,
              "inventory-manager": null,
            },
          },
          {
            articleId: "9389127",
            title: "Tails AI Assistant – Prompts Library",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": null,
            },
          },
          {
            articleId: "11761954",
            title: "Download & Customize AI Responses as PDFs",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": "must-know",
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "ai-practice-manager",
        title: "AI Practice Manager",
        lessons: [
          {
            articleId: "11406506",
            title: "Tails AI Practice Manager",
            roles: {
              "veterinarian": null,
              "vet-technician": null,
              "receptionist": null,
              "practice-manager": "must-know",
              "inventory-manager": "must-know",
            },
          },
        ],
      },
      {
        id: "tails-ai-dictation-advanced",
        title: "Tails AI Dictation Advanced",
        lessons: [
          {
            articleId: "13453717",
            title: "Tails AI Dictation Quick SOAP Advanced Rules & Preferences",
            roles: {
              "veterinarian": "must-know",
              "vet-technician": "must-know",
              "receptionist": null,
              "practice-manager": "good-to-know",
              "inventory-manager": null,
            },
          },
        ],
      },
    ],
  },
];

export function getPhase(phaseId: number): Phase | undefined {
  return PHASES.find((p) => p.id === phaseId);
}

export function getModule(phaseId: number, moduleId: string) {
  const phase = getPhase(phaseId);
  return phase?.modules.find((m) => m.id === moduleId);
}

export function getLessonsForRole(
  lessons: Phase["modules"][0]["lessons"],
  role: RoleValue
): Phase["modules"][0]["lessons"] {
  return lessons.filter((l) => l.roles[role] !== null);
}

export function getPriorityForRole(
  lesson: Phase["modules"][0]["lessons"][0],
  role: RoleValue
): "must-know" | "good-to-know" | null {
  return lesson.roles[role];
}
