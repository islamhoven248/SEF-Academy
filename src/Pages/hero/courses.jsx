
import { Container } from "react-bootstrap";
import "./heros.css";
import { FaPhone } from "react-icons/fa";
import { Nav } from "react-bootstrap";


export default function CoursesSection() {
 

  const courses = [
    {
      tag: "Free course",
      tagColor: "#ffd93d",
      title: " JS for Programmers",
      desc: "Take this course meant for experienced programmers and learn Java, one of the world's most popular languages.",
      level: "Intermediate",
      time: "1 hour",
    },
    {
      tag: "Skill path",
      tagColor: "#ffd93d",
      title: "Html+Css",
      desc: "Master the core concepts covered in AP Computer Science A Exam and gain a solid understanding of programming.",
      level: "Beginner ",
      time: "19 hours",
    },
    {
      tag: "Skill path",
      tagColor: "#ffd93d",
      title: "Pass the Technical Interview with JS",
      desc: "Learn about computer science concepts, data structures, algorithms, and build implementations in modern JS.",
      level: "Intermediate",
      time: "19 hours",
    },
    {
      tag: "Course",
      tagColor: "#ffd93d",
      title: "Secure Coding Practices in JS",
      desc: "Learn secure coding in Java script. Identify and mitigate common threats like XSS, SQL injection, and more.",
      level: "Intermediate",
      time: "1 hour",
    }
    
  ];

  return (
    <Container>
      <section className="courses-container">
        <h2 className="section-title">No matter your goal, we have something for you</h2>
        <div className="courses-grid">
          {courses.map((course, idx) => (
            <div key={idx} className="course-card">
              <span
                className="course-tag"
                style={{ backgroundColor: course.tagColor }}
              >
                {course.tag}
              </span>
              <h4>{course.title}</h4>
              <p>{course.desc}</p>
              <div className="course-meta">
                <span>{course.level}</span>
                <span>{course.time}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="help-banner">
          <span>Want help figuring out what to learn?</span>
          <Nav.Link href="tel:+201234567890">
            <span>Technical Team </span>
              <FaPhone />
              
            </Nav.Link>
            
            
        </div>
      </section>
    </Container>
  );
}