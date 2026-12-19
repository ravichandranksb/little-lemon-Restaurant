import { Link } from "react-router-dom";
import { TEAM_MEMBERS } from "../data/restaurantData";

export default function AboutPage() {
  return (
    <section className="section-block" aria-label="About Little Lemon">
      <div className="container">
        <div className="page-banner">
          <h1>Our Story & Chicago Roots</h1>
          <p>
            From a small kitchen to a West Loop neighborhood staple, Little Lemon
            celebrates Mediterranean hospitality.
          </p>
        </div>

        <div className="split-grid story-block">
          <div className="card">
            <h2>Two Brothers, One Culinary Vision</h2>
            <p>
              When Mario and Adrian opened Little Lemon in Chicago, their goal was simple:
              serve honest, sun-drenched Mediterranean cooking without unnecessary formality.
            </p>
            <p>
              Our recipes draw inspiration from Italian, Greek, and Turkish coastal kitchens,
              updated with seasonal produce from Illinois and Michigan farms.
            </p>
            <Link to="/booking" className="btn-primary">
              Book a Table With Us
            </Link>
          </div>

          <div className="card stats-card">
            <h3>By the Numbers</h3>
            <div className="stats-grid">
              <div>
                <strong>2014</strong>
                <span>Founded in Chicago</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Scratch Kitchen</span>
              </div>
              <div>
                <strong>4.9★</strong>
                <span>Guest Rating</span>
              </div>
              <div>
                <strong>35+</strong>
                <span>Regional Wines</span>
              </div>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h2>Meet the Culinary & Hospitality Team</h2>
          <div className="grid-4">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="card team-card">
                <div className="avatar-circle" aria-hidden="true">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3>{member.name}</h3>
                <p className="role-label">{member.role}</p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
