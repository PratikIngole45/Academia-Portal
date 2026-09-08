# Claude Master Prompt – SIH Portal MVP

## Context
You are a senior full-stack engineer. Build a production-ready MVP for **Smart India Hackathon Problem 26044: Portal for Academia–Industry Collaboration for Skill Mapping, Internships and Placement**.

The official problem is large. Follow the **MVP scope** below, based on the team's architecture decision.

## Core Rule
Build ONLY:
- Student
- Industry

Do NOT build:
- Academician Portal
- Institution Dashboard
- FDP
- Research Collaboration
- Analytics
- Certification Marketplace
- Learning Platform

Mention the above as **Roadmap / Future Scope**.

## Goal
Demonstrate one complete workflow:

Student
Login → Skill Questionnaire → Skill Profile → Recommended Jobs → Apply → Track Status → Portfolio

Industry
Login → Dashboard → Post Opportunity → View Applicants → Accept/Reject

## Tech Stack
- Next.js 15 + App Router
- TypeScript
- TailwindCSS
- shadcn/ui
- Firebase Auth
- Firestore
- Firebase Storage
- Vercel

No Express server.
No MongoDB.

## Matching
Implement weighted keyword overlap only.

score = matched_required_skills / total_required_skills * 100

Sort jobs by score.

## Pages
Landing
Authentication
Student Dashboard
Skill Questionnaire
Skill Profile
Recommended Jobs
Job Details
My Applications
Portfolio
Industry Dashboard
Create Opportunity
Applicants
Company Profile
Settings

## Firestore
users
studentProfiles
companies
jobs
applications
questionnaires

## Student Profile
Name
College
Degree
Skills
Skill Scores
Projects
Resume
Applied Jobs

## Job
Title
Description
Required Skills
Location
Type
Deadline
Company

## Application
Student
Job
Status
Applied Date

Statuses:
Applied
Shortlisted
Interview
Selected
Rejected

## Seed Data
Generate:
- 30 students
- 10 companies
- 25 internships/jobs

## UI
Modern, premium, responsive.
Glassmorphism.
Blue/Purple gradients.
Charts only if simple.

## Folder Structure
Use scalable feature-based architecture.

## Deliverables
- Complete source code
- README
- Firebase setup guide
- Firestore schema
- Dummy data
- Responsive UI
- Clean reusable components
- Deployment ready

## Roadmap Slide
Include but DO NOT build:
- Academician Portal
- Institution Dashboard
- FDP
- Research Collaboration
- Mentorship
- AI Recommendations
- Analytics
- Certifications Marketplace

## Coding Rules
- Strict TypeScript
- Reusable components
- No placeholder TODOs
- Functional code only
- Clean naming
- Mobile responsive
- Production quality

Generate the entire project module by module until complete.
