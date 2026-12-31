
const educationData = [
  {
    year: "2024 – 2028",
    degree: "B.Tech – Computer Science / IT",
    institute: "PTLR College of Technology",
    board: "Maharshi Dayanand University (MDU)",
    status: "Currently Pursuing",
  },
  {
    year: "2024",
    degree: "Senior Secondary (12th)",
    institute: "Govt. Model Sanskriti Senior Secondary School",
    board: "CBSE Board",
    location: "Sector 55, Faridabad",
    status: "Completed",
  },
  {
    year: "2022",
    degree: "Secondary (10th)",
    institute: "Modern Vishwas Public Senior Secondary School",
    board: "HBSE Board",
    location: "Dadua Colony, Faridabad",
    status: "Completed",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <div className="education-heading">
          <span className="section-label">MY QUALIFICATIONS</span>
          <h2>Education <span>Journey</span></h2>
          <p>My academic background and educational journey.</p>
        </div>

        <div className="education-timeline">
          {educationData.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-marker">🎓</div>

              <div className="education-content">
                <span className="education-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.institute}</h4>
                <p>{item.board}</p>
                {item.location && <p>{item.location}</p>}
                <span className="education-status">{item.status}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;
