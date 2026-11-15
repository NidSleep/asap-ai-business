"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { Phone } from "@/components/site/phone";

export function ConversationPreview() {
  const reduce = useReducedMotion();
  return <div className="mx-auto w-fit"><Phone time="Demo"><div className="conversation-preview"><p className="story-eyebrow">Illustrative demo</p><p className="preview-heading">A question.<br/>A next step.</p><p className="preview-question">Help me choose.</p><div className="preview-response"><span>ASEP</span><p>Let’s start with what you need.</p></div><div className="preview-handoff"><span aria-hidden="true">↳</span><p>Your team, with the context.</p></div><motion.a href="#conversation" whileHover={reduce ? undefined : { y: -2 }} whileTap={reduce ? undefined : { scale: .98 }} className="preview-link">See how it connects <span aria-hidden="true">↓</span></motion.a><p className="preview-note">Sample flow · not a live chat</p></div></Phone></div>;
}

const subscribe = () => () => {};
const beats = [
  { label: "The question", role: "Customer", title: "Start with what they need.", body: "A conversation starts with a question, not a form. Give the customer a clear next step.", message: "Can you help me choose the right service?", reply: "I can help. What are you looking to do?", context: "Customer intent", detail: "Explore the available services before making a decision." },
  { label: "The response", role: "ASEP · illustrative reply", title: "Keep the conversation moving.", body: "Ask a useful follow-up. Keep the original question in view, so the conversation has somewhere to go.", message: "I’d like to understand the options before I book.", reply: "Let’s narrow it down. What matters most to you?", context: "Conversation context", detail: "The customer wants to compare options before booking. A recommendation still needs their requirements." },
  { label: "The handoff", role: "Your team · illustrative handoff", title: "Bring a person in.\nKeep the context.", body: "When the customer needs your team, the conversation should not have to start again.", message: "Could I speak with someone on your team?", reply: "Of course. Here is the question and context for your team to continue.", context: "Handoff summary", detail: "Customer is comparing services, has not chosen an option, and has requested a person. No booking has been confirmed." },
];

function StoryBeat({ beat, index, progress, enhanced }: { beat: typeof beats[number]; index: number; progress: MotionValue<number>; enhanced: boolean }) {
  const start = index / 3;
  const y = useTransform(progress, [start, start + .24], [24, 0]);
  const x = useTransform(progress, [start, start + .24], [index === 1 ? -16 : 16, 0]);
  const scaleX = useTransform(progress, [start, start + .24], [.05, 1]);
  return <li className="story-beat">
    <span className="story-number" aria-hidden="true">0{index + 1}</span>
    <div className="story-explanation"><p className="story-eyebrow">{beat.label}</p><h3>{beat.title}</h3><p>{beat.body}</p></div>
    <motion.div className="story-transcript" style={enhanced ? { y, x } : undefined}>
      <div className="story-card-heading"><span>{beat.role}</span><span aria-hidden="true">↗</span></div>
      <p className="story-customer">{beat.message}</p>
      <p className="story-speaker">ASEP</p><p className="story-reply">{beat.reply}</p>
      <details className="story-context"><summary>{beat.context}<span aria-hidden="true">+</span></summary><p>{beat.detail}</p></details>
      <div className="story-meter" aria-hidden="true"><motion.span style={enhanced ? { scaleX } : undefined}/></div>
    </motion.div>
  </li>;
}

export function ConversationStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const enhanced = mounted && reduce === false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 85%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <section id="conversation" ref={ref} className="conversation-story" aria-labelledby="conversation-title">
    <div className="story-shell">
      <header className="story-intro"><p className="story-eyebrow">The conversation, connected</p><h2 id="conversation-title">One question.<br/>A clearer next step.</h2><p>From the first message to your team’s next move. Follow an illustrative conversation below.</p><a href="#conversation-steps" className="story-jump">Follow the conversation <span aria-hidden="true">↓</span></a></header>
      <div className="story-flow"><div className="story-track" aria-hidden="true"><motion.span style={enhanced ? { scaleY } : undefined}/></div><ol id="conversation-steps">{beats.map((beat, index) => <StoryBeat key={beat.label} beat={beat} index={index} progress={scrollYProgress} enhanced={enhanced}/>)}</ol></div>
      <p className="story-disclaimer">Illustrative demo, not a real customer conversation. Responses and handoff depend on your business setup.</p>
    </div>
  </section>;
}
