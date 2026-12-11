// 이 객체만 고치면 소개와 프로젝트 카드가 함께 바뀝니다.
const portfolio = {
  name: "소율",
  introduction: "AI로 필요한 것을 직접 만드는 소율",
  courseName: "과정 이름 입력 예정",
  coursePeriod: "기간 입력 예정",
  projects: [
    { title: "일정공부 앱", label: "STUDY", status: "준비 중", description: "프로젝트 내용을 준비하고 있어요.", color: "yellow" },
    { title: "뉴스 자동화 알림", label: "AUTOMATION", status: "준비 중", description: "프로젝트 내용을 준비하고 있어요.", color: "sky" },
    { title: "쇼츠", label: "CONTENT", status: "준비 중", description: "프로젝트 내용을 준비하고 있어요.", color: "green" },
    { title: "API 앱", label: "BUILD", status: "준비 중", description: "프로젝트 내용을 준비하고 있어요.", color: "pink" },
    { title: "MCP", label: "TOOLS", status: "준비 중", description: "프로젝트 내용을 준비하고 있어요.", color: "yellow" }
  ]
};

const newsProject = portfolio.projects.find((project) => project.label === "AUTOMATION");
Object.assign(newsProject, {
  status: "\uC81C\uC791 \uC911",
  description: "\uAD00\uC2EC \uC788\uB294 \uB274\uC2A4\uB97C \uBAA8\uC544 \uD544\uC694\uD55C \uB54C \uC54C\uB9BC\uC73C\uB85C \uBC1B\uC544\uBCF4\uB294 \uC6F9\uC571\uC774\uC5D0\uC694.",
  problem: "\uC5EC\uB7EC \uACF3\uC758 \uB274\uC2A4\uB97C \uC9C1\uC811 \uCC3E\uC544\uBCF4\uB294 \uBC88\uAC70\uB85C\uC6C0\uC744 \uC904\uC774\uACE0 \uC2F6\uC5C8\uC5B4\uC694.",
  tech: "AI \uD65C\uC6A9 \uC124\uACC4 \u00B7 \uC790\uB3D9\uD654 \uD750\uB984"
});

const projectGrid = document.querySelector("#project-grid");
const courseMeta = document.querySelector("#course-meta");

courseMeta.textContent = `${portfolio.courseName} · ${portfolio.coursePeriod}`;

projectGrid.innerHTML = portfolio.projects
  .map((project, index) => `
    <article class="project-card card-${project.color}">
      <span class="card-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <p class="card-label">${project.label}</p>
      <h3>${project.title}</h3>
      <p class="card-description">${project.description}</p>
      ${project.problem ? `<dl class="project-details">
        <div><dt>\uD574\uACB0\uD558\uB824\uB294 \uBB38\uC81C</dt><dd>${project.problem}</dd></div>
        <div><dt>\uC0AC\uC6A9\uD55C AI \uB610\uB294 \uAE30\uC220</dt><dd>${project.tech}</dd></div>
      </dl>` : ""}
      <span class="status">${project.status}</span>
      <button class="card-button" type="button" disabled aria-label="${project.title} 상세 보기 준비 중">
        자세히 보기
      </button>
    </article>
  `)
  .join("");