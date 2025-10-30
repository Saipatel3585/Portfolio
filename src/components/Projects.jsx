import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        <article className="project">
          <h3>Ecommerce Order Management System</h3>
          <p>Full-stack Python-MySQL system managing products, orders and invoices.</p>
          <a href="https://github.com/Saipatel3585/Ecommerce-Order-Management-System" target="_blank" rel="noopener noreferrer">
            View Repo
          </a>
        </article>

        <article className="project">
          <h3>Employee Performance Management System</h3>
          <p>CLI tool for managing employee data and tracking KPIs.</p>
          <a href="https://github.com/Saipatel3585/Employee-Performance-Management-System" target="_blank" rel="noopener noreferrer">
            View Repo
          </a>
        </article>

        <article className="project">
          <h3>AWS 3-Tier Web App Deployment</h3>
          <p>Scalable web app deployed on AWS using EC2, RDS and S3.</p>
          <a href="https://github.com/Saipatel3585/AWS_3-Tier_Web_Application_Deployment" target="_blank" rel="noopener noreferrer">
            View Repo
          </a>
        </article>

        <article className="project">
          <h3>Amazon SageMaker Recommendation System</h3>
          <p>Built and deployed a recommendation system using SageMaker.</p>
          <a href="https://github.com/Saipatel3585/Amazon-SageMaker-Recommendation-System" target="_blank" rel="noopener noreferrer">
            View Repo
          </a>
        </article>
      </div>
    </section>
  );
};

export default Projects;
