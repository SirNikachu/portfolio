import React from "react";
import { Link } from "react-router-dom";
import "./project.css";

const media = (file) => `${process.env.PUBLIC_URL}/media/${file}`;

const gridImg = {
  width: "100%",
  height: "260px",
  objectFit: "cover",
  borderRadius: "12px",
};

const figureStyle = { margin: "20px 0" };
const fullImg = { width: "100%", borderRadius: "12px", display: "block" };
const captionStyle = { fontSize: "0.85rem", opacity: 0.7, marginTop: "8px", textAlign: "center" };

function Figure({ file, alt, caption, maxHeight }) {
  return (
    <figure style={figureStyle}>
      <img
        src={media(file)}
        alt={alt}
        style={maxHeight ? { ...fullImg, maxHeight, objectFit: "contain", margin: "0 auto" } : fullImg}
      />
      {caption && <figcaption style={captionStyle}>{caption}</figcaption>}
    </figure>
  );
}

export default function CrabProject() {
  return (
    <div className="project-page">
      <div className="container">
        <Link to="/portfolio" className="back-link">← Back to Portfolio</Link>

        <div className="project-header">
          <h1>C.R.A.B. – Ball-Hoarding Robotic Boat</h1>
          <p className="project-subtitle">
            Collaborative Robotics at BlueTech · MITRE · Team Kraken · Summer 2026
          </p>
          <div className="project-tags">
            {["Arduino", "C++", "CAD", "Vacuum Forming", "3D Printing", "Servo Control", "RC Systems"].map(t => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* Hero — assembled boat */}
        <div className="project-hero">
          <img
            src={media("crab_side.jpg")}
            alt="Assembled CRAB boat with forklift-style lift and sealed electronics box"
            className="hero-img"
          />
        </div>

        <div className="project-body">

          <section className="project-section">
            <h2>Overview</h2>
            <p>
              C.R.A.B. (Collaborative Robotics at BlueTech) is a summer robotics challenge at MITRE
              where teams design, build, and program a remote-controlled boat to compete in a pool
              full of floating balls. Our team, Team Kraken, was assigned the "Hoard" role: collect
              balls and keep as many of them as possible on a floating goal platform, while using
              defense and offense mechanisms against other boats.
            </p>
            <p>
              The boat had to remain lightweight and stable enough to pass leak and float tests, and
              had to fit inside an 18" × 18" × 12" box at the start of the match. Over the summer we
              took it from paper sketches through CAD, a vacuum-formed hull, custom electronics, and
              RC control code.
            </p>
          </section>

          <div className="media-grid">
            <img src={media("crab_arena.jpg")} alt="Pool arena with floating balls and the noodle-ringed goal platform" style={gridImg} />
            <img src={media("crab_arena2.jpg")} alt="Goal platform with balls hoarded inside" style={gridImg} />
          </div>

          <section className="project-section">
            <h2>Brainstorming</h2>
            <p>
              We started by looking at how real machines move objects: a shrimp-boat net collector,
              a water-mill style spinning intake that flicks balls up a ramp, and an elevator or
              forklift. Our sketches explored a catamaran hull with a center conveyor and a folding
              lip that releases stored balls onto the platform, as well as motor-powered roller
              intakes with a mirrored gear train.
            </p>
            <Figure
              file="crab_sketches.jpg"
              alt="Hand sketches and whiteboard drawings of intake concepts"
              caption="Early concept sketches: spinning mill intake, conveyor tray, and roller intake ideas"
            />
          </section>

          <section className="project-section">
            <h2>Hull Design – Iteration 1</h2>
            <p>
              The first CAD model was a twin-hull boat with a channel between the pontoons so the
              boat could drive over a ball and pull it in from underneath, with the electronics box
              on deck and the propeller motors mounted at the stern.
            </p>
            <Figure
              file="crab_cad_v1.jpg"
              alt="CAD renders of hull iteration 1 from several angles"
              caption="Iteration 1 CAD — twin-hull design meant to drive over balls"
            />
            <p>
              Buoyancy testing exposed a tricky loop: intake performance depended heavily on the
              waterline and clearance, but every intake part we added made the boat heavier and pushed
              it lower. Testing showed it sat too low to reliably drive over the balls. After
              finalizing the hull shape, we 3D printed a mold and vacuum formed the hull from it.
            </p>
            <div className="media-grid">
              <img src={media("crab_waterline.jpg")} alt="CAD render showing the boat's waterline" style={{ ...gridImg, objectFit: "contain", background: "#fff" }} />
              <img src={media("crab_mold.jpg")} alt="3D-printed mold for vacuum forming the hull" style={gridImg} />
            </div>
          </section>

          <div className="media-grid">
            <img src={media("crab_hull_top.jpg")} alt="Top-down view of the vacuum-formed hull showing the center channel" style={gridImg} />
            <img src={media("crab_hull_angle.jpg")} alt="Vacuum-formed hull held at an angle" style={gridImg} />
          </div>

          <section className="project-section">
            <h2>Iteration 2 – The Forklift</h2>
            <p>
              The updated problem: the boat was now too low to pick up balls from underneath, and the
              size box left only about 2" of room on each side and in front, which severely limited
              what we could add. We redesigned around a front-mounted, forklift-style lift: a slotted
              3D-printed scoop on two arms, driven by mirrored servos in printed housings on the deck.
            </p>
            <Figure
              file="crab_cad_v2.jpg"
              alt="CAD renders of iteration 2 with the forklift lift"
              caption="Iteration 2 CAD — servo-driven forklift lift on the bow"
            />
            <Figure
              file="crab_build_v2.jpg"
              alt="Photos of the iteration 2 build: boat, printed lift, and servo housings"
              caption="Iteration 2 build — sealed electronics box, printed lift, and servo housings"
            />
            <p>
              Float testing showed the boat still sank too far, so we added pool noodles under the
              hull to raise it and keep it further above the bottom.
            </p>
            <Figure
              file="crab_float.jpg"
              alt="Pool noodle flotation added under the hull"
              caption="Pool-noodle flotation added under the hull"
              maxHeight="420px"
            />
          </section>

          <section className="project-section">
            <h2>Wiring the Circuit</h2>
            <p>
              We started from the provided circuit: an Arduino UNO, an L293D H-bridge driving the two
              propeller motors, an RC receiver, and a single 7.4V battery, with the Arduino supplying
              a 5V rail for peripherals. Powering the servos from the Arduino's 5V rail caused
              problems, so we bought a buck converter to step a second battery down to 5V and power
              that rail on its own. Separate batteries for the motors and the servos/sensors fixed
              the power-draw issues.
            </p>
            <div className="media-grid">
              <img src={media("crab_circuit_diagram.jpg")} alt="Breadboard diagram of the provided circuit" style={{ ...gridImg, objectFit: "contain", background: "#fff" }} />
              <img src={media("crab_perfboard.jpg")} alt="Hand-soldered perfboard version of the circuit" style={gridImg} />
            </div>
            <p>
              Once both motors and the servos worked reliably, we moved the circuit onto a perfboard,
              but cold solder joints kept breaking and needed constant re-soldering. We added a DIP
              socket for the H-bridge, then switched to an Elegoo prototyping shield for the UNO,
              whose built-in mini breadboard made the H-bridge much easier to wire. Fitting
              everything in the waterproof box was one of the biggest challenges, so we cut the
              breadboard down to just the power rail we needed.
            </p>
            <Figure
              file="crab_circuit_box.jpg"
              alt="Finished circuit packed inside the waterproof box"
              caption="Finished circuit: two batteries, buck converter, and UNO with prototyping shield"
              maxHeight="520px"
            />
          </section>

          <section className="project-section">
            <h2>Programming</h2>
            <div className="project-bullets">
              <div className="bullet-item">
                <span className="bullet-icon">📡</span>
                <div>
                  <strong>Controller Setup &amp; Pin Planning</strong>
                  <p>
                    We paired a RadioLink controller with its receiver, which took several tries with
                    the receiver's pairing button. We then found that Arduino pins overlap between
                    libraries. For example, the Servo library stops pins 9 and 10 from being used for
                    PWM, so we had to redo our pin layout.
                  </p>
                </div>
              </div>
              <div className="bullet-item">
                <span className="bullet-icon">🎮</span>
                <div>
                  <strong>Tank-Control Drive</strong>
                  <p>
                    Each stick sends a PWM pulse to the Arduino, which converts it into a motor speed
                    from −255 to +255: left stick to the left motor, right stick to the right. Center is
                    about 1500 µs, so we added a deadband to ignore stick jitter. The motors beeped at
                    low PWM values because they got power but not enough to spin, so the code jumps to a
                    minimum speed as soon as the stick leaves the deadband.
                  </p>
                </div>
              </div>
              <div className="bullet-item">
                <span className="bullet-icon">🦾</span>
                <div>
                  <strong>Lift Control</strong>
                  <p>
                    Channel 5 drives the forklift with two mirrored servos that move together in
                    opposite directions. Instead of jumping straight to a position, the code steps a
                    saved <code>liftAngle</code> variable and limits it to a safe 30°–135° range, so the
                    lift can't over-rotate, bind, or damage the servos.
                  </p>
                </div>
              </div>
              <div className="bullet-item">
                <span className="bullet-icon">🔔</span>
                <div>
                  <strong>Buzzer &amp; Status LEDs</strong>
                  <p>
                    The servos often stalled and slipped out of position, so we added a buzzer that
                    beeps whenever a servo moves past its intended angle. Two LEDs light up whenever
                    the propellers are enabled, which made it much faster to debug times when the
                    propellers wouldn't spin.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="project-section">
            <h2>Sensors We Evaluated</h2>
            <p>
              We set up a Pixy camera with color signatures for all three ball types and tested it at
              different angles and in different lighting. Its range was limited, and depending on the
              lighting it could struggle to track the balls. An ultrasonic sensor had a minimum range
              of about 20 cm and gave inconsistent readings, so we left both out of the final build.
            </p>
            <Figure
              file="crab_pixy.jpg"
              alt="Pixy camera view tracking three color signatures"
              caption="Pixy camera tracking color signatures for each ball"
              maxHeight="420px"
            />
          </section>

          <section className="project-section">
            <h2>Final Product</h2>
            <Figure
              file="crab_final.jpg"
              alt="Final CRAB boat in the pool next to its CAD model"
              caption="The finished boat in the pool, next to its final CAD model"
            />
            <div className="media-grid">
              <img src={media("crab_front.jpg")} alt="Front view of the CRAB forklift lift and servo housings" style={gridImg} />
              <img src={media("crab_rear.jpg")} alt="Rear view showing sealed electronics box and propellers" style={gridImg} />
            </div>
            <img
              src={media("crab_team.jpg")}
              alt="Nikith holding the finished CRAB boat in the lab"
              style={{ width: "100%", maxHeight: "640px", objectFit: "cover", objectPosition: "center 40%", borderRadius: "12px", marginTop: "16px" }}
            />
          </section>

          <section className="project-section">
            <h2>Tech Stack</h2>
            <div className="tech-stack">
              {["Arduino UNO / C++", "L293D H-Bridge", "Buck Converter", "RadioLink RC", "Servo Motors", "Pixy Camera", "Ultrasonic Sensor", "CAD Modeling", "Vacuum Forming", "3D Printing"].map(t => (
                <span className="tech-item" key={t}>{t}</span>
              ))}
            </div>
          </section>

        </div>

        <div className="project-nav">
          <Link to="/projects/drone" className="nav-btn">
            Next: Autonomous Drone →
          </Link>
        </div>
      </div>
    </div>
  );
}
