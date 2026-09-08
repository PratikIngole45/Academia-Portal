"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { User, UserRole, StudentProfile, Company } from "@/lib/types";
import { STUDENTS, COMPANIES } from "@/lib/data";

interface AuthContextType {
  user: User | null;
  studentProfile: StudentProfile | null;
  companyProfile: Company | null;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  updateCompanyProfile: (updates: Partial<Company>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [companyProfile, setCompanyProfile] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for saved session on mount
  useEffect(() => {
    const saved = localStorage.getItem("academia-user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed.user);
        if (parsed.user.role === "student") {
          setStudentProfile(parsed.studentProfile);
        } else {
          setCompanyProfile(parsed.companyProfile);
        }
      } catch {
        localStorage.removeItem("academia-user");
      }
    }
    setIsLoading(false);
  }, []);

  // Save session whenever user changes
  const saveSession = useCallback(
    (u: User | null, sp: StudentProfile | null, cp: Company | null) => {
      if (u) {
        localStorage.setItem(
          "academia-user",
          JSON.stringify({ user: u, studentProfile: sp, companyProfile: cp })
        );
      } else {
        localStorage.removeItem("academia-user");
      }
    },
    []
  );

  const login = useCallback(
    async (email: string, _password: string, role: UserRole) => {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (role === "student") {
        // Find matching student or use first one
        const student =
          STUDENTS.find((s) => s.email.toLowerCase() === email.toLowerCase()) ||
          STUDENTS[0];
        const u: User = {
          uid: student.uid,
          email: student.email,
          displayName: student.name,
          role: "student",
          createdAt: student.createdAt,
        };
        setUser(u);
        setStudentProfile(student);
        setCompanyProfile(null);
        saveSession(u, student, null);
      } else {
        const company =
          COMPANIES.find((c) => c.email.toLowerCase() === email.toLowerCase()) ||
          COMPANIES[0];
        const u: User = {
          uid: company.uid,
          email: company.email,
          displayName: company.name,
          role: "industry",
          createdAt: company.createdAt,
        };
        setUser(u);
        setCompanyProfile(company);
        setStudentProfile(null);
        saveSession(u, null, company);
      }
      setIsLoading(false);
    },
    [saveSession]
  );

  const register = useCallback(
    async (name: string, email: string, _password: string, role: UserRole) => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      const uid = `${role}-${Date.now()}`;

      if (role === "student") {
        const newStudent: StudentProfile = {
          uid,
          name,
          email,
          college: "",
          degree: "",
          year: 1,
          location: "",
          bio: "",
          skills: [],
          skillScores: {},
          projects: [],
          certifications: [],
          appliedJobs: [],
          assessmentCompleted: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        const u: User = { uid, email, displayName: name, role: "student", createdAt: newStudent.createdAt };
        setUser(u);
        setStudentProfile(newStudent);
        setCompanyProfile(null);
        saveSession(u, newStudent, null);
      } else {
        const newCompany: Company = {
          uid,
          name,
          email,
          industry: "",
          description: "",
          website: "",
          location: "",
          size: "1-50",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        const u: User = { uid, email, displayName: name, role: "industry", createdAt: newCompany.createdAt };
        setUser(u);
        setCompanyProfile(newCompany);
        setStudentProfile(null);
        saveSession(u, null, newCompany);
      }
      setIsLoading(false);
    },
    [saveSession]
  );

  const logout = useCallback(() => {
    setUser(null);
    setStudentProfile(null);
    setCompanyProfile(null);
    localStorage.removeItem("academia-user");
  }, []);

  const updateStudentProfile = useCallback(
    (updates: Partial<StudentProfile>) => {
      setStudentProfile((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates, updatedAt: new Date().toISOString() };
        saveSession(user, updated, null);
        return updated;
      });
    },
    [user, saveSession]
  );

  const updateCompanyProfile = useCallback(
    (updates: Partial<Company>) => {
      setCompanyProfile((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates, updatedAt: new Date().toISOString() };
        saveSession(user, null, updated);
        return updated;
      });
    },
    [user, saveSession]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        studentProfile,
        companyProfile,
        isLoading,
        login,
        register,
        logout,
        updateStudentProfile,
        updateCompanyProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
