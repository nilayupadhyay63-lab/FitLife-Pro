import React from "react";
import anatomyChart from "./assets/anatomy-chart.jpg";

const DATA = {
  chest:["CHEST","Pectoralis Major","Upper pecs • Mid pecs • Lower pecs",["Incline Bench Press","Flat Bench Press","Cable Fly","Chest Dips"]],
  back:["BACK","Latissimus Dorsi","Lats • Traps • Rhomboids",["Pull Ups","Lat Pulldown","Barbell Row","Seated Cable Row"]],
  shoulders:["SHOULDERS","Deltoids","Front • Lateral • Rear delts",["Overhead Press","Lateral Raise","Rear Delt Fly","Face Pull"]],
  biceps:["BICEPS","Biceps Brachii","Long head • Short head • Brachialis",["Incline Curl","Preacher Curl","Hammer Curl","Cable Curl"]],
  triceps:["TRICEPS","Triceps Brachii","Long • Lateral • Medial heads",["Overhead Extension","Cable Pushdown","Skull Crushers","Close Grip Press"]],
  legs:["LEGS","Quadriceps","Quads • Hamstrings • Adductors",["Back Squat","Leg Press","Romanian Deadlift","Leg Curl"]],
  glutes:["GLUTES","Gluteus Maximus","Glute max • Medius • Minimus",["Hip Thrust","Bulgarian Split Squat","Cable Kickback","Hip Abduction"]],
  calves:["CALVES","Gastrocnemius","Gastrocnemius • Soleus",["Standing Calf Raise","Seated Calf Raise","Leg Press Calf Raise","Single Leg Raise"]],
  abs:["CORE","Rectus Abdominis","Abs • Obliques • Transverse core",["Cable Crunch","Hanging Leg Raise","Ab Wheel","Russian Twist"]],
  forearms:["FOREARMS","Forearm Flexors","Flexors • Extensors • Brachioradialis",["Wrist Curl","Reverse Wrist Curl","Hammer Curl","Farmer Walk"]]
};

const activation = {
  chest:[92,88,76],back:[94,86,78],shoulders:[91,96,84],biceps:[94,89,76],
  triceps:[94,88,79],legs:[96,91,78],glutes:[97,82,71],calves:[94,89,61],
  abs:[94,86,78],forearms:[91,87,82]
};

export default function MuscleDiagram({bodyPart="chest"}) {
  const key = DATA[bodyPart] ? bodyPart : "chest";
  const d = DATA[key];
  const levels = activation[key];

  return (
    <section className="muscle-diagram-card">
      <div className="diagram-top">
        <div>
          <span className="eyebrow">VISUAL ANATOMY / 3D REFERENCE</span>
          <h2>{d[0]} <em>MUSCLE MAP</em></h2>
          <p>Use the supplied anatomy reference to understand the target region and training focus.</p>
        </div>
        <div className="scan-status"><span /> LIVE SCAN</div>
      </div>

      <div className="diagram-workspace">
        <div className="reference-viewport">
          <div className="scan-grid" />
          <div className="scan-line" />
          <img src={anatomyChart} alt="Detailed human muscle anatomy reference" />
          <div className="image-badge">FITLIFE / ANATOMY REF</div>
        </div>

        <div className="diagram-data">
          <div className="target-card">
            <small>PRIMARY TARGET</small>
            <h3>{d[1]}</h3>
            <p>{d[2]}</p>
            <div className="target-tags">
              {d[2].split(" • ").map((x) => <span key={x}>● {x}</span>)}
            </div>
          </div>

          <div className="activation-card">
            <div className="card-label"><span>ACTIVATION PROFILE</span><b>HIGH</b></div>
            {levels.map((n,i)=>(
              <div className="activation-row" key={i}>
                <div><span>{["Primary focus","Secondary focus","Stability / support"][i]}</span><b>{n}%</b></div>
                <div className="activation-track"><i style={{width:`${n}%`}} /></div>
              </div>
            ))}
          </div>

          <div className="exercise-focus">
            <small>RECOMMENDED MOVEMENTS</small>
            {d[3].map((exercise,i)=>(
              <div className="focus-exercise" key={exercise}>
                <span>{String(i+1).padStart(2,"0")}</span>
                <strong>{exercise}</strong>
                <b>→</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
