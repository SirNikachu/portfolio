import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  dataabout,
  meta,
  highlights,
  worktimeline,
  skills,
  services,
} from "../../content_option";

export const About = () => {
  const edu = dataabout.education;

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> About | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        {/* Bio + education */}
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">{dataabout.title}</h3>
            <div className="edu_card">
              <span className="edu_label">Education</span>
              <h5 className="edu_school">{edu.school}</h5>
              <p className="edu_degree">{edu.degree}</p>
              <p className="edu_minor">{edu.minor}</p>
              <p className="edu_meta">{edu.date} · {edu.location}</p>
            </div>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <div className="about_text">
              {dataabout.aboutme.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Col>
        </Row>

        {/* Highlights */}
        <div className="highlights sec_sp">
          {highlights.map((h, i) => (
            <div className="highlight" key={i}>
              <span className="highlight_value">{h.value}</span>
              <span className="highlight_label">{h.label}</span>
            </div>
          ))}
        </div>

        {/* Experience timeline */}
        <Row className="sec_sp">
          <Col lg="4">
            <h3 className="color_sec py-4">Experience</h3>
          </Col>
          <Col lg="8">
            <ol className="timeline">
              {worktimeline.map((job, i) => (
                <li
                  key={i}
                  className={`timeline_item${job.current ? " is_current" : ""}${job.upcoming ? " is_upcoming" : ""}`}
                >
                  <span className="timeline_dot" aria-hidden="true" />
                  <div className="timeline_head">
                    <span className="timeline_date">{job.date}</span>
                    {job.current && <span className="badge_pill">Current</span>}
                    {job.upcoming && <span className="badge_pill badge_upcoming">Upcoming</span>}
                  </div>
                  <h5 className="timeline_title">{job.jobtitle}</h5>
                  <p className="timeline_org">
                    {job.where}
                    {job.location && <span className="timeline_loc"> · {job.location}</span>}
                  </p>
                  {job.bullets && (
                    <ul className="timeline_bullets">
                      {job.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {job.tags && (
                    <div className="chip_row">
                      {job.tags.map((t) => (
                        <span className="chip chip_sm" key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                  {job.link && (
                    <Link to={job.link.to} className="timeline_link">
                      {job.link.label} →
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </Col>
        </Row>

        {/* Skills */}
        <Row className="sec_sp">
          <Col lg="4">
            <h3 className="color_sec py-4">Skills</h3>
          </Col>
          <Col lg="8">
            <div className="skill_groups">
              {skills.map((g) => (
                <div className="skill_group" key={g.group}>
                  <h6 className="skill_group_title">{g.group}</h6>
                  <div className="chip_row">
                    {g.items.map((s) => (
                      <span className="chip" key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>

        {/* Focus areas */}
        <Row className="sec_sp">
          <Col lg="4">
            <h3 className="color_sec py-4">What I Do</h3>
          </Col>
          <Col lg="8">
            <div className="focus_grid">
              {services.map((data, i) => (
                <div className="focus_card" key={i}>
                  <h5 className="service__title">{data.title}</h5>
                  <p className="service_desc">{data.description}</p>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
