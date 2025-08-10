import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react"

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="text-center space-y-4">
                <h1 className="text-6xl font-bold text-primary">404</h1>
                <h2 className="text-2xl font-semibold text-muted-foreground">Page Not Found</h2>
                <p className="text-muted-foreground">
                    Don’t worry, even the best data sometimes gets lost in the internet.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href={"/"}>
                        <div className="flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Dashboard
                        </div>
                    </Link>
                </div>
                <footer className="mt-12 text-center text-sm text-muted-foreground">
                    If you believe this is an error, please contact our support team.
                </footer>

            
        </div>
    </div >
  );
}