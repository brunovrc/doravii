"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? "Não deu pra entrar na lista agora. Tenta de novo.");
      }

      setStatus("success");
      setMessage("Prontinho! Você está na lista. Avisamos assim que abrir.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Algo deu errado. Tenta de novo.",
      );
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-full border border-border bg-surface px-6 py-3 text-sm text-foreground">
        {message}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-start"
    >
      <div className="flex-1">
        <input
          type="email"
          required
          placeholder="seu@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-full border border-border bg-surface px-5 py-3 text-sm text-foreground placeholder:text-muted outline-none transition focus:border-accent-end"
        />
        {status === "error" && (
          <p className="mt-2 px-2 text-sm text-red-400">{message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="shrink-0 rounded-full bg-gradient-to-r from-accent-start to-accent-end-deep px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {status === "loading" ? "Entrando..." : "Quero entrar na lista"}
      </button>
    </form>
  );
}
