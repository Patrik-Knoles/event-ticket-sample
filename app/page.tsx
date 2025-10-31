"use client";

import { useState } from "react";
import Image from "next/image";
import { TicketForm } from "@/components/ticket-form";
import { SuccessMessage } from "@/components/success-message";
import { CopyrightFooter } from "@/components/copyright-footer";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketData, setTicketData] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const handleSubmit = (data: { name: string; email: string }) => {
    setTicketData(data);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setTicketData(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl flex-1 flex items-center justify-center">
        <div className="w-full">
          <div className="text-center mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO-HdbIrIOvv8dGAx3hTpHEfhvnbtgncF.png"
              alt="Bella Voce Choir Logo"
              width={120}
              height={120}
              className="mx-auto mb-4 rounded-full shadow-lg"
            />
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              Bella Voce Choir
            </h1>
            <p className="text-muted-foreground text-lg mt-2">
              Event Registration
            </p>
          </div>

          {!submitted ? (
            <TicketForm onSubmit={handleSubmit} />
          ) : (
            <SuccessMessage data={ticketData} onReset={handleReset} />
          )}
        </div>
      </div>

      <CopyrightFooter />
    </main>
  );
}
