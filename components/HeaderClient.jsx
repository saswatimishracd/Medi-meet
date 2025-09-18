"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  CreditCard,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

// Accept user data as prop from the server component
const HeaderClient = ({ user }) => {
  return (
    <div className="flex items-center space-x-2">
      <SignedIn>
        {/* Admin Links */}
        {user?.role === "ADMIN" && (
          <Link href="/admin">
            <Button
              variant="outline"
              className="hidden md:inline-flex items-center gap-2"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin Dashboard
            </Button>
            <Button variant="ghost" className="md:hidden w-10 h-10 p-0">
              <ShieldCheck className="h-4 w-4" />
            </Button>
          </Link>
        )}

        {/* Doctor Links */}
        {user?.role === "DOCTOR" && (
          <Link href="/doctor">
            <Button
              variant="outline"
              className="hidden md:inline-flex items-center gap-2"
            >
              <Stethoscope className="h-4 w-4" />
              Doctor Dashboard
            </Button>
            <Button variant="ghost" className="md:hidden w-10 h-10 p-0">
              <Stethoscope className="h-4 w-4" />
            </Button>
          </Link>
        )}

        {/* Patient Links */}
        {user?.role === "PATIENT" && (
          <Link href="/appointments">
            <Button
              variant="outline"
              className="hidden md:inline-flex items-center gap-2"
            >
              <Calendar className="h-4 w-4" />
              My Appointments
            </Button>
            <Button variant="ghost" className="md:hidden w-10 h-10 p-0">
              <Calendar className="h-4 w-4" />
            </Button>
          </Link>
        )}

        {/* Unassigned Role */}
        {user?.role === "UNASSIGNED" && (
          <Link href="/onboarding">
            <Button
              variant="outline"
              className="hidden md:inline-flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              Complete Profile
            </Button>
            <Button variant="ghost" className="md:hidden w-10 h-10 p-0">
              <User className="h-4 w-4" />
            </Button>
          </Link>
        )}
      </SignedIn>

      {/* Badge (credits or pricing) */}
      {(!user || user?.role === "PATIENT") && (
        <Link href="/pricing">
          <Badge
            variant="outline"
            className="h-9 bg-emerald-900/20 border-emerald-700/30 px-3 py-1 flex items-center gap-2"
          >
            <CreditCard className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-400">
              {user && user?.role === "PATIENT" ? (
                <>
                  {user.credits}{" "}
                  <span className="hidden md:inline">Credits</span>
                </>
              ) : (
                <>Pricing</>
              )}
            </span>
          </Badge>
        </Link>
      )}

      {/* Auth buttons */}
      <SignedOut>
        <SignInButton>
          <Button variant="secondary">Sign In</Button>
        </SignInButton>
        <SignUpButton>
          <button className="bg-[#6c47ff] text-ceramic-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>

      <SignedIn>
        <UserButton
          appearance={{
            elements: {
              avatarBox: "w-10 h-10",
              userButtonPopoverCard: "shadow-xl",
              userPreviewMainIdentifier: "font-semibold",
            },
          }}
        />
      </SignedIn>
    </div>
  );
};

export default HeaderClient;
