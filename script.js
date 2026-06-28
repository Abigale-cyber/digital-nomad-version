const projects = [
  {
    id: 'ai-sales-coach',
    number: '01',
    title: 'AI销售陪练与知识辅助平台',
    shortTitle: '销售陪练平台',
    positioning: '面向一线销售与培训管理者，把客户对练、知识辅助和训练评估放进同一条成长链路。',
    audience: '销售新人、销售主管、培训负责人',
    problem: '新人对业务话术、产品规则和客户异议处理不熟，培训过程难以持续记录，管理者也缺少可复盘的训练依据。',
    value: '把“培训一次就结束”改成持续训练闭环，帮助企业统一销售标准、减少主管重复陪练，并把每次训练表现沉淀成可复盘数据。',
    link: 'http://81.70.39.125/ai-sales-coach-orange/',
    primaryImage: './assets/project-sales-run.png',
    secondaryImage: './assets/project-sales-admin.png',
    primaryAlt: 'AI销售陪练对练页面截图',
    secondaryAlt: 'AI销售陪练知识库管理页面截图',
    capabilities: ['AI客户对练', '知识问答辅助', '结构化评估', '成长记录与管理后台'],
    metrics: ['新人上手周期', '主管陪练时间', '话术覆盖完整度', '训练反馈可追踪性'],
    loop: ['选择训练任务', '进入客户对练', '获得结构化评估', '沉淀成长记录', '管理后台更新知识'],
  },
  {
    id: 'ai-customer-service',
    number: '02',
    title: '企业员工智能服务台',
    shortTitle: '员工智能服务台',
    positioning: '为企业内部员工提供统一服务入口，让制度查询、流程办理、工单跟进和人工兜底形成闭环。',
    audience: '企业员工、HR / IT / 行政服务团队、知识运营人员',
    problem: '内部制度和流程分散，员工反复咨询同类问题；复杂问题需要人工接续，但上下文和处理记录容易断裂。',
    value: '把分散问答、流程办理和人工兜底整合为统一入口，减少重复咨询，把知识缺口和服务过程变成可运营资产。',
    link: 'https://81.70.39.125:8443/ai-customer-service-blue/',
    primaryImage: './assets/project-service-employee.png',
    secondaryImage: './assets/project-service-admin.png',
    primaryAlt: '企业员工智能服务台员工端截图',
    secondaryAlt: '企业员工智能服务台知识治理页面截图',
    capabilities: ['制度问答', '工单与流程办理', '人工转接', '知识治理与运营分析'],
    metrics: ['重复问题占比', '人工转接率', '知识命中率', '工单处理链路完整度'],
    loop: ['员工自然语言提问', 'AI识别意图与权限', '调用知识或业务工具', '必要时转人工坐席', '沉淀知识缺口与运营数据'],
  },
  {
    id: 'mentor-gold-ai',
    number: '03',
    title: '金牌导师AI',
    shortTitle: '金牌导师AI',
    positioning: '把导师问答、专项练习和模拟面试整合成学习者随时可用的AI训练空间。',
    audience: '学生、求职与面试训练人群、教师与教研管理者',
    problem: '学习者需要及时反馈和反复练习，教师端则需要管理知识库、题库和训练内容，降低重复答疑与人工批改压力。',
    value: '把导师答疑、专项训练和模拟面试做成随时可用的学习陪练空间，让教育服务从“人工答疑”扩展为可规模化的训练系统。',
    link: 'https://81.70.39.125:8443/login?redirect=%2F',
    primaryImage: './assets/project-gold-student.png',
    secondaryImage: './assets/project-gold-admin.png',
    primaryAlt: '金牌导师AI学生端首页截图',
    secondaryAlt: '金牌导师AI教师端知识管理截图',
    capabilities: ['导师问答', '专项练习', '模拟面试', '学习记录及教师端知识与题库管理'],
    metrics: ['重复答疑压力', '练习完成率', '反馈及时性', '题库与知识维护效率'],
    loop: ['学生进入学习任务', 'AI导师答疑与陪练', '专项练习或模拟面试', '记录学习表现', '教师端更新知识与题库'],
  },
];

const projectIndex = document.querySelector('#projectIndex');
const projectSections = document.querySelector('#projectSections');
const contactDialog = document.querySelector('#contactDialog');

function iconArrow() {
  return '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h11M11 6l4 4-4 4" /></svg>';
}

function renderProjectIndex() {
  projectIndex.innerHTML = projects.map((project) => `
    <a class="project-index-item" href="#${project.id}">
      <span class="project-index-number">${project.number}</span>
      <span>
        <strong>${project.title}</strong>
        <small>${project.positioning}</small>
      </span>
      <i aria-hidden="true">↗</i>
    </a>
  `).join('');
}

function renderCapabilities(items) {
  return items.map((item) => `<li>${item}</li>`).join('');
}

function renderMetrics(items) {
  return items.map((item) => `<span>${item}</span>`).join('');
}

function renderLoop(items) {
  return items.map((item, index) => `
    <li>
      <span>${String(index + 1).padStart(2, '0')}</span>
      <p>${item}</p>
    </li>
  `).join('');
}

function renderProjectSections() {
  projectSections.innerHTML = projects.map((project, index) => {
    const firstReversed = index % 2 === 1 ? ' is-reversed' : '';
    const secondReversed = index % 2 === 0 ? ' is-reversed' : '';
    const sectionNumber = String(index + 3).padStart(2, '0');

    return `
      <article class="project-story section" id="${project.id}" data-project-section>
        <div class="project-heading reveal">
          <p class="section-label">/ 项目 ${project.number} <span>[ ${sectionNumber} ]</span></p>
          <h2>${project.title}</h2>
        </div>

        <div class="project-block${firstReversed} reveal">
          <div class="project-copy">
            <p class="project-kicker">定位</p>
            <h3>${project.positioning}</h3>
            <dl class="project-facts">
              <div>
                <dt>目标用户</dt>
                <dd>${project.audience}</dd>
              </div>
              <div>
                <dt>解决的问题</dt>
                <dd>${project.problem}</dd>
              </div>
              <div>
                <dt>客户价值</dt>
                <dd>${project.value}</dd>
              </div>
            </dl>
            <div class="metric-tags" aria-label="${project.title}可追踪指标">
              ${renderMetrics(project.metrics)}
            </div>
            <a class="button button-primary" href="${project.link}" target="_blank" rel="noopener noreferrer">
              在线体验
              ${iconArrow()}
            </a>
          </div>
          <figure class="project-media">
            <img src="${project.primaryImage}" alt="${project.primaryAlt}" loading="lazy" />
            <figcaption>${project.shortTitle} · 主界面</figcaption>
          </figure>
        </div>

        <div class="project-block project-block-secondary${secondReversed} reveal">
          <div class="project-copy">
            <p class="project-kicker">能力与闭环</p>
            <h3>从一次使用体验，延伸到可运营的产品流程。</h3>
            <ul class="capability-list">
              ${renderCapabilities(project.capabilities)}
            </ul>
          </div>
          <div class="project-media-and-loop">
            <figure class="project-media">
              <img src="${project.secondaryImage}" alt="${project.secondaryAlt}" loading="lazy" />
              <figcaption>${project.shortTitle} · 管理与运营界面</figcaption>
            </figure>
            <ol class="loop-list" aria-label="${project.title}业务闭环">
              ${renderLoop(project.loop)}
            </ol>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openContactDialog() {
  contactDialog?.showModal();
  document.body.classList.add('dialog-open');
}

function closeContactDialog() {
  contactDialog?.close();
  document.body.classList.remove('dialog-open');
}

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-open-contact]')) {
    openContactDialog();
  }

  if (event.target.closest('[data-close-contact]')) {
    closeContactDialog();
  }
});

contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) closeContactDialog();
});

contactDialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
});

function setupReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

if (projectIndex && projectSections) {
  renderProjectIndex();
  renderProjectSections();
}
setupReveal();
