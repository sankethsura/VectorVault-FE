"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Database } from "lucide-react";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { token, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && token) {
      router.push("/dashboard");
    }
  }, [isLoading, token, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <Database className="mx-auto mb-6 h-16 w-16 text-blue-600" />
        <h1 className="mb-3 text-4xl font-bold text-gray-900">VectorVault</h1>
        <p className="mb-8 max-w-md text-lg text-gray-600">
          Upload your JSON data and chat with it using AI-powered semantic search.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => router.push("/sign-in")}>Sign In</Button>
          <Button variant="secondary" onClick={() => router.push("/sign-up")}>
            Create Account
          </Button>
        </div>
      </div>
    </div>
  );
}
