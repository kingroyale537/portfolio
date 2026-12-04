import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>OWNER</h4>
                <h5>RTX DIGITAL</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              We are a creative digital firm focused on building modern websites, apps, and brand experiences that help businesses grow. Combining design, technology, and strategy, we create fast, impactful, and user-focused digital solutions tailored to every brand’s vision.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelancer</h4>
                <h5>2+ years · Upwork</h5>
              </div>
              <h3>2023–25</h3>
            </div>
            <p>
With 5+ years of experience in web and software development, I’ve worked with clients across multiple industries to build modern websites, web applications, custom software, and digital solutions. I specialize in creating responsive, high-performance, and visually engaging products tailored to business needs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Front end developer</h4>
                <h5>Fiverr </h5>
              </div>
              <h3>2022–23</h3>
            </div>
            <p>
Worked as a Front-End Developer on Fiverr, creating modern, responsive, and user-friendly websites for clients across different industries. Specialized in building clean UI designs, interactive web experiences, and optimized frontend interfaces using modern technologies. Focused on delivering high-quality work, smooth user experiences, fast performance, and maintaining strong client communication throughout projects.

            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic designer</h4>
                <h5>Guru</h5>
              </div>
              <h3>2020-22</h3>
            </div>
            <p>

Worked as a Graphic Designer on Guru, creating visually engaging designs for clients across various industries. Specialized in branding, logo design, social media graphics, and marketing materials. Focused on delivering high-quality, creative solutions that effectively communicate brand messages and resonate with target audiences while maintaining strong client communication throughout projects.

            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
