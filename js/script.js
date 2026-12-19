// Selecionando os elementos da página

const buttons = document.querySelectorAll(".navigation button");

const content = document.querySelector("#content");

//conteudo das seções


// Conteúdos das seções

const sections = {

    
    
skills: `
    <div class="section-header">
        <span class="section-label">TECNOLOGIA & DESENVOLVIMENTO</span>
        <h2>Conhecimentos & Tecnologias</h2>
        <p>
            Um pouco sobre as tecnologias, ferramentas e áreas
            que fazem parte da minha jornada na computação.
        </p>
    </div>

    <div class="skills-grid">

        <article class="skill-card">
            <h3>01. Linguagens de programação</h3>
            <div class="skill-tags">
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt=""> Java</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt=""> C++</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt=""> Python</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt=""> JavaScript</span>
            </div>
            <p>
                Minha experiência com programação envolve diferentes
                linguagens e paradigmas, explorando desde lógica e
                estruturas de dados até programação orientada a
                objetos e desenvolvimento de aplicações.
            </p>
        </article>

        <article class="skill-card">
            <h3>02. Desenvolvimento Web e Mobile</h3>
            <div class="skill-tags">
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt=""> HTML5</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt=""> CSS3</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt=""> JavaScript</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt=""> React Native</span>
                <span class="tech-tag tech-text">EXPO · Expo</span>
            </div>
            <p>
                Interesse na construção de interfaces e aplicações,
                trabalhando com estruturação, estilização e
                implementação de funcionalidades para experiências digitais.
            </p>
        </article>

        <article class="skill-card">
            <h3>03. Back-end e Banco de Dados</h3>
            <div class="skill-tags">
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt=""> SQL</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt=""> MySQL</span>
                <span class="tech-tag tech-text">BE · Back-end</span>
            </div>
            <p>
                Conhecimentos introdutórios sobre o funcionamento
                do lado servidor das aplicações, organização de
                dados, consultas e bancos de dados relacionais.
            </p>
        </article>

        <article class="skill-card">
            <h3>04. Sistemas Embarcados e IoT</h3>
            <div class="skill-tags">
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" alt=""> Arduino</span>
                <span class="tech-tag tech-text">IoT</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt=""> Python</span>
                <span class="tech-tag"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" alt=""> OpenCV</span>
            </div>
            <p>
                Experiência acadêmica com Arduino e tecnologias
                relacionadas à Internet das Coisas, explorando
                a integração entre hardware e software.
                Também desenvolvo pesquisas envolvendo visão
                computacional e detecção de movimento.
            </p>
        </article>

        <article class="skill-card">
            <h3>05. Áreas de interesse e aprofundamento</h3>
            <div class="skill-tags">
                <span class="tech-tag tech-text">SE · Engenharia de Software</span>
                <span class="tech-tag tech-text">IA · Engenharia de IA</span>
                <span class="tech-tag tech-text">AI · Inteligência Artificial</span>
                <span class="tech-tag tech-text">VC · Visão Computacional</span>
            </div>
            <p>
                Meu interesse está na engenharia e no desenvolvimento
                de soluções tecnológicas, aprofundando conhecimentos
                em arquitetura de software, inteligência artificial
                e sistemas computacionais.
            </p>
        </article>

    </div>
`,

      

about: `
    <div class="section-header">

        <span class="section-label">
            UM POUCO SOBRE MIM
        </span>

        <h2>Olá, eu sou a Amanda!</h2>

        <p>
            Estudante de Ciência da Computação,
            desenvolvedora e entusiasta da tecnologia.
        </p>

    </div>

    <div class="about-content">

        <div class="about-text">

            <p>
                Minha jornada na tecnologia começou
                com a curiosidade de entender como
                as coisas funcionam e como a
                programação pode transformar ideias
                em soluções reais.
            </p>

            <p>
                Atualmente, curso Ciência da Computação
                no Instituto Federal do Sudeste de Minas
                Gerais, Campus Rio Pomba, onde venho
                construindo minha trajetória acadêmica
                por meio de estudos, projetos e
                experiências práticas.
            </p>

            <p>
                Ao longo dessa jornada, explorei
                diferentes áreas do desenvolvimento,
                trabalhando com linguagens de programação,
                desenvolvimento web e mobile, bancos
                de dados e tecnologias voltadas à
                integração entre hardware e software.
            </p>

            <p>
                Também participo de atividades de
                pesquisa e desenvolvimento tecnológico,
                explorando possibilidades envolvendo
                Internet das Coisas, visão computacional
                e inteligência artificial.
            </p>

            <p>
                Atualmente, meus principais interesses
                estão na Engenharia de Software e na
                Engenharia de Inteligência Artificial,
                áreas nas quais desejo aprofundar
                meus conhecimentos e desenvolver
                soluções cada vez mais relevantes.
            </p>

        </div>

        <div class="about-highlight">

            <h3>O que me move?</h3>

            <p>
                Aprender, experimentar, construir
                e transformar conhecimento em
                tecnologia.
            </p>

        </div>

    </div>
`,



    
    
projects: `
    <div class="section-header">
        <span class="section-label">MEU TRABALHO</span>
        <h2>Meus Projetos</h2>
        <p>
            Projetos acadêmicos, experimentais e pessoais
            que representam minha trajetória na tecnologia.
        </p>
    </div>

    <div class="projects-grid">

        <article class="project-card">
            <div class="project-info">
                <div class="project-top">
                    <span class="project-category">PESQUISA ACADÊMICA</span>
                    <span class="project-number">01</span>
                </div>

                <h3>
                    Sistema IoT para prevenção de
                    esmagamento de leitões
                </h3>

                <p>
                    Desenvolvimento de uma solução tecnológica
                    voltada ao monitoramento e à prevenção do
                    esmagamento de leitões, explorando Internet
                    das Coisas, Arduino e visão computacional.
                </p>

                <div class="project-tags">
                    <span>Arduino</span>
                    <span>Python</span>
                    <span>OpenCV</span>
                    <span>IoT</span>
                </div>

                <span class="project-status status-progress">
                    Em desenvolvimento
                </span>
            </div>
        </article>

        <article class="project-card">
            <div class="project-info">
                <div class="project-top">
                    <span class="project-category">DESENVOLVIMENTO MOBILE</span>
                    <span class="project-number">02</span>
                </div>

                <h3>VistoApp</h3>

                <p>
                    Projeto de desenvolvimento de aplicação
                    mobile utilizando tecnologias do ecossistema
                    React Native.
                </p>

                <div class="project-tags">
                    <span>React Native</span>
                    <span>Expo</span>
                    <span>JavaScript</span>
                </div>

                <span class="project-status">
                    Projeto desenvolvido
                </span>
            </div>
        </article>

        <article class="project-card">
            <div class="project-info">
                <div class="project-top">
                    <span class="project-category">DESENVOLVIMENTO WEB</span>
                    <span class="project-number">03</span>
                </div>

                <h3>Landing Page — Ada Lovelace</h3>

                <p>
                    Página web temática desenvolvida para
                    apresentar a história, as contribuições
                    e o legado de Ada Lovelace para a
                    ciência da computação.
                </p>

                <div class="project-tags">
                    <span>HTML</span>
                    <span>CSS</span>
                </div>

                <span class="project-status">
                    Projeto desenvolvido
                </span>
            </div>
        </article>

        <article class="project-card">
            <div class="project-info">
                <div class="project-top">
                    <span class="project-category">PROJETO INSTITUCIONAL</span>
                    <span class="project-number">04</span>
                </div>

                <h3>Meninas Digitais</h3>

                <p>
                    Participação no time de desenvolvimento
                    do site institucional do projeto Meninas
                    Digitais, contribuindo para sua presença
                    digital e valorização das mulheres na tecnologia.
                </p>

                <div class="project-tags">
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                </div>

                <span class="project-status status-progress">
                    Em andamento
                </span>
            </div>
        </article>

    </div>
`,



    
education: `
    <div class="section-header">

        <span class="section-label">
            MINHA TRAJETÓRIA ACADÊMICA
        </span>

        <h2>Formação Acadêmica</h2>

        <p>
            Conhecimento, aprendizado e construção
            de uma trajetória na computação.
        </p>

    </div>

    <div class="education-list">

        <article class="education-card">

            <span class="education-status">
                GRADUAÇÃO EM ANDAMENTO
            </span>

            <h3>
                Bacharelado em Ciência da Computação
            </h3>

            <p class="education-institution">
                Instituto Federal do Sudeste de Minas Gerais
                — Campus Rio Pomba
            </p>

            <p class="education-description">
                Formação voltada ao estudo dos fundamentos
                da computação, desenvolvimento de software,
                algoritmos, estruturas de dados, bancos
                de dados e engenharia de sistemas.
            </p>

            <span class="education-period">
                Início: 2022
            </span>

        </article>

    </div>
`,


    
courses: `
    <div class="section-header">
        <span class="section-label">APRENDIZADO CONTÍNUO</span>
        <h2>Cursos e Capacitações</h2>
        <p>
            Formações complementares que contribuíram
            para ampliar meus conhecimentos em tecnologia
            e desenvolvimento.
        </p>
    </div>

    <div class="courses-list">

        <article class="course-card">
            <div class="course-icon">40h</div>
            <div class="course-info">
                <span class="course-category">MARKETING</span>
                <h3>Marketing Digital</h3>
                <p>Curso em Vídeo · 40 horas · Janeiro de 2025</p>
            </div>
        </article>

        <article class="course-card">
            <div class="course-icon">JAVA</div>
            <div class="course-info">
                <span class="course-category">PROGRAMAÇÃO</span>
                <h3>Programação Orientada a Objetos Básica</h3>
                <p>Ada Tech · 3 horas · Outubro de 2025</p>
            </div>
        </article>

        <article class="course-card">
            <div class="course-icon">GIT</div>
            <div class="course-info">
                <span class="course-category">DESENVOLVIMENTO</span>
                <h3>Versionamento de Código com Git e GitHub</h3>
                <p>DIO · 2 horas · Dezembro de 2024</p>
            </div>
        </article>

        <article class="course-card">
            <div class="course-icon">AI</div>
            <div class="course-info">
                <span class="course-category">INTELIGÊNCIA ARTIFICIAL</span>
                <h3>Introdução ao GitHub Copilot com a Microsoft</h3>
                <p>DIO / Microsoft · 1 hora · Dezembro de 2024</p>
            </div>
        </article>

    </div>
`,

    

certificates: `
    <div class="section-header">
        <span class="section-label">CONQUISTAS ACADÊMICAS</span>
        <h2>Certificados e Participações</h2>
        <p>
            Participações em eventos, palestras e atividades
            que contribuíram para minha formação acadêmica
            e profissional.
        </p>
    </div>

    <div class="certificates-grid">

        <article class="certificate-card">
            <div class="certificate-icon">01</div>
            <div class="certificate-info">
                <span class="certificate-category">INTELIGÊNCIA ARTIFICIAL</span>
                <h3>Inteligência Artificial no Cotidiano: Práticas, Desafios e Segurança</h3>
                <p>SECOMP · IF Sudeste MG · 2 horas · Novembro de 2026</p>
            </div>
        </article>

        <article class="certificate-card">
            <div class="certificate-icon">02</div>
            <div class="certificate-info">
                <span class="certificate-category">TECNOLOGIA E CARREIRA</span>
                <h3>Do Código ao Mercado</h3>
                <p>SECOMP · IF Sudeste MG · 2 horas · Novembro de 2026</p>
            </div>
        </article>

        <article class="certificate-card">
            <div class="certificate-icon">03</div>
            <div class="certificate-info">
                <span class="certificate-category">INTELIGÊNCIA ARTIFICIAL</span>
                <h3>Oficina de IA — Continuação</h3>
                <p>XIV Semana da Computação · IF Sudeste MG · 1 hora · Novembro de 2025</p>
            </div>
        </article>

        <article class="certificate-card">
            <div class="certificate-icon">04</div>
            <div class="certificate-info">
                <span class="certificate-category">ENGENHARIA DE SOFTWARE</span>
                <h3>Performance de Software</h3>
                <p>XIV Semana da Computação · IF Sudeste MG · 2 horas · Novembro de 2025</p>
            </div>
        </article>

        <article class="certificate-card">
            <div class="certificate-icon">05</div>
            <div class="certificate-info">
                <span class="certificate-category">DADOS E TECNOLOGIA</span>
                <h3>Do Banco ao BI: Como os Dados Viram Decisões</h3>
                <p>XIV Semana da Computação · IF Sudeste MG · 2 horas · Novembro de 2025</p>
            </div>
        </article>

    </div>
`,



  
experience: `
    <div class="section-header">
        <span class="section-label">MINHA TRAJETÓRIA</span>
        <h2>Experiência e Atuação</h2>
        <p>
            Projetos acadêmicos e experiências práticas
            que contribuem para minha formação na tecnologia.
        </p>
    </div>

    <div class="experience-list">

        <article class="experience-card">
            <span class="experience-type">PESQUISA ACADÊMICA</span>

            <h3>Sistema IoT para prevenção de esmagamento de leitões</h3>

            <h4>Projeto de Iniciação Científica</h4>

            <p>
                Participação no desenvolvimento de uma solução
                tecnológica voltada à prevenção de esmagamento
                de leitões, explorando Internet das Coisas,
                Arduino, Python e visão computacional.
            </p>

            <div class="project-tags">
                <span>Arduino</span>
                <span>Python</span>
                <span>OpenCV</span>
                <span>IoT</span>
            </div>

            <span class="experience-period">Em desenvolvimento</span>
        </article>

        <article class="experience-card">
            <span class="experience-type">DESENVOLVIMENTO WEB</span>

            <h3>Meninas Digitais</h3>

            <h4>Integrante do time de desenvolvimento</h4>

            <p>
                Participação no desenvolvimento do site
                institucional do projeto Meninas Digitais,
                contribuindo para a construção de sua presença
                digital e para a valorização da participação
                feminina na tecnologia.
            </p>

            <div class="project-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
            </div>

            <span class="experience-period">Desde setembro de 2026</span>
        </article>

    </div>
`,


   

contact: `
    <div class="section-header">
        <span class="section-label">VAMOS CONVERSAR?</span>
        <h2>Entre em contato</h2>
        <p>
            Estou aberta a oportunidades, conexões e
            projetos que envolvam tecnologia e inovação.
        </p>
    </div>

    <div class="contact-list">

        <a class="contact-card"
           href="mailto:amandaalmeidadev@gmail.com">

            <div class="contact-icon">@</div>

            <div class="contact-info">
                <span>E-MAIL</span>
                <h3>amandaalmeidadev@gmail.com</h3>
                <p>Envie uma mensagem</p>
            </div>

            <span class="contact-arrow">↗</span>
        </a>

        <a class="contact-card"
           href="https://www.linkedin.com/in/amanda-santos-245790243/"
           target="_blank"
           rel="noopener noreferrer">

            <div class="contact-icon">in</div>

            <div class="contact-info">
                <span>LINKEDIN</span>
                <h3>Meu perfil profissional</h3>
                <p>Vamos nos conectar</p>
            </div>

            <span class="contact-arrow">↗</span>
        </a>

        <a class="contact-card"
           href="https://github.com/amandaalmeidadev"
           target="_blank"
           rel="noopener noreferrer">

            <div class="contact-icon">GH</div>

            <div class="contact-info">
                <span>GITHUB</span>
                <h3>amandaalmeidadev</h3>
                <p>Conheça meus projetos</p>
            </div>

            <span class="contact-arrow">↗</span>
        </a>

    </div>

    <div class="contact-message">
        <p>
            Obrigada por conhecer um pouco da minha trajetória.
            Será um prazer compartilhar ideias e construir
            novas experiências!
        </p>
    </div>
`,



};


//add eventos aos botoes


buttons.forEach(button => {

    button.addEventListener("click", () => {

        // Identifica a seção selecionada
        const section = button.dataset.section;

        // Atualiza o conteúdo
        content.innerHTML = sections[section];

        // Remove a seleção dos outros botões
        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Destaca o botão clicado
        button.classList.add("active");

    });

});
