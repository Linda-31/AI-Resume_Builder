import React, { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";

function Generate() {
  const [jobRole, setJobRole] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resume, setResume] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editableResume, setEditableResume] = useState(null);
  const resumeRef = useRef();
  const jobSectionRef = useRef(null);


  useEffect(() => {
    const data = localStorage.getItem("generatedResume");
    if (data) setResume(JSON.parse(data));
  }, []);


  useEffect(() => {
    if (resume) localStorage.setItem("generatedResume", JSON.stringify(resume));
  }, [resume]);

  const scrollToForm = () => {
    const offset = 100;
    const top = jobSectionRef.current.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setResume(null);

    const skillsList = skills.split(",").map((s) => s.trim());

    try {
      const res = await fetch("http://localhost:5000/api/generate_resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_role: jobRole, skills: skillsList }),
      });

      if (!res.ok) throw new Error("Error generating resume");
      setResume(await res.json());
    } catch (err) {
      setError("⚠ Failed to generate resume. Try again.");
    } finally {
      setLoading(false);
    }
  };


  const handleEdit = () => {
    setEditableResume({ ...resume });
    setIsEditing(true);
  };


  const handleSave = () => {
    setResume(editableResume);
    localStorage.setItem("generatedResume", JSON.stringify(editableResume));
    setIsEditing(false);
  };


  const handleChange = (section, field, value, index = null) => {
    const updated = { ...editableResume };
    if (index !== null) {
      updated[section][index][field] = value;
    } else {
      updated[section] = value;
    }
    setEditableResume(updated);
  };


  const downloadPDF = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true, allowTaint: true, });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save(`${resume.name}_Resume.pdf`);
  };

  return (
    <div className="container py-4">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-badge">AI Resume Builder</span>
          <h1>The only AI Resume Builder you'll ever need.</h1>
          <p>
            Whether you're updating an old resume or starting from scratch, it
            will make sure your skills and experiences are showcased in the best
            light possible. It's the only resume tool you'll ever need to
            accelerate your career journey and secure your dream job.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={scrollToForm}>Create my resume</button>
            <button className="secondary-btn">Start from a template</button>
          </div>
        </div>
      </div>
      <div className="work">

        <div className="hero-content">
          <span className="hero-badge">How it works</span>
          <h1>How to use our AI Resume Builder for free</h1>
          <p>
            Use ResumeBuild to effortlessly customize and create standout resumes for each job application. Our tool offers a variety of ATS-friendly templates, easy resume importing, AI-generated resume bullet points, summaries, cover letters, and easy free PDF downloading.
          </p>

        </div>
      </div>
      <div className="container my-5">
        <div className="row align-items-center">

          <div className="col-md-7">
            <div className="step p-4">
              <div className="hero-content">
                <span className="hero-badge py-2 mb-3">Step 1</span>

                <h1 className="h3 fw-bold">Import Basic Information</h1>

                <p className="text-muted">
                  Provide your industry, professional experience, and the job role you are aiming for,
                  along with your key skills. AI Resume Builder can tailor your resume and highlight
                  your qualifications based on the selected job role and skills.
                </p>

                <ul className="list-unstyled">
                  <li className="d-flex align-items-center mb-2">
                    <img src="/images/check.png" alt="Job Role" style={{ width: "20px", marginRight: "8px" }} />
                    Job Role
                  </li>
                  <li className="d-flex align-items-center">
                    <img src="/images/check.png" alt="Key Skills" style={{ width: "20px", marginRight: "8px" }} />
                    Key Skills
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-5 text-center">
            <img
              src="/images/resume (1).png"
              alt="Illustration"
              className="img-fluid"
              style={{ maxHeight: "300px" }}
            />
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row align-items-center">


          <div className="col-md-5 text-center">
            <img
              src="/images/resume (2).png"
              alt="AI Writing Illustration"
              className="img-fluid"
              style={{ maxHeight: "300px" }}
            />
          </div>


          <div className="col-md-7">
            <div className="step p-4">
              <div className="hero-content">
                <span className="hero-badge py-2 mb-3">Step 2</span>

                <h1 className="h3 fw-bold">Let AI write based on your experience</h1>

                <p className="text-muted">
                  Begin by entering the job title and the company name. If you're struggling with writer's block, don't worry.
                  Our fine-tuned AI model is trained to generate powerful bullet points that align perfectly with your career profile.
                </p>

                <ul className="list-unstyled">
                  <li className="d-flex align-items-center mb-2">
                    <img src="/images/check.png" alt="AI Bullet" style={{ width: "20px", marginRight: "8px" }} />
                    AI Bullet Point Generation
                  </li>
                  <li className="d-flex align-items-center mb-2">
                    <img src="/images/check.png" alt="AI Summary" style={{ width: "20px", marginRight: "8px" }} />
                    AI Summary Generator
                  </li>
                  <li className="d-flex align-items-center">
                    <img src="/images/check.png" alt="AI Profile" style={{ width: "20px", marginRight: "8px" }} />
                    AI Profile Image Generator
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>


      <div className="container my-5">
        <div className="row align-items-center">

          <div className="col-md-7">
            <div className="step p-4">
              <div className="hero-content">
                <span className="hero-badge py-2 mb-3">Step 3</span>

                <h1 className="h3 fw-bold">Download and apply</h1>

                <p className="text-muted">
                  Download your resume in one click for applying to jobs for any job application process.
                </p>

                <ul className="list-unstyled">
                  <li className="d-flex align-items-center mb-2">
                    <img src="/images/check.png" alt="Download" style={{ width: "20px", marginRight: "8px" }} />
                    Download as PDF
                  </li>
                  <li className="d-flex align-items-center">
                    <img src="/images/check.png" alt="ATS Optimized" style={{ width: "20px", marginRight: "8px" }} />
                    ATS Optimized
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-5 text-center">
            <img
              src="/images/resume.png"
              alt="Download Illustration"
              className="img-fluid"
              style={{ maxHeight: "300px" }}
            />
          </div>
        </div>
      </div>

      <div className="row" ref={jobSectionRef}>
        <h1 style={{ textAlign: "center", marginBottom: "60px" }}>Resume Generation</h1>
        <aside className="col-md-4 p-5 bg-dark rounded-4">
          <motion.img
            src="/images/robot.png"
            alt="Job Icon"
            style={{ width: "240px", marginBottom: "20px", marginTop: "70px" }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
            }}
          /><br></br>

          <label className="form-label fw-semibold" style={{ color: "white", fontSize: "18px" }}>Job Role</label>
          <input
            className="form-control mb-3"
            value={jobRole}
            placeholder="Web Developer"
            onChange={(e) => setJobRole(e.target.value)}
          />

          <label className="form-label fw-semibold" style={{ color: "white", fontSize: "18px" }}>Skills</label>
          <input
            className="form-control mb-3"
            value={skills}
            placeholder="skills"
            onChange={(e) => setSkills(e.target.value)}
          />


          <motion.button
            className="btn w-100 mb-3"
            onClick={handleGenerate}
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #1253c4, #5592e7ff)",
              color: "white",
              height: "45px",
              borderRadius: "22px",
              marginTop: "22px",
              fontSize: "18px",
              border: "none",
            }}
            whileHover={{ scale: 1 }}
            whileTap={{ scale: 0.95, opacity: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            ⚡ {loading ? "Generating..." : "Generate Resume"}
          </motion.button>


          {error && <div className="alert alert-danger">{error}</div>}
        </aside>


        <div className="col-md-8 ">

          {resume ? (
            <div ref={resumeRef} className="card shadow p-4 rounded-4">
              {!isEditing ? (

                <div className="d-flex">

                  <div className="col-4 p-4 border-end" style={{ backgroundColor: "#e4e0e0ff" }}>
                    {resume.profile_picture_url && (
                      <img
                        src={resume.profile_picture_url}
                        crossOrigin="anonymous"
                        className="mx-auto d-block rounded-circle mb-3"
                        style={{ width: 120, height: 120, objectFit: "cover" }}
                        alt="Profile"
                      />
                    )}


                    <div className="text-start mt-5">
                      <p className="small mb-1 d-flex align-items-center">
                        <img src="/Images/phone.png" alt="phone" style={{ width: "16px", marginRight: "8px" }} />
                        {resume.phone}
                      </p>
                      <p className="small mb-1 d-flex align-items-center">
                        <img src="/Images/email.png" alt="email" style={{ width: "16px", marginRight: "8px" }} />
                        {resume.email}
                      </p>
                      <p className="small d-flex align-items-center">
                        <img src="/Images/location.png" alt="address" style={{ width: "16px", marginRight: "8px" }} />
                        {resume.address}
                      </p>
                    </div>

                    <hr />


                    <h6 className="text-uppercase mt-5">Skills</h6>
                    <ul className="list-unstyled">
                      {resume.skills.map((s, i) => (
                        <li key={i} className="small">• {s}</li>
                      ))}
                    </ul>

                    <hr />

                    {resume.languages && resume.languages.length > 0 && (
                      <>
                        <h6 className="text-uppercase mt-5">Languages</h6>
                        <ul className="list-unstyled">
                          {resume.languages.map((lang, i) => (
                            <li key={i} className="small">{lang}</li>
                          ))}
                        </ul>
                        <hr />
                      </>
                    )}


                    {resume.hobbies && resume.hobbies.length > 0 && (
                      <>
                        <h6 className="text-uppercase mt-5">Hobbies</h6>
                        <ul className="list-unstyled">
                          {resume.hobbies.map((hobby, i) => (
                            <li key={i} className="small">{hobby}</li>
                          ))}
                        </ul>

                      </>
                    )}
                  </div>


                  <div className="col-8 p-4">

                    <div className="pb-2 pt-4">
                      <h2 className="fw-bold">{resume.name}</h2>
                      <p className="text-muted">{resume.job_role}</p>
                    </div>

                    <h6 className="text-uppercase mt-3">About Me</h6>
                    <hr />
                    <p className="small">{resume.summary}</p>


                    <h6 className="text-uppercase mt-5">Work Experience</h6>
                    <hr />
                    {resume.experience.map((exp, i) => (
                      <div key={i} className="mb-3">
                        <strong>{exp.role}</strong> — {exp.company}
                        <div className="text-muted small">
                          {exp.start_date} - {exp.end_date}
                        </div>
                        <p className="small">{exp.description}</p>
                        <strong>{exp.leadrole}</strong> — {exp.leadcompany}
                        <div className="text-muted small">
                          {exp.leadstart_date} - {exp.leadend_date}
                        </div>
                        <p className="small">{exp.leaddescription}</p>

                      </div>

                    ))}

                    <h6 className="text-uppercase mt-5">Education</h6>
                    <hr />
                    <ul className="list-unstyled">
                      {resume.education.map((edu, i) => (
                        <li key={i} className="small mb-2">
                          <strong>{edu.degree}</strong>
                          <br />
                          <span className="text-muted">
                            {edu.start_date} - {edu.end_date}
                          </span>
                          <br />
                          {edu.institution}
                          <br />
                          <strong>{edu.secdegree}</strong>
                          <br />
                          <span className="text-muted">
                            {edu.secstart_date} - {edu.secend_date}
                          </span>
                          <br />
                          {edu.secinstitution}
                        </li>
                      ))}
                    </ul>



                  </div>
                </div>

              ) : (
                <>
                  <div className="mb-3 text-center">
                    {editableResume.profile_picture_url && (
                      <img
                        src={editableResume.profile_picture_url}
                        alt="Profile"
                        className="rounded-circle mb-2"
                        style={{ width: 120, height: 120, objectFit: "cover" }}
                      />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => {
                            setEditableResume({
                              ...editableResume,
                              profile_picture_url: reader.result,
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                  <input
                    className="form-control mb-2"
                    value={editableResume.name}
                    onChange={(e) => handleChange("name", null, e.target.value)}
                  />


                  <input
                    className="form-control mb-2"
                    value={editableResume.job_role}
                    onChange={(e) => handleChange("job_role", null, e.target.value)}
                  />


                  <textarea
                    className="form-control mb-2"
                    value={editableResume.summary}
                    onChange={(e) => handleChange("summary", null, e.target.value)}
                  />

                  <h5>Skills</h5>
                  {editableResume.skills.map((skill, i) => (
                    <input
                      key={i}
                      className="form-control mb-2"
                      value={skill}
                      onChange={(e) => {
                        const updated = [...editableResume.skills];
                        updated[i] = e.target.value;
                        setEditableResume({ ...editableResume, skills: updated });
                      }}
                    />
                  ))}


                  <h5>Experience</h5>
                  {editableResume.experience.map((exp, i) => (
                    <div key={i} className="border p-2 mb-2 rounded">
                      <input
                        className="form-control mb-2"
                        value={exp.role}
                        onChange={(e) => handleChange("role", i, e.target.value, "experience")}
                      />
                      <input
                        className="form-control mb-2"
                        value={exp.company}
                        onChange={(e) => handleChange("company", i, e.target.value, "experience")}
                      />
                      <div className="d-flex gap-2">
                        <input
                          className="form-control mb-2"
                          placeholder="Start Date"
                          value={exp.start_date}
                          onChange={(e) => handleChange("experience", "start_date", e.target.value, i)}
                        />
                        <input
                          type="text"
                          className="form-control mb-2"
                          value={exp.end_date}
                          onChange={(e) => handleChange("experience", "end_date", e.target.value, i)}
                        />
                      </div>
                      <textarea
                        className="form-control mb-2"
                        value={exp.description}
                        onChange={(e) => handleChange("description", i, e.target.value, "experience")}
                      />
                    </div>
                  ))}


                  <h5>Education</h5>
                  {editableResume.education.map((edu, i) => (
                    <div key={i} className="border p-2 mb-2 rounded">
                      <input
                        className="form-control mb-2"
                        value={edu.degree}
                        onChange={(e) => handleChange("degree", i, e.target.value, "education")}
                      />
                      <input
                        className="form-control mb-2"
                        value={edu.institution}
                        onChange={(e) => handleChange("institution", i, e.target.value, "education")}
                      />
                      <div className="d-flex gap-2">
                        <input
                          className="form-control mb-2"
                          value={edu.start_date}
                          onChange={(e) => handleChange("education", "start_date", e.target.value, i)}
                        />
                        <input
                          className="form-control mb-2"
                          value={edu.end_date}
                          onChange={(e) => handleChange("education", "end_date", e.target.value, i)}
                        />
                      </div>
                    </div>
                  ))}
                  <h5 className="mt-4">Contact Details</h5>
                  <input
                    className="form-control mb-2"
                    value={editableResume.phone}
                    onChange={(e) => handleChange("phone", null, e.target.value)}
                    placeholder="Phone"
                  />
                  <input
                    className="form-control mb-2"
                    value={editableResume.email}
                    onChange={(e) => handleChange("email", null, e.target.value)}
                    placeholder="Email"
                  />
                  <input
                    className="form-control mb-2"
                    value={editableResume.address}
                    onChange={(e) => handleChange("address", null, e.target.value)}
                    placeholder="Address"
                  />


                  <h5 className="mt-4">Languages</h5>
                  {editableResume.languages?.map((lang, i) => (
                    <div key={i} className="d-flex gap-2 mb-2">
                      <input
                        className="form-control"
                        value={lang}
                        onChange={(e) => {
                          const updated = [...editableResume.languages];
                          updated[i] = e.target.value;
                          setEditableResume({ ...editableResume, languages: updated });
                        }}
                      />
                      <button
                        className="btn btn-sm"
                        style={{
                          background: "linear-gradient(135deg, #b8ddecff, #0ea5e9)",
                        }}
                        onClick={() => {
                          const updated = editableResume.languages.filter((_, idx) => idx !== i);
                          setEditableResume({ ...editableResume, languages: updated });
                        }}
                      > <i className="bi bi-trash"></i></button>
                    </div>
                  ))}
                  <button
                    className="custom-btn-outline btn-sm mb-3"
                    onClick={() => setEditableResume({
                      ...editableResume,
                      languages: [...(editableResume.languages || []), ""],
                    })}
                  >+ Add Language</button>


                  <h5>Hobbies</h5>
                  {editableResume.hobbies?.map((hobby, i) => (
                    <div key={i} className="d-flex gap-2 mb-2">
                      <input
                        className="form-control"
                        value={hobby}
                        onChange={(e) => {
                          const updated = [...editableResume.hobbies];
                          updated[i] = e.target.value;
                          setEditableResume({ ...editableResume, hobbies: updated });
                        }}
                      />
                      <button
                        className="btn btn-sm"
                        style={{
                          background: "linear-gradient(135deg, #b8ddecff, #0ea5e9)",
                        }}
                        onClick={() => {
                          const updated = editableResume.hobbies.filter((_, idx) => idx !== i);
                          setEditableResume({ ...editableResume, hobbies: updated });
                        }}
                      ><i className="bi bi-trash"></i></button>
                    </div>
                  ))}
                  <button
                    className="custom-btn-outline btn-sm mb-3"
                    onClick={() => setEditableResume({
                      ...editableResume,
                      hobbies: [...(editableResume.hobbies || []), ""],
                    })}
                  >+ Add Hobby</button>
                  <div className="d-flex gap-5">
                    <button className="px-4 py-2 text-white border-0" style={{
                      background: "linear-gradient(135deg, #f8b7e3ff, #8d0fa3ff)",
                      borderRadius: "6px",
                    }} onClick={handleSave}>
                      Save
                    </button>
                    <button className="px-4 py-2 text-white border-0 ms-2" style={{
                      background: "linear-gradient(135deg, #b1a7adff, #666366ff)",
                      borderRadius: "6px",
                    }} onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <p className="text-muted" style={{

            }}>Created Your new Resume!😊.</p>
          )}

        </div>
        <div className="mt-4 d-flex gap-3 justify-content-end">
          <button className="custom-btn" onClick={handleEdit}>Edit</button>
          <button className="custom-btn-outline" onClick={downloadPDF}>Download PDF</button>
        </div>
      </div>

    </div>
  );
}

export default Generate;
