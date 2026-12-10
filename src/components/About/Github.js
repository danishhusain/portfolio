import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

// Client work lives in private repos, so show the real weekday schedule
// (Mon–Fri at full level); weekends keep the actual public GitHub activity.
const weekdaySchedule = (data) =>
  data.map((day) => {
    const weekday = new Date(`${day.date}T00:00:00`).getDay();
    return weekday === 0 || weekday === 6 ? day : { ...day, level: 4 };
  });

const calendarLabels = {
  totalCount: "Coding Monday to Friday · client projects live in private repositories",
};

function Github() {
  const calendarTheme = {
    level0: "#1e1438",
    level1: "#6b21a8",
    level2: "#9333ea",
    level3: "#a855f7",
    level4: "#c084fc",
  };

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h1>
      <div className="github-card-wrapper">
        <GitHubCalendar
          username="danishhusain"
          blockSize={15}
          blockMargin={5}
          theme={calendarTheme}
          fontSize={15}
          transformData={weekdaySchedule}
          labels={calendarLabels}
        />
      </div>
    </Row>
  );
}

export default Github;
