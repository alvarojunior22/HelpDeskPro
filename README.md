**HelpDeskPro**

HelpDeskPro is a modern support ticket management system built with Next.js, React, TypeScript, and MongoDB. It provides a platform for clients to create support tickets and for admins to manage and resolve them efficiently.

**Features**

Authentication: Users can log in with email and password.

Roles: Two types of users – client and admin.

Client Dashboard:

Create new tickets

View tickets and their status

Admin Dashboard:

View all tickets

Update ticket status

See ticket comments

Ticket Priorities & Statuses:

Status: open, in_progress, resolved, closed

Priority: low, medium, high

Comments: Add and view comments on tickets.

Persistent Login: Sessions are stored in localStorage.

Modern UI: Responsive design with Tailwind CSS.

Tech Stack

Frontend: Next.js, React, TypeScript, Tailwind CSS

Backend: Node.js, Next.js API Routes, MongoDB (via Mongoose)

Authentication: JWT, bcrypt

Other Libraries: Axios for HTTP requests

Getting Started
Prerequisites

Node.js v22+

MongoDB running locally or via MongoDB Atlas

npm or pnpm

Installation

Clone the repository:

git clone https://github.com/yourusername/helpdeskpro.git
cd helpdeskpro


Install dependencies:

npm install
# or
pnpm install


Environment Variables

Create a .env file in the root:

MONGO_URI=mongodb://localhost:27017/helpdeskpro
JWT_SECRET=your_jwt_secret


Run the project:

npm run dev
# or
pnpm dev


The app will run on http://localhost:3000

Creating Initial Users

Before logging in, create an admin and a client user:

npx ts-node backend/scripts/createUsers.ts


Default credentials:

Admin:

Email: admin@example.com

Password: admin123

Client:

Email: client@example.com

Password: client123

Project Structure
helpdeskpro/
│
├─ backend/
│  ├─ models/           # Mongoose models
│  ├─ middlewares/      # Auth & Role middlewares
│  ├─ db/               # MongoDB connection
│  └─ scripts/          # Scripts to create initial users
│
├─ app/                  # Frontend pages & components
│  ├─ client/            # Client dashboard
│  ├─ admin/             # Admin dashboard
│  └─ components/        # UI components (Button, Card, Badge)
│
├─ types/                # TypeScript types
├─ services/             # API services
└─ ...

Scripts

npm run dev – Start development server

npm run build – Build for production

npm run start – Start production server

npm run lint – Lint code



License

MIT License © 2025