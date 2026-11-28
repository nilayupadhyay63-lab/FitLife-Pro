import React, { useMemo, useRef, useEffect, useState } from "react";

const topicResponses = {
  workout: {
    title: "Workout planning",
    text: "Tell me your goal, training level, available days and the muscle group you want to train. I can build a structured session with exercises, sets, reps, rest and progression."
  },
  recovery: {
    title: "Recovery",
    text: "Prioritize sleep, adequate food and hydration, and give a trained muscle enough recovery before loading it hard again. If pain is sharp, persistent or unusual, stop the exercise and get professional medical advice."
  },
  form: {
    title: "Exercise technique",
    text: "Give me the exercise name and I can break it down into setup, range of motion, tempo, breathing, common mistakes and useful cues."
  }
};

const foodSources = {
  omnivore: ["Eggs", "Chicken breast", "Fish", "Greek yogurt", "Milk", "Lean beef", "Dal", "Paneer"],
  vegetarian: ["Paneer", "Greek yogurt", "Milk", "Soy chunks", "Tofu", "Dal", "Chickpeas", "Whey protein"],
  vegan: ["Tofu", "Soy chunks", "Tempeh", "Lentils", "Chickpeas", "Beans", "Pea protein", "Edamame"]
};

function proteinAnswer(profile = {}) {
  const weight = Number(profile.weight) || 66;
  const goal = (profile.goal || "Build Muscle").toLowerCase();
  let factor = 1.6;
  if (goal.includes("muscle") || goal.includes("strength")) factor = 1.8;
  if (goal.includes("fat")) factor = 1.7;
  const low = Math.round(weight * factor);
  const high = Math.round(weight * 2.2);
  return `At ${weight} kg, a practical protein target for an active person is about ${low}–${high} g/day. For muscle gain, staying consistently around the middle-to-upper part of that range is a reasonable starting point. Your exact needs can vary with total calories, training and individual circumstances.`;
}

function dietAnswer(profile = {}, query = "") {
  const weight = Number(profile.weight) || 66;
  const goal = profile.goal || "Build Muscle";
  const lower = query.toLowerCase();
  const vegan = lower.includes("vegan");
  const vegetarian = lower.includes("vegetarian") || lower.includes("veg");
  const type = vegan ? "vegan" : vegetarian ? "vegetarian" : "omnivore";
  const foods = foodSources[type];

  if (lower.includes("calorie") || lower.includes("macro")) {
    return `For calories/macros, I need your goal, body weight, height, age, activity level and typical training frequency for a better estimate. As a starting point, keep protein consistent, adjust total calories to the goal, and use carbohydrates and fats to fill the remaining calories.`;
  }

  return `Here's a simple ${goal.toLowerCase()} meal structure for ${weight} kg:\n\nBreakfast — ${foods[0]} + ${foods[1]} + oats/fruit\nLunch — ${foods[2]} + rice/roti + vegetables\nSnack — ${foods[3]} + fruit\nDinner — ${foods[4]} + potatoes/rice + vegetables\n\nAim to spread protein across 3–5 meals. If you tell me vegetarian/vegan, calories, foods you like and your goal, I can make a more specific day plan.`;
}

function buildReply(input, profile) {
  const q = input.toLowerCase();

  if (q.includes("protein") || q.includes("how much protein")) return proteinAnswer(profile);

  if (
    q.includes("diet") ||
    q.includes("meal plan") ||
    q.includes("meal") ||
    q.includes("nutrition") ||
    q.includes("what should i eat") ||
    q.includes("food")
  ) return dietAnswer(profile, input);

  if (q.includes("calorie") || q.includes("macro")) return dietAnswer(profile, input);

  if (q.includes("creatine") || q.includes("supplement")) {
    return "For supplements, start with your diet and training first. Common evidence-based options depend on your goal, but supplements are not a replacement for adequate protein, calories, sleep and progressive training. If you tell me the supplement and your goal, I can explain its general use and considerations.";
  }

  if (q.includes("chest") || q.includes("pec")) {
    return "Chest session idea:\n\n1. Incline Bench Press — 3–4 × 6–10\n2. Flat Dumbbell Press — 3 × 8–12\n3. Cable Fly — 3 × 10–15\n4. Chest Dips — 2–3 × 8–12\n\nRest 2–3 minutes on compound lifts and 60–90 seconds on isolation work. Progress gradually while keeping technique controlled.";
  }

  if (q.includes("back") || q.includes("lat")) {
    return "Back session idea:\n\n1. Pull-Ups or Lat Pulldown — 3–4 × 6–12\n2. Barbell or Chest-Supported Row — 3 × 8–12\n3. Seated Cable Row — 3 × 10–12\n4. Face Pull — 2–3 × 12–15\n\nThink about driving the elbows and controlling the eccentric.";
  }

  if (q.includes("leg") || q.includes("quad") || q.includes("hamstring")) {
    return "Leg session idea:\n\n1. Squat or Leg Press — 3–4 × 6–10\n2. Romanian Deadlift — 3 × 8–12\n3. Leg Curl — 3 × 10–15\n4. Calf Raise — 3–4 × 10–15\n\nUse a controlled range of motion and increase load only when your target reps are solid.";
  }

  if (q.includes("shoulder") || q.includes("delt")) {
    return "Shoulder session idea:\n\n1. Overhead Press — 3 × 6–10\n2. Lateral Raise — 3–4 × 10–15\n3. Rear Delt Fly — 3 × 12–15\n4. Face Pull — 2–3 × 12–15";
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return "Hey! I'm FitLife AI. Ask me about workouts, protein, calories, macros, diet plans, food choices, supplements, exercise form or recovery.";
  }

  if (q.includes("beginner") || q.includes("start")) {
    return "For a beginner, 3 full-body sessions per week is a strong starting point. Learn the main movement patterns, use controlled reps, leave a few reps in reserve and focus on consistency before adding complexity.";
  }

  if (q.includes("form") || q.includes("technique")) return topicResponses.form.text;
  if (q.includes("recover") || q.includes("sleep")) return topicResponses.recovery.text;

  return "I can help with much more than workouts. Try asking:\n\n• How much protein should I eat?\n• Make me a muscle-gain diet\n• What should I eat after training?\n• How many calories should I eat?\n• Give me a chest workout\n• How do I improve my squat form?\n• What supplements are useful?";
}

export default function AICoach({ floating = false, profile = {} }) {
  const [open, setOpen] = useState(!floating);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hi${profile.name && profile.name !== "Athlete" ? ` ${profile.name}` : ""}! I'm FitLife AI. I can help with workouts AND nutrition, including protein, calories, macros and diet plans. What do you want to know?`
    }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const prompts = useMemo(() => [
    "How much protein should I eat?",
    "Make me a muscle-gain diet",
    "What should I eat after a workout?",
    "Give me a chest workout"
  ], []);

  const send = (preset) => {
    const text = (preset ?? input).trim();
    if (!text) return;
    const reply = buildReply(text, profile);
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "assistant", text: reply }
    ]);
    setInput("");
  };

  if (floating && !open) {
    return (
      <button className="ai-fab" onClick={() => setOpen(true)}>
        <span>✦</span><b>AI Coach</b>
      </button>
    );
  }

  return (
    <div className={floating ? "ai-window floating-ai" : "ai-window page-ai"}>
      <div className="chat-header">
        <div className="chat-brand">
          <span className="chat-logo">✦</span>
          <div>
            <strong>FitLife AI</strong>
            <small><i /> Online · Fitness & nutrition assistant</small>
          </div>
        </div>
        {floating && <button className="chat-close" onClick={() => setOpen(false)}>×</button>}
      </div>

      <div className="chat-body">
        <div className="chat-welcome">
          <div className="chat-welcome-icon">✦</div>
          <h3>How can I help you today?</h3>
          <p>Workout programming, nutrition, protein, calories, meal plans and exercise guidance.</p>
        </div>

        {messages.map((message, index) => (
          <div key={index} className={`chat-row ${message.role}`}>
            {message.role === "assistant" && <div className="message-avatar">✦</div>}
            <div className="chat-bubble">{message.text}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="quick-prompts">
        {prompts.map((prompt) => (
          <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>
        ))}
      </div>

      <div className="chat-input">
        <textarea
          rows="1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="Message FitLife AI..."
        />
        <button onClick={() => send()} disabled={!input.trim()}>↑</button>
      </div>

      <small className="chat-disclaimer">
        FitLife AI provides general fitness and nutrition information, not medical advice.
      </small>
    </div>
  );
}
