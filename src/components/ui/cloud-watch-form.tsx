"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function CloudWatchForm() {
  const [isTyping, setIsTyping] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [role, setRole] = useState("client");
  const router = useRouter();
  const loginCloudImage = PlaceHolderImages.find((p) => p.id === 'login-cloud');

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    const offsetX = ((cursor.x / window.innerWidth) - 0.5) * 40; // bigger range
    const offsetY = ((cursor.y / window.innerHeight) - 0.5) * 20;
    setEyePos({ x: offsetX, y: offsetY });
  }, [cursor]);

  // Blinking every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userRole', role);
    if (role === "lawyer") {
        router.push('/dashboard/lawyer');
    } else {
        router.push('/dashboard/client');
    }
  }

  const RoleSelector = () => (
    <div className="flex flex-col gap-2 pt-2">
      <Label>Your Role</Label>
      <RadioGroup defaultValue="client" onValueChange={setRole} className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="client" id="r-client" />
          <Label htmlFor="r-client" className="font-normal">Client</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="lawyer" id="r-lawyer" />
          <Label htmlFor="r-lawyer" className="font-normal">Lawyer</Label>
        </div>
      </RadioGroup>
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white/30 backdrop-blur-md rounded-xl shadow-xl p-8 flex flex-col items-center gap-6 max-w-md w-full border">
        
        <div className="text-center">
            <h1 className="font-headline text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              RayuSH
            </h1>
        </div>

        {/* Cartoon Face */}
          <div className="relative w-72 h-40">
            <Image
              src={loginCloudImage?.imageUrl || "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/cloud.jpg"}
              alt="cartoon"
              width={288}
              height={160}
              className="w-full h-full object-cover rounded-md"
              data-ai-hint={loginCloudImage?.imageHint}
            />

            {["left", "right"].map((side, idx) => (
              <div
                key={side}
                className="absolute flex justify-center items-end overflow-hidden"
                style={{
                  top: 60,
                  left: idx === 0 ? 80 : 150,
                  width: 28,
                  height: isTyping
                    ? 4 // fully closed when typing password
                    : blink
                    ? 6 // temporary blink
                    : 40, // open eye
                  borderRadius: isTyping || blink ? "2px" : "50% / 60%",
                  backgroundColor: isTyping ? "black" : "white", // black line when typing
                  transition: "all 0.15s ease",
                }}
              >
                {!isTyping && (
                  <div
                    className="bg-black"
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      marginBottom: 4, // pupil at bottom
                      transform: `translate(${eyePos.x}px, 0px)`,
                      transition: "all 0.1s ease",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="signin">
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 pt-4">
              <div className="flex flex-col gap-2">
                <Label>Email</Label>
                <Input type="email" placeholder="Your Email" suppressHydrationWarning />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Password"
                  onFocus={() => setIsTyping(true)}
                  onBlur={() => setIsTyping(false)}
                  suppressHydrationWarning
                />
              </div>
              <RoleSelector />
              <Button type="submit" className="mt-2 w-full" suppressHydrationWarning>Sign In</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 pt-4">
              <div className="flex flex-col gap-2">
                <Label>Name</Label>
                <Input placeholder="Your Name" suppressHydrationWarning />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Email</Label>
                <Input type="email" placeholder="Your Email" suppressHydrationWarning />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Username</Label>
                <Input placeholder="Username" suppressHydrationWarning />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Password"
                  onFocus={() => setIsTyping(true)}
                  onBlur={() => setIsTyping(false)}
                  suppressHydrationWarning
                />
              </div>
               <RoleSelector />
              <div className="items-top flex space-x-2 pt-2">
                <Checkbox id="terms1" />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor="terms1"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Accept terms and conditions
                  </label>
                  <p className="text-sm text-muted-foreground">
                    You agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              </div>
              <Button type="submit" className="mt-2 w-full" suppressHydrationWarning>Sign Up</Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
