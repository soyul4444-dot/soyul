// 이 객체만 고치면 소개와 프로젝트 카드가 함께 바뀝니다.
const portfolio = {
  name: "ㅇㅅㅇ",
  introduction: "AI로 필요한 것을 직접 만드는 ㅇㅅㅇ",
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
      <span class="status">${project.status}</span>
      <button class="card-button" type="button" disabled aria-label="${project.title} 상세 보기 준비 중">
        자세히 보기
      </button>
    </article>
  `)
  .join("");