import React from "https://esm.sh/react@18.3.1";

const programs = [
  {
    title: "STEM Studios",
    description:
      "Hands-on robotics, electronics, coding, and maker labs for practical scientific thinking.",
  },
  {
    title: "Design & Innovation",
    description:
      "Students solve local challenges through design thinking, prototyping, and collaborative builds.",
  },
  {
    title: "Future Skills",
    description:
      "Communication, leadership, and problem-solving experiences that prepare students for tomorrow.",
  },
];

const stats = [
  { value: "6-12", label: "Grade coverage" },
  { value: "100%", label: "Activity-based sessions" },
  { value: "Pan-India", label: "School-ready implementation" },
];

export function App() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "header",
      { className: "site-header" },
      React.createElement(
        "nav",
        { className: "nav container" },
        React.createElement("div", { className: "brand" }, "India LearnX"),
        React.createElement(
          "a",
          { href: "#apply", className: "nav-cta" },
          "Book a Demo"
        )
      )
    ),
    React.createElement(
      "main",
      null,
      React.createElement(
        "section",
        { className: "hero section" },
        React.createElement(
          "div",
          { className: "container hero-content" },
          React.createElement("p", { className: "kicker" }, "For Classes 6-12 Across India"),
          React.createElement("h1", null, "Learning that students can see, build, and live."),
          React.createElement(
            "p",
            { className: "subtitle" },
            "India LearnX brings experiential learning into schools with immersive STEM, design, and life-skills programs that transform classrooms into innovation labs."
          ),
          React.createElement(
            "div",
            { className: "hero-actions" },
            React.createElement(
              "a",
              { href: "#apply", className: "btn btn-primary" },
              "Start with India LearnX"
            ),
            React.createElement(
              "a",
              { href: "#programs", className: "btn btn-secondary" },
              "Explore Programs"
            )
          )
        )
      ),
      React.createElement(
        "section",
        { id: "programs", className: "section programs" },
        React.createElement(
          "div",
          { className: "container" },
          React.createElement("h2", null, "Built for real-world understanding"),
          React.createElement(
            "p",
            { className: "section-copy" },
            "Every module is project-led, mentor-backed, and aligned to age-appropriate outcomes."
          ),
          React.createElement(
            "div",
            { className: "cards" },
            programs.map((program) =>
              React.createElement(
                "article",
                { className: "card", key: program.title },
                React.createElement("h3", null, program.title),
                React.createElement("p", null, program.description)
              )
            )
          )
        )
      ),
      React.createElement(
        "section",
        { className: "section stats" },
        React.createElement(
          "div",
          { className: "container stat-grid" },
          stats.map((stat) =>
            React.createElement(
              "div",
              { className: "stat-item", key: stat.value },
              React.createElement("strong", null, stat.value),
              React.createElement("span", null, stat.label)
            )
          )
        )
      ),
      React.createElement(
        "section",
        { id: "apply", className: "section cta" },
        React.createElement(
          "div",
          { className: "container cta-wrap" },
          React.createElement("h2", null, "Bring experiential learning to your school."),
          React.createElement(
            "p",
            null,
            "Partner with India LearnX to create engaging, measurable, and future-ready education for every student."
          ),
          React.createElement(
            "a",
            { href: "mailto:hello@indialearnx.com", className: "btn btn-primary" },
            "Contact India LearnX"
          )
        )
      )
    )
  );
}
