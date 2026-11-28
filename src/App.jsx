import React, { useEffect, useMemo, useState } from "react";
import MuscleDiagram from "./MuscleDiagram";
import AICoach from "./AICoach";
import "./index.css";

const bodyParts = [
  ["chest", "Chest", "Pectorals", "01"],
  ["back", "Back", "Lats + Traps", "02"],
  ["shoulders", "Shoulders", "Deltoids", "03"],
  ["biceps", "Biceps", "Arm flexors", "04"],
  ["triceps", "Triceps", "Arm extensors", "05"],
  ["legs", "Legs", "Quads + Hams", "06"],
  ["glutes", "Glutes", "Hip extension", "07"],
  ["calves", "Calves", "Lower leg", "08"],
  ["abs", "Core", "Abdominals", "09"],
  ["forearms", "Forearms", "Grip + wrist", "10"],
];

const features = [
  ["01", "Strength Training", "Build strength and muscle with structured plans and intelligent progression.", "↗"],
  ["02", "AI Personal Coach", "Ask questions in a ChatGPT-style fitness assistant and get instant guidance.", "✦"],
  ["03", "Muscle Anatomy", "Explore muscle activation, primary targets, secondary muscles and exercises.", "⌁"],
  ["04", "Progress Tracking", "Track training streaks, calories, volume and completed sessions.", "◫"],
  ["05", "Smart Programs", "Choose push, pull, legs, upper/lower or build your own split.", "◈"],
  ["06", "Training Library", "A clean exercise library with movement focus and target muscles.", "▣"],
];

const plans = {
  chest: ["Incline Bench Press", "Flat Bench Press", "Cable Fly", "Chest Dips"],
  back: ["Lat Pulldown", "Pull Ups", "Barbell Row", "Seated Cable Row"],
  shoulders: ["Overhead Press", "Lateral Raise", "Rear Delt Fly", "Face Pull"],
  biceps: ["Incline Dumbbell Curl", "Preacher Curl", "Hammer Curl", "Cable Curl"],
  triceps: ["Overhead Extension", "Cable Pushdown", "Skull Crushers", "Close Grip Press"],
  legs: ["Back Squat", "Leg Press", "Romanian Deadlift", "Leg Curl"],
  glutes: ["Hip Thrust", "Bulgarian Split Squat", "Cable Kickback", "Hip Abduction"],
  calves: ["Standing Calf Raise", "Seated Calf Raise", "Leg Press Calf Raise", "Single Leg Raise"],
  abs: ["Cable Crunch", "Hanging Leg Raise", "Ab Wheel", "Russian Twist"],
  forearms: ["Wrist Curl", "Reverse Wrist Curl", "Hammer Curl", "Farmer Walk"],
};

function App() {
  const [page, setPage] = useState("home");
  const [selectedPart, setSelectedPart] = useState("chest");
  const [profileOpen, setProfileOpen] = useState(false);
  const [workoutOpen, setWorkoutOpen] = useState(false);
  const [activeExercise, setActiveExercise] = useState(0);
  const [completed, setCompleted] = useState(() => Number(localStorage.getItem("fitlife-completed") || 0));
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fitlife-profile")) || {
        name: "Athlete",
        goal: "Build Muscle",
        level: "Intermediate",
        weight: "66",
        height: "173",
      };
    } catch {
      return { name: "Athlete", goal: "Build Muscle", level: "Intermediate", weight: "66", height: "173" };
    }
  });

  useEffect(() => {
    localStorage.setItem("fitlife-completed", String(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("fitlife-profile", JSON.stringify(profile));
  }, [profile]);

  const selected = useMemo(
    () => bodyParts.find((item) => item[0] === selectedPart),
    [selectedPart]
  );

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseMuscle = (part) => {
    setSelectedPart(part);
    navigate("anatomy");
  };

  const openWorkout = (part = selectedPart) => {
    setSelectedPart(part);
    setActiveExercise(0);
    setWorkoutOpen(true);
  };

  const finishWorkout = () => {
    setCompleted((value) => value + 1);
    setWorkoutOpen(false);
  };

  return (
    <div className="fitlife-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <button className="brand" onClick={() => navigate("home")} aria-label="FitLife home">
          <span className="brand-fit">FIT</span><span className="brand-life">LIFE</span><b>PRO</b>
        </button>

        <nav className="desktop-nav">
          {["home", "dashboard", "workouts", "anatomy", "ai"].map((item) => (
            <button key={item} className={page === item ? "active" : ""} onClick={() => navigate(item)}>
              {item === "ai" ? "AI Coach" : item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </nav>

        <button className="profile-pill" onClick={() => setProfileOpen(true)}>
          <span className="profile-avatar">{profile.name.charAt(0).toUpperCase()}</span>
          <span className="profile-name">{profile.name}</span>
          <span className="chevron">⌄</span>
        </button>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow"><span /> AI-POWERED FITNESS PLATFORM</div>
                <h1>BUILD THE<br /><em>STRONGER</em> YOU.</h1>
                <p>
                  Train with a premium fitness system built around your body, your goals and your progress — with intelligent anatomy guidance and an AI coach beside you.
                </p>
                <div className="hero-actions">
                  <button className="btn btn-red" onClick={() => navigate("dashboard")}>Start Training <span>→</span></button>
                  <button className="btn btn-ghost" onClick={() => navigate("anatomy")}>Explore Anatomy <span>↗</span></button>
                </div>
                <div className="hero-metrics">
                  <div><strong>10</strong><span>Muscle groups</span></div>
                  <div><strong>40+</strong><span>Exercise targets</span></div>
                  <div><strong>24/7</strong><span>AI guidance</span></div>
                </div>
              </div>
              <div className="hero-visual">
                <div className="hero-image" />
                <div className="hero-card hero-card-top"><span className="pulse-dot" /> SYSTEM ONLINE <b>99.8%</b></div>
                <div className="hero-card hero-card-bottom"><small>TODAY'S FOCUS</small><strong>FULL BODY PERFORMANCE</strong><span>04 exercises · 42 min</span></div>
              </div>
            </section>

            <section className="offer-section">
              <div className="section-intro">
                <span className="eyebrow">WHAT YOU GET</span>
                <h2>Everything you need to <em>train better.</em></h2>
                <p>A polished fitness experience that feels like a real product, not a basic college demo.</p>
              </div>
              <div className="feature-grid">
                {features.map(([num, title, text, icon]) => (
                  <button key={num} className="feature-card" onClick={() => navigate(title === "AI Personal Coach" ? "ai" : title === "Muscle Anatomy" ? "anatomy" : title === "Progress Tracking" ? "dashboard" : "workouts")}>
                    <span className="feature-number">{num}</span><span className="feature-icon">{icon}</span>
                    <h3>{title}</h3><p>{text}</p><span className="learn">Explore <b>→</b></span>
                  </button>
                ))}
              </div>
            </section>

            <section className="cta-band">
              <div><span className="eyebrow">NO EXCUSES</span><h2>YOUR NEXT<br /><em>SESSION</em> STARTS HERE.</h2></div>
              <button className="btn btn-dark" onClick={() => openWorkout("chest")}>Start a Chest Session →</button>
            </section>
          </>
        )}

        {page === "dashboard" && (
          <section className="app-page dashboard-page">
            <div className="page-head"><div><span className="eyebrow">WELCOME BACK</span><h2>Good to see you, <em>{profile.name}.</em></h2><p>Your training command center.</p></div><button className="btn btn-red" onClick={() => openWorkout(selectedPart)}>Resume Training →</button></div>
            <div className="stat-grid">
              <Stat label="WORKOUT STREAK" value="12" suffix="days" icon="🔥" />
              <Stat label="COMPLETED" value={completed} suffix="sessions" icon="✓" />
              <Stat label="CALORIES" value="2,480" suffix="this week" icon="◉" />
              <Stat label="FITNESS SCORE" value="86" suffix="/100" icon="✦" />
            </div>
            <div className="dashboard-grid">
              <div className="panel weekly-panel"><div className="panel-title"><span>WEEKLY LOAD</span><b>+18%</b></div><div className="bars">{[42, 66, 52, 88, 72, 96, 58].map((h, i) => <div key={i} className="bar-wrap"><div className="bar" style={{height: `${h}%`}} /><small>{["M","T","W","T","F","S","S"][i]}</small></div>)}</div></div>
              <div className="panel focus-panel"><div className="panel-title"><span>TODAY'S TARGET</span><b>CHEST</b></div><h3>Upper body power</h3><p>Focus on upper pecs, controlled eccentric reps and progressive overload.</p><button className="small-btn" onClick={() => openWorkout("chest")}>View session →</button></div>
            </div>
          </section>
        )}

        {page === "workouts" && (
          <section className="app-page">
            <div className="page-head"><div><span className="eyebrow">TRAINING LIBRARY</span><h2>Choose your <em>session.</em></h2><p>Select a muscle group to start a guided workout.</p></div><div className="session-badge">{completed} completed</div></div>
            <div className="muscle-grid">
              {bodyParts.map(([id, name, sub, num]) => (
                <button key={id} className={`muscle-card ${selectedPart === id ? "selected" : ""}`} onClick={() => openWorkout(id)}>
                  <span>{num}</span><div className="muscle-orb">{name.charAt(0)}</div><h3>{name}</h3><p>{sub}</p><b>START SESSION →</b>
                </button>
              ))}
            </div>
          </section>
        )}

        {page === "anatomy" && (
          <section className="app-page anatomy-page">
            <div className="page-head"><div><span className="eyebrow">ANATOMY LAB</span><h2>{selected?.[1]} <em>muscle map.</em></h2><p>Explore primary targets, secondary muscles and recommended movements.</p></div><button className="btn btn-red" onClick={() => openWorkout(selectedPart)}>Train this muscle →</button></div>
            <div className="anatomy-layout"><aside className="anatomy-menu"><div className="menu-title">BODY PARTS</div>{bodyParts.map(([id, name, sub]) => <button key={id} className={selectedPart === id ? "active" : ""} onClick={() => setSelectedPart(id)}><span>{name}</span><small>{sub}</small><b>→</b></button>)}</aside><div className="anatomy-main"><MuscleDiagram bodyPart={selectedPart} /></div></div>
          </section>
        )}

        {page === "ai" && <section className="app-page ai-page"><div className="ai-page-intro"><span className="eyebrow">FITLIFE INTELLIGENCE</span><h2>Meet your <em>AI Coach.</em></h2><p>A ChatGPT-style fitness assistant for workouts, exercises, form cues, programming and general training questions.</p></div><AICoach embedded profile={profile} /></section>}
      </main>

      <footer className="footer"><div><button className="brand footer-brand" onClick={() => navigate("home")}><span className="brand-fit">FIT</span><span className="brand-life">LIFE</span><b>PRO</b></button><p>Train smarter. Move better. Build your strongest version.</p></div><div><b>Explore</b><button onClick={() => navigate("dashboard")}>Dashboard</button><button onClick={() => navigate("workouts")}>Workouts</button><button onClick={() => navigate("anatomy")}>Anatomy</button></div><div><b>Product</b><button onClick={() => navigate("ai")}>AI Coach</button><button onClick={() => setProfileOpen(true)}>Profile</button><button onClick={() => openWorkout("legs")}>Quick workout</button></div><div><b>FitLife Pro</b><span>© 2026 FitLife Pro</span><span>Built for portfolio & interviews</span></div></footer>

      <AICoach floating profile={profile} />

      {profileOpen && <ProfileModal profile={profile} setProfile={setProfile} onClose={() => setProfileOpen(false)} />}

      {workoutOpen && <WorkoutModal part={selectedPart} exerciseIndex={activeExercise} setExerciseIndex={setActiveExercise} onClose={() => setWorkoutOpen(false)} onFinish={finishWorkout} />}
    </div>
  );
}

function Stat({ label, value, suffix, icon }) {
  return <div className="stat-card"><span className="stat-icon">{icon}</span><small>{label}</small><strong>{value}</strong><span>{suffix}</span></div>;
}

function ProfileModal({ profile, setProfile, onClose }) {
  const update = (key, value) => setProfile((current) => ({ ...current, [key]: value }));
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal profile-modal" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={onClose}>×</button><div className="profile-hero"><div className="big-avatar">{profile.name.charAt(0).toUpperCase()}</div><div><span className="eyebrow">ATHLETE PROFILE</span><h2>{profile.name}</h2><p>{profile.goal} · {profile.level}</p></div></div><div className="form-grid"><label>Name<input value={profile.name} onChange={(e) => update("name", e.target.value)} /></label><label>Goal<select value={profile.goal} onChange={(e) => update("goal", e.target.value)}><option>Build Muscle</option><option>Lose Fat</option><option>Strength</option><option>General Fitness</option></select></label><label>Level<select value={profile.level} onChange={(e) => update("level", e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label>Weight (kg)<input value={profile.weight} onChange={(e) => update("weight", e.target.value)} /></label><label>Height (cm)<input value={profile.height} onChange={(e) => update("height", e.target.value)} /></label></div><button className="btn btn-red full" onClick={onClose}>Save Profile ✓</button></div></div>;
}

function WorkoutModal({ part, exerciseIndex, setExerciseIndex, onClose, onFinish }) {
  const list = plans[part] || plans.chest;
  const name = bodyParts.find((item) => item[0] === part)?.[1] || "Workout";
  const exercise = list[exerciseIndex];
  const progress = ((exerciseIndex + 1) / list.length) * 100;
  return <div className="modal-backdrop"><div className="modal workout-modal"><div className="workout-modal-head"><div><span className="eyebrow">LIVE SESSION</span><h2>{name} <em>day.</em></h2></div><button className="modal-close" onClick={onClose}>×</button></div><div className="session-progress"><span style={{width: `${progress}%`}} /></div><div className="exercise-stage"><div className="exercise-art"><div className="exercise-ring" /><span>FITLIFE</span><strong>{String(exerciseIndex + 1).padStart(2, "0")}</strong></div><div className="exercise-details"><small>EXERCISE {exerciseIndex + 1} OF {list.length}</small><h3>{exercise}</h3><p>Use a controlled range of motion, stable posture and consistent tempo. Stop if you feel sharp pain.</p><div className="exercise-stats"><div><b>4</b><span>SETS</span></div><div><b>8–12</b><span>REPS</span></div><div><b>90s</b><span>REST</span></div></div><div className="session-actions">{exerciseIndex > 0 && <button className="btn btn-ghost" onClick={() => setExerciseIndex((i) => i - 1)}>← Previous</button>}{exerciseIndex < list.length - 1 ? <button className="btn btn-red" onClick={() => setExerciseIndex((i) => i + 1)}>Complete & Next →</button> : <button className="btn btn-red" onClick={onFinish}>Finish Workout ✓</button>}</div></div></div></div></div>;
}

export default App;
