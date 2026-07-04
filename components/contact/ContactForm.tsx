"use client";

import { useState } from "react";

const serviceChoices = [
  "Hemsida", "Google Business Profile", "Recensionssystem", "Offertautomation", "SEO",
  "Sociala medier", "Webbplatsförbättring", "Hosting och drift", "E-handel", "Specialprojekt",
];
const budgets = ["Under 5 000 kr", "5 000–10 000 kr", "10 000–20 000 kr", "20 000–50 000 kr", "Över 50 000 kr", "Osäker"];

type State = { status: "idle" | "loading" | "success" | "error"; message?: string };

export function ContactForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "loading" });
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      company: data.get("company"),
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      industry: data.get("industry"),
      website: data.get("website"),
      services: data.getAll("services"),
      problem: data.get("problem"),
      goal: data.get("goal"),
      budget: data.get("budget"),
      timeline: data.get("timeline"),
      message: data.get("message"),
      consent: data.get("consent") === "on",
      website_confirm: data.get("website_confirm"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Något gick fel.");
      form.reset();
      setState({ status: "success" });
    } catch (error) {
      setState({ status: "error", message: error instanceof Error ? error.message : "Försök igen om en stund." });
    }
  }

  if (state.status === "success") {
    return (
      <div className="form-success" role="status">
        <div className="form-success__mark">✓</div>
        <span>Förfrågan mottagen</span>
        <h2>Tack. Vi återkommer normalt inom en arbetsdag.</h2>
        <button type="button" onClick={() => setState({ status: "idle" })}>Skicka en till</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-honeypot" aria-hidden="true">
        <label>Bekräfta webbplats<input name="website_confirm" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <fieldset>
        <legend><span>01</span> Om er</legend>
        <div className="form-grid">
          <label>Företagsnamn *<input name="company" required autoComplete="organization" /></label>
          <label>Kontaktperson *<input name="name" required autoComplete="name" /></label>
          <label>Telefonnummer *<input name="phone" required type="tel" autoComplete="tel" /></label>
          <label>E-post *<input name="email" required type="email" autoComplete="email" /></label>
          <label>Bransch<input name="industry" /></label>
          <label>Befintlig webbplats<input name="website" type="url" placeholder="https://" /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend><span>02</span> Vad behöver ni?</legend>
        <div className="choice-grid">
          {serviceChoices.map((choice) => (
            <label key={choice}><input type="checkbox" name="services" value={choice} /><span>{choice}</span></label>
          ))}
        </div>
        <div className="form-stack">
          <label>Vad fungerar dåligt idag? *<textarea name="problem" required rows={3} /></label>
          <label>Vad vill ni uppnå? *<textarea name="goal" required rows={3} /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend><span>03</span> Ramar</legend>
        <div className="form-grid">
          <label>Ungefärlig budget *
            <select name="budget" required defaultValue=""><option value="" disabled>Välj intervall</option>{budgets.map((item) => <option key={item}>{item}</option>)}</select>
          </label>
          <label>Önskad tidsplan *<input name="timeline" required placeholder="Till exempel: inom 6 veckor" /></label>
        </div>
        <label>Övrigt meddelande<textarea name="message" rows={4} /></label>
      </fieldset>
      <label className="consent"><input type="checkbox" name="consent" required /><span>Jag godkänner att digify web behandlar uppgifterna för att svara på förfrågan. *</span></label>
      {state.status === "error" && <p className="form-error" role="alert">{state.message}</p>}
      <button className="button button--primary contact-form__submit" disabled={state.status === "loading"}>
        <span>{state.status === "loading" ? "Skickar…" : "Skicka förfrågan"}</span><span className="button__arrow">↗</span>
      </button>
      <p className="form-fineprint">Skyddas med validering och en enkel spamfälla. Skicka inte känsliga personuppgifter.</p>
    </form>
  );
}
