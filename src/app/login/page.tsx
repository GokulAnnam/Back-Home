'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldHeart } from "lucide-react";
import Link from 'next/link';
import { useState } from "react";

export default function LoginPage() {
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <ShieldHeart className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline">Guardian Angel</CardTitle>
          <CardDescription>
            {otpSent ? "Enter the OTP sent to your phone" : "Sign in to join the community"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            {!otpSent ? (
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" required />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Password</Label>
                <Input id="otp" type="text" inputMode="numeric" placeholder="Enter 6-digit OTP" required />
              </div>
            )}
            
            {otpSent ? (
                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/">Verify & Login</Link>
                </Button>
            ) : (
                <Button type="button" onClick={() => setOtpSent(true)} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    Send OTP
                </Button>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center text-center">
            <p className="text-xs text-muted-foreground">
                By continuing, you agree to our Terms of Service.
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
