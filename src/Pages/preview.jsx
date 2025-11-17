import React, { useEffect, useState } from "react";

function Preview() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("generatedResume");
    if (data) setResume(JSON.parse(data));
  }, []);

  const handleRemove = () => {
    localStorage.removeItem("generatedResume");
    setResume(null);
  };

  if (!resume) {
    return (
      <div className="container py-4">
        <h2 className="mb-4">Resume Preview</h2>
        <p className="text-muted">No resume generated yet.</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
      
        
      </div>

      <div className="card p-2" style={{ width: "600px" }}>
       
        <div className="d-flex">
          
          {/* Left Column */}
          <div
            className="col-4 p-3 border-end"
            style={{ backgroundColor: "#e4e0e0ff" }}
          >
            {resume.profile_picture_url && (
              <img
                src={resume.profile_picture_url}
                crossOrigin="anonymous"
                className="mx-auto d-block rounded-circle mb-2"
                style={{ width: 80, height: 80, objectFit: "cover" }}
                alt="Profile"
              />
            )}

            <div className="text-start mt-3">
              <p className="mb-1 d-flex align-items-center">
                {resume.phone}
              </p>
              <p className="mb-1 d-flex align-items-center">
                {resume.email}
              </p>
              <p className="d-flex align-items-center">{resume.address}</p>
            </div>

            <hr />

            <h6 className="text-uppercase mt-3">Skills</h6>
            <ul className="list-unstyled mb-0">
              {resume.skills.map((s, i) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>

            {resume.languages && resume.languages.length > 0 && (
              <>
                <hr />
                <h6 className="text-uppercase mt-3">Languages</h6>
                <ul className="list-unstyled mb-0">
                  {resume.languages.map((lang, i) => (
                    <li key={i}>{lang}</li>
                  ))}
                </ul>
              </>
            )}

            {resume.hobbies && resume.hobbies.length > 0 && (
              <>
                <hr />
                <h6 className="text-uppercase mt-3">Hobbies</h6>
                <ul className="list-unstyled mb-0">
                  {resume.hobbies.map((hobby, i) => (
                    <li key={i}>{hobby}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Right Column */}
          <div className="col-8 p-3">
            <div className="pb-1 pt-2">
              <h4 className="fw-bold mb-1">{resume.name}</h4>
              <p className="text-muted mb-2">{resume.job_role}</p>
            </div>

            <h6 className="text-uppercase mt-2 mb-1">About Me</h6>
            <hr className="my-1" />
            <p>{resume.summary}</p>

            <h6 className="text-uppercase mt-3 mb-1">Work Experience</h6>
            <hr className="my-1" />
            {resume.experience.map((exp, i) => (
              <div key={i} className="mb-2">
                <strong>{exp.role}</strong> — {exp.company}
                <div className="text-muted">
                  {exp.start_date} - {exp.end_date}
                </div>
                <p className="mb-1">{exp.description}</p>

                {exp.leadrole && (
                  <>
                    <strong>{exp.leadrole}</strong> — {exp.leadcompany}
                    <div className="text-muted">
                      {exp.leadstart_date} - {exp.leadend_date}
                    </div>
                    <p>{exp.leaddescription}</p>
                  </>
                )}
              </div>
            ))}

            <h6 className="text-uppercase mt-3 mb-1">Education</h6>
            <hr className="my-1" />
            <ul className="list-unstyled">
              {resume.education.map((edu, i) => (
                <li key={i} className="mb-2">
                  <strong>{edu.degree}</strong>
                  <br />
                  <span className="text-muted">
                    {edu.start_date} - {edu.end_date}
                  </span>
                  <br />
                  {edu.institution}
                  <br />
                  {edu.secdegree && (
                    <>
                      <strong>{edu.secdegree}</strong>
                      <br />
                      <span className="text-muted">
                        {edu.secstart_date} - {edu.secend_date}
                      </span>
                      <br />
                      {edu.secinstitution}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
         <button className="btn btn-secondary btn-sm" onClick={handleRemove}>
          Remove Resume
        </button>
      </div>
    </div>
  );
}

export default Preview;
