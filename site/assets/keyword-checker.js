(() => {
  const terms = [
    { name: 'Python', aliases: ['python'] },
    { name: 'JavaScript', aliases: ['javascript', 'js'] },
    { name: 'TypeScript', aliases: ['typescript', 'ts'] },
    { name: 'Java', aliases: ['java'] },
    { name: 'C++', aliases: ['c++'] },
    { name: 'C#', aliases: ['c#', 'c sharp'] },
    { name: '.NET', aliases: ['.net', 'dotnet'] },
    { name: 'Go', aliases: ['golang', 'go programming'] },
    { name: 'Rust', aliases: ['rust'] },
    { name: 'Ruby', aliases: ['ruby'] },
    { name: 'PHP', aliases: ['php'] },
    { name: 'Swift', aliases: ['swift'] },
    { name: 'Kotlin', aliases: ['kotlin'] },
    { name: 'R', aliases: ['r', 'r programming', 'r language'] },
    { name: 'SQL', aliases: ['sql', 'structured query language'] },
    { name: 'NoSQL', aliases: ['nosql', 'no sql'] },
    { name: 'HTML', aliases: ['html', 'html5'] },
    { name: 'CSS', aliases: ['css', 'css3'] },
    { name: 'Sass', aliases: ['sass', 'scss'] },
    { name: 'React', aliases: ['react', 'react.js', 'reactjs'] },
    { name: 'Angular', aliases: ['angular', 'angularjs'] },
    { name: 'Vue', aliases: ['vue', 'vue.js', 'vuejs'] },
    { name: 'Next.js', aliases: ['next.js', 'nextjs'] },
    { name: 'Node.js', aliases: ['node', 'node.js', 'nodejs'] },
    { name: 'Express', aliases: ['express', 'express.js', 'expressjs'] },
    { name: 'Django', aliases: ['django'] },
    { name: 'Flask', aliases: ['flask'] },
    { name: 'FastAPI', aliases: ['fastapi', 'fast api'] },
    { name: 'Spring', aliases: ['spring', 'spring boot'] },
    { name: 'Ruby on Rails', aliases: ['ruby on rails', 'rails'] },
    { name: 'GraphQL', aliases: ['graphql', 'graph ql'] },
    { name: 'REST APIs', aliases: ['rest api', 'rest apis', 'restful api', 'restful apis'] },
    { name: 'Git', aliases: ['git'] },
    { name: 'GitHub', aliases: ['github', 'git hub'] },
    { name: 'GitLab', aliases: ['gitlab', 'git lab'] },
    { name: 'Linux', aliases: ['linux'] },
    { name: 'Bash', aliases: ['bash', 'shell scripting'] },
    { name: 'Docker', aliases: ['docker'] },
    { name: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
    { name: 'Terraform', aliases: ['terraform'] },
    { name: 'Jenkins', aliases: ['jenkins'] },
    { name: 'CI/CD', aliases: ['ci/cd', 'continuous integration', 'continuous delivery', 'continuous deployment'] },
    { name: 'AWS', aliases: ['aws', 'amazon web services'] },
    { name: 'Azure', aliases: ['azure', 'microsoft azure'] },
    { name: 'Google Cloud', aliases: ['gcp', 'google cloud', 'google cloud platform'] },
    { name: 'Firebase', aliases: ['firebase'] },
    { name: 'PostgreSQL', aliases: ['postgresql', 'postgres'] },
    { name: 'MySQL', aliases: ['mysql'] },
    { name: 'SQLite', aliases: ['sqlite'] },
    { name: 'MongoDB', aliases: ['mongodb', 'mongo db'] },
    { name: 'Redis', aliases: ['redis'] },
    { name: 'Elasticsearch', aliases: ['elasticsearch', 'elastic search'] },
    { name: 'Kafka', aliases: ['kafka', 'apache kafka'] },
    { name: 'Spark', aliases: ['spark', 'apache spark', 'pyspark'] },
    { name: 'Hadoop', aliases: ['hadoop'] },
    { name: 'Airflow', aliases: ['airflow', 'apache airflow'] },
    { name: 'Snowflake', aliases: ['snowflake'] },
    { name: 'dbt', aliases: ['dbt', 'data build tool'] },
    { name: 'Excel', aliases: ['excel', 'microsoft excel'] },
    { name: 'Tableau', aliases: ['tableau'] },
    { name: 'Power BI', aliases: ['power bi', 'powerbi'] },
    { name: 'Looker', aliases: ['looker', 'looker studio'] },
    { name: 'pandas', aliases: ['pandas'] },
    { name: 'NumPy', aliases: ['numpy', 'num py'] },
    { name: 'SciPy', aliases: ['scipy', 'sci py'] },
    { name: 'scikit-learn', aliases: ['scikit-learn', 'scikit learn', 'sklearn'] },
    { name: 'TensorFlow', aliases: ['tensorflow', 'tensor flow'] },
    { name: 'PyTorch', aliases: ['pytorch', 'py torch'] },
    { name: 'Keras', aliases: ['keras'] },
    { name: 'OpenCV', aliases: ['opencv', 'open cv'] },
    { name: 'Hugging Face', aliases: ['hugging face', 'huggingface'] },
    { name: 'Machine Learning', aliases: ['machine learning', 'ml'] },
    { name: 'Deep Learning', aliases: ['deep learning'] },
    { name: 'Natural Language Processing', aliases: ['natural language processing', 'nlp'] },
    { name: 'Computer Vision', aliases: ['computer vision'] },
    { name: 'Large Language Models', aliases: ['large language model', 'large language models', 'llm', 'llms'] },
    { name: 'Statistics', aliases: ['statistics', 'statistical analysis'] },
    { name: 'A/B Testing', aliases: ['a/b testing', 'ab testing', 'split testing'] },
    { name: 'Unit Testing', aliases: ['unit testing', 'unit tests', 'unit test'] },
    { name: 'Pytest', aliases: ['pytest'] },
    { name: 'Jest', aliases: ['jest'] },
    { name: 'Selenium', aliases: ['selenium'] },
    { name: 'Cypress', aliases: ['cypress'] },
    { name: 'Agile', aliases: ['agile'] },
    { name: 'Scrum', aliases: ['scrum'] },
    { name: 'Jira', aliases: ['jira'] }
  ];

  const form = document.querySelector('#keyword-form');
  if (!form) return;

  const jobInput = document.querySelector('#job-description');
  const resumeInput = document.querySelector('#resume-text');
  const results = document.querySelector('#checker-results');
  const error = document.querySelector('#checker-error');
  const exampleButton = document.querySelector('#load-example');
  const resetButton = document.querySelector('#reset-checker');

  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'");
  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const hasAlias = (text, alias) => {
    const pattern = `(^|[^a-z0-9+#])${escapeRegExp(normalize(alias))}(?=$|[^a-z0-9+#])`;
    return new RegExp(pattern, 'i').test(text);
  };

  const findTerms = text => {
    const normalized = normalize(text);
    return terms.filter(term => term.aliases.some(alias => hasAlias(normalized, alias)));
  };

  const appendList = (parent, title, items, emptyText, className) => {
    const section = document.createElement('section');
    section.className = `result-group ${className}`;
    const heading = document.createElement('h3');
    heading.textContent = title;
    section.appendChild(heading);
    if (!items.length) {
      const empty = document.createElement('p');
      empty.textContent = emptyText;
      section.appendChild(empty);
    } else {
      const list = document.createElement('ul');
      items.forEach(item => {
        const entry = document.createElement('li');
        entry.textContent = item.name;
        list.appendChild(entry);
      });
      section.appendChild(list);
    }
    parent.appendChild(section);
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const jobText = jobInput.value.trim();
    const resumeText = resumeInput.value.trim();
    error.hidden = true;
    results.replaceChildren();

    if (jobText.length < 40 || resumeText.length < 40) {
      error.textContent = 'Paste the complete job description and resume text, or load the example below. Both fields need at least 40 characters.';
      error.hidden = false;
      results.hidden = true;
      return;
    }

    const jobTerms = findTerms(jobText);
    const matched = jobTerms.filter(jobTerm => jobTerm.aliases.some(alias => hasAlias(normalize(resumeText), alias)));
    const missing = jobTerms.filter(term => !matched.includes(term));
    const extra = findTerms(resumeText).filter(term => !jobTerms.includes(term));

    const summary = document.createElement('p');
    summary.className = 'result-summary';
    if (jobTerms.length) {
      const percentage = Math.round((matched.length / jobTerms.length) * 100);
      summary.textContent = `${matched.length} of ${jobTerms.length} recognized job skills appear in your resume (${percentage}% of recognized terms).`;
    } else {
      summary.textContent = 'No supported technical skill terms were recognized in this job description. Use the manual method below rather than treating this as a zero score.';
    }
    results.appendChild(summary);

    const note = document.createElement('p');
    note.className = 'result-note';
    note.textContent = 'This is a transparent text comparison, not an employer ATS score. Common abbreviations are treated as equivalent; unsupported skills and hiring qualifications are not evaluated.';
    results.appendChild(note);

    const groups = document.createElement('div');
    groups.className = 'result-grid';
    appendList(groups, 'Found in both', matched, 'No recognized job skills were found in the resume text.', 'result-matched');
    appendList(groups, 'Not found in your resume', missing, 'No missing terms among the supported skills recognized in the job description.', 'result-missing');
    results.appendChild(groups);

    const next = document.createElement('section');
    next.className = 'result-next';
    const nextTitle = document.createElement('h3');
    nextTitle.textContent = 'What to do with this result';
    const steps = document.createElement('ol');
    const actions = [
      'Review every not-found term. Add it only if you can truthfully discuss and demonstrate that skill.',
      'Check that supported skills appear in project or experience bullets with evidence, not only in a keyword list.',
      'Keep the employer’s exact wording where it accurately describes your work, then run the plain-text parsing check in the ATS guide.'
    ];
    actions.forEach(action => {
      const item = document.createElement('li');
      item.textContent = action;
      steps.appendChild(item);
    });
    next.appendChild(nextTitle);
    next.appendChild(steps);
    results.appendChild(next);

    if (extra.length) {
      const details = document.createElement('details');
      details.className = 'extra-skills';
      const summaryElement = document.createElement('summary');
      summaryElement.textContent = `Additional recognized resume skills (${extra.length})`;
      const list = document.createElement('ul');
      extra.forEach(item => {
        const entry = document.createElement('li');
        entry.textContent = item.name;
        list.appendChild(entry);
      });
      details.appendChild(summaryElement);
      details.appendChild(list);
      const explanation = document.createElement('p');
      explanation.textContent = 'These terms are not missing skills. They appear in your resume but were not recognized in this job description; keep the relevant ones and avoid crowding out stronger evidence.';
      details.appendChild(explanation);
      results.appendChild(details);
    }

    results.hidden = false;
    results.focus({ preventScroll: true });
    results.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });

  exampleButton.addEventListener('click', () => {
    jobInput.value = 'Junior Software Engineer\n\nWe are looking for an entry-level engineer with project experience in Python, JavaScript, React, SQL, AWS, and Docker. The role includes building REST APIs, writing unit tests, using Git, and collaborating in an Agile team. Experience with PostgreSQL is a plus.';
    resumeInput.value = 'Alex Chen — Junior Software Engineer\n\nSkills: Python, JavaScript, React.js, SQL, PostgreSQL, Git, REST APIs\n\nProjects\nBuilt a full-stack inventory application with React and a Python REST API. Wrote SQL queries for PostgreSQL, added unit tests, and documented setup in GitHub. Collaborated with two classmates using Agile sprint planning.';
    error.hidden = true;
    results.hidden = true;
    results.replaceChildren();
    jobInput.focus();
  });

  resetButton.addEventListener('click', () => {
    form.reset();
    error.hidden = true;
    results.hidden = true;
    results.replaceChildren();
    jobInput.focus();
  });
})();
