import { useEffect, useState } from "react";

const estudios = [
    {
        titulo: "Ingeniería en Sistemas de Información",
        institucion: "Universidad Tecnológica Nacional",
        periodo: "2023 — Actualidad",
        descripcion:
            "Formación orientada al desarrollo de software, bases de datos, estructuras de datos, programación y análisis de sistemas.",
        imagen: "/Img/UTN.jpg",
    },
    {
        titulo: "Periodismo Especializado en Deportes",
        institucion: "Tea & Deportea",
        periodo: "2020 — 2022",
        descripcion:
            "Formación en comunicación deportiva, investigación, análisis de información y producción de contenidos.",
        imagen: "/Img/Deportea.jpg",
    },
    {
        titulo: "Bachiller en Ciencias Económicas",
        institucion: "Instituto Santa María",
        periodo: "2015 — 2019",
        descripcion:
            "Formación secundaria con orientación en ciencias económicas y conocimientos relacionados con administración y contabilidad.",
        imagen: "/Img/SM.png",
    },
];

const proyectos = [
    {
        titulo: "Portfolio Web",
        descripcion:
            "Sitio web personal responsive desarrollado para presentar mi perfil profesional, proyectos, conocimientos y experiencia.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagen: "/Img/web-cv.png",
        numero: "01",
    },
    {
        titulo: "Gestor de Datos",
        descripcion:
            "Aplicación web para registrar ingresos y gastos, visualizar el balance financiero y mantener organizadas las finanzas personales.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagen: "/Img/GestorGastos.png",
        numero: "02",
    },
    {
        titulo: "Sitio de Contacto",
        descripcion:
            "Página web con formulario de contacto, diseño responsive y una interfaz enfocada en una experiencia simple y clara.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagen: "/Img/WebContacto.png",
        numero: "03",
    },
    {
        titulo: "Cara o Cruz",
        descripcion:
            "Página interactiva que simula el lanzamiento de una moneda mediante una animación de giro y un resultado aleatorio.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagen: "/Img/Moneda.png",
        numero: "04",
    },
    {
        titulo: "Fan Page de Percy Jackson",
        descripcion:
            "Sitio temático dedicado al universo de Percy Jackson con información sobre libros, películas, personajes y curiosidades.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagen: "/Img/SitioPercyJackson.png",
        numero: "05",
    },
];

const experiencias = [
    {
        puesto: "Editor de Video",
        empresa: "La Gaceta del Fútbol",
        categoria: "Contenido Digital y Producción Audiovisual",
        descripcion:
            "Edición y producción de contenido para YouTube, gestionando material audiovisual, tiempos de entrega y optimización de videos para plataformas digitales.",
    },
    {
        puesto: "Editor de Video",
        empresa: "FP_Training",
        categoria: "Contenido para Redes Sociales",
        descripcion:
            "Creación y edición de reels para Instagram, aplicando criterios de comunicación visual, organización de contenido y adaptación a distintos formatos digitales.",
    },
    {
        puesto: "Columnista Deportivo",
        empresa: 'Radio Show AM 1130 — "Toco y me Voy"',
        categoria: "Comunicación y Análisis de Información",
        descripcion:
            "Investigación, análisis y presentación de información sobre fútbol nacional e internacional, desarrollando habilidades de comunicación, síntesis y trabajo bajo plazos establecidos.",
    },
    {
        puesto: "Atención al Cliente",
        empresa: "Ilaria Resto Bar",
        categoria: "Atención al Público",
        descripcion:
            "Gestión de atención al público, coordinación de tareas en equipo, manejo de cobros y resolución de situaciones operativas en un entorno dinámico orientado al servicio.",
    },
    {
        puesto: "Operaciones y Atención al Cliente",
        empresa: "Donuts Maker Bakery",
        categoria: "Operaciones",
        descripcion:
            "Participación en múltiples áreas operativas del negocio, incluyendo atención al cliente, coordinación con proveedores, control de tareas diarias y mantenimiento de estándares de calidad.",
    },
];

const habilidades = [
    {
        titulo: "Programación",
        icono: "⌘",
        items: [
            "C++",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Programación Orientada a Objetos",
            "Estructuras de Datos",
        ],
    },
    {
        titulo: "Bases de Datos",
        icono: "◈",
        items: [
            "SQL",
            "MySQL",
            "Consultas y JOINs",
            "Agregaciones",
            "Modelado básico de datos",
        ],
    },
    {
        titulo: "Desarrollo Web",
        icono: "◇",
        items: [
            "Diseño Responsive",
            "Maquetación Web",
            "Manipulación del DOM",
            "Consumo básico de APIs",
            "Git y GitHub",
        ],
    },
    {
        titulo: "Herramientas",
        icono: "⚙",
        items: [
            "Visual Studio Code",
            "MySQL",
            "Node.js",
            "Excel",
            "Adobe Premiere Pro",
            "Figma",
        ],
    },
    {
        titulo: "Habilidades Profesionales",
        icono: "✦",
        items: [
            "Resolución de Problemas",
            "Trabajo en Equipo",
            "Comunicación Efectiva",
            "Capacidad Analítica",
            "Organización",
            "Adaptabilidad",
        ],
    },
];

function App() {
    const [estudioActual, setEstudioActual] = useState(0);
    const [menuAbierto, setMenuAbierto] = useState(false);

    useEffect(() => {
        const elementos = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {
            elementos.forEach((elemento) => {
                elemento.classList.add("visible");
            });

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        elementos.forEach((elemento) => {
            observer.observe(elemento);
        });

        return () => observer.disconnect();
    }, []);

    const cambiarEstudio = (direccion) => {
        setEstudioActual((actual) => {
            let nuevoIndice = actual + direccion;

            if (nuevoIndice < 0) {
                nuevoIndice = estudios.length - 1;
            }

            if (nuevoIndice >= estudios.length) {
                nuevoIndice = 0;
            }

            return nuevoIndice;
        });
    };

    const estudio = estudios[estudioActual];

    const cerrarMenu = () => {
        setMenuAbierto(false);
    };

    return (
        <div className="app">

            {/* ================= NAVBAR ================= */}

            <header className="navbar">

                <div className="navbar-container">

                    <a href="#inicio" className="logo" onClick={cerrarMenu}>
                        FY<span>.</span>
                    </a>

                    <nav className={`nav-links ${menuAbierto ? "open" : ""}`}>

                        <a href="#sobre-mi" onClick={cerrarMenu}>
                            Sobre mí
                        </a>

                        <a href="#estudios" onClick={cerrarMenu}>
                            Estudios
                        </a>

                        <a href="#proyectos" onClick={cerrarMenu}>
                            Proyectos
                        </a>

                        <a href="#experiencia" onClick={cerrarMenu}>
                            Experiencia
                        </a>

                        <a href="#habilidades" onClick={cerrarMenu}>
                            Habilidades
                        </a>

                        <a href="#contacto" onClick={cerrarMenu}>
                            Contacto
                        </a>

                    </nav>

                    <a href="https://github.com/franyapu" className="nav-button" target="_blank" rel="noreferrer">
                        GitHub
                    </a>

                    <button
                        className={`menu-toggle ${menuAbierto ? "active" : ""}`}
                        onClick={() => setMenuAbierto(!menuAbierto)}
                        aria-label="Abrir menú"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                </div>

            </header>


            {/* ================= HERO ================= */}

            <main>

                <section id="inicio" className="hero">

                    <div className="hero-background">
                        <div className="glow glow-one"></div>
                        <div className="glow glow-two"></div>
                        <div className="grid-background"></div>
                    </div>


                    <div className="hero-container">

                        <div className="hero-content">

                            <div className="availability">
                                <span></span>
                                Disponible para proyectos
                            </div>

                            <span className="hero-greeting">
                                Hola, soy
                            </span>

                            <h1>
                                Franco
                                <span>Yapura</span>
                            </h1>

                            <h2>
                                Estudiante de Ingeniería en Sistemas
                                <br />
                                <span>& desarrollador web.</span>
                            </h2>

                            <p>
                                Me interesa crear soluciones digitales,
                                desarrollar proyectos web y aprender
                                constantemente nuevas tecnologías.
                            </p>


                            <div className="hero-buttons">

                                <a
                                    href="#proyectos"
                                    className="button button-primary"
                                >
                                    Ver mis proyectos
                                    <span>→</span>
                                </a>

                                <a
                                    href="#contacto"
                                    className="button button-secondary"
                                >
                                    Contactarme
                                </a>

                            </div>


                            <div className="hero-tech">

                                <span>HTML</span>
                                <span>CSS</span>
                                <span>JavaScript</span>
                                <span>SQL</span>
                                <span>C++</span>

                            </div>

                        </div>


                        <div className="hero-visual">

                            <div className="hero-image-container">

                                <div className="hero-ring"></div>

                                <img
                                    src="/Img/asasa.jpeg"
                                    alt="Franco Yapura"
                                    className="hero-image"
                                />

                            </div>


                            <div className="floating-card card-top">

                                <span>💻</span>

                                <div>
                                    <strong>Desarrollo</strong>
                                    <small>Web & Software</small>
                                </div>

                            </div>


                            <div className="floating-card card-bottom">

                                <span>🎓</span>

                                <div>
                                    <strong>Ingeniería</strong>
                                    <small>UTN · 2023 — Actualidad</small>
                                </div>

                            </div>

                        </div>

                    </div>


                    <a href="#sobre-mi" className="scroll-indicator">

                        <span></span>

                        Scroll para explorar

                    </a>

                </section>


                {/* ================= SOBRE MI ================= */}

                <section id="sobre-mi" className="about-section">

    <div className="section-container">

        <div className="section-heading">
            <span className="section-label">
                SOBRE MÍ
            </span>

            <h2>
                Conocé un poco más
                <span> sobre mí.</span>
            </h2>

            <p>
                Me interesa entender cómo funcionan las cosas,
                encontrar soluciones y transformar ideas en
                proyectos concretos.
            </p>
        </div>


        <div className="about-grid">

            <div className="about-image">

                <div className="about-image-glow"></div>

                <img
                    src="/Img/Periodista.png"
                    alt="Franco Yapura"
                />

                <div className="about-image-decoration">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

            </div>


            <div className="about-content">

                <h3>
                    Tecnología, aprendizaje
                    <br />
                    y creatividad.
                </h3>

                <p>
                    Soy estudiante de Ingeniería en Sistemas de
                    Información, con interés en el desarrollo web,
                    las bases de datos y la creación de soluciones
                    tecnológicas.
                </p>

                <p>
                    Me gusta aprender nuevas herramientas, trabajar
                    en equipo y enfrentar desafíos que me permitan
                    seguir creciendo tanto a nivel técnico como
                    profesional.
                </p>


                <div className="about-stats">

                    <div className="about-stat">
                        <strong>2023</strong>
                        <span>Inicio Ingeniería</span>
                    </div>

                    <div className="about-stat">
                        <strong>5+</strong>
                        <span>Proyectos personales</span>
                    </div>

                    <div className="about-stat">
                        <strong>∞</strong>
                        <span>Ganas de aprender</span>
                    </div>

                </div>

            </div>

        </div>

    </div>

</section>



                {/* ================= ESTUDIOS ================= */}

                <section id="estudios" className="section studies-section">

                    <div className="section-container">

                        <div className="section-heading reveal">

                            <span>02 / FORMACIÓN</span>

                            <h2>
                                Mi recorrido
                                <br />
                                <strong>académico.</strong>
                            </h2>

                        </div>


                        <div className="study-carousel reveal">

                            <div className="study-image">

                                <img
                                    src={estudio.imagen}
                                    alt={estudio.titulo}
                                />

                                <div className="study-number">
                                    0{estudioActual + 1}
                                </div>

                            </div>


                            <div className="study-info">

                                <span className="study-label">
                                    Formación {estudioActual + 1} /{" "}
                                    {estudios.length}
                                </span>

                                <h3>
                                    {estudio.titulo}
                                </h3>

                                <p className="study-institution">
                                    {estudio.institucion}
                                </p>

                                <span className="study-period">
                                    {estudio.periodo}
                                </span>

                                <p className="study-description">
                                    {estudio.descripcion}
                                </p>


                                <div className="carousel-controls">

                                    <button
                                        onClick={() =>
                                            cambiarEstudio(-1)
                                        }
                                        aria-label="Estudio anterior"
                                    >
                                        ←
                                    </button>

                                    <div className="carousel-dots">

                                        {estudios.map((_, index) => (
                                            <button
                                                key={index}
                                                className={
                                                    index === estudioActual
                                                        ? "active"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    setEstudioActual(index)
                                                }
                                                aria-label={`Ir al estudio ${index + 1}`}
                                            />
                                        ))}

                                    </div>

                                    <button
                                        onClick={() =>
                                            cambiarEstudio(1)
                                        }
                                        aria-label="Siguiente estudio"
                                    >
                                        →
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= PROYECTOS ================= */}

                <section id="proyectos" className="section projects-section">

                    <div className="section-container">

                        <div className="section-heading reveal">

                            <span>03 / PROYECTOS</span>

                            <h2>
                                Cosas que
                                <br />
                                <strong>he creado.</strong>
                            </h2>

                            <p>
                                Una selección de proyectos donde pude
                                aplicar mis conocimientos y experimentar
                                con distintas tecnologías.
                            </p>

                        </div>


                        <div className="projects-grid">

                            {proyectos.map((proyecto) => (

                                <article
                                    className="project-card reveal"
                                    key={proyecto.numero}
                                >

                                    <div className="project-image">

                                        <img
                                            src={proyecto.imagen}
                                            alt={proyecto.titulo}
                                        />

                                        <span className="project-number">
                                            {proyecto.numero}
                                        </span>

                                    </div>


                                    <div className="project-content">

                                        <div>

                                            <span className="project-category">
                                                PROYECTO
                                            </span>

                                            <h3>
                                                {proyecto.titulo}
                                            </h3>

                                            <p>
                                                {proyecto.descripcion}
                                            </p>

                                        </div>


                                        <div className="project-tech">

                                            {proyecto.tecnologias.map(
                                                (tecnologia) => (
                                                    <span key={tecnologia}>
                                                        {tecnologia}
                                                    </span>
                                                )
                                            )}

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* ================= EXPERIENCIA ================= */}

                <section
                    id="experiencia"
                    className="section experience-section"
                >

                    <div className="section-container">

                        <div className="section-heading reveal">

                            <span>04 / EXPERIENCIA</span>

                            <h2>
                                Mi experiencia
                                <br />
                                <strong>profesional.</strong>
                            </h2>

                            <p>
                                Experiencias que me permitieron desarrollar
                                habilidades de comunicación, organización,
                                adaptación y trabajo en equipo.
                            </p>

                        </div>


                        <div className="timeline">

                            {experiencias.map((experiencia, index) => (

                                <div
                                    className="timeline-item reveal"
                                    key={experiencia.empresa}
                                >

                                    <div className="timeline-marker">
                                        <span></span>
                                    </div>


                                    <div className="timeline-content">

                                        <span className="timeline-index">
                                            0{index + 1}
                                        </span>

                                        <span className="timeline-category">
                                            {experiencia.categoria}
                                        </span>

                                        <h3>
                                            {experiencia.puesto}
                                        </h3>

                                        <h4>
                                            {experiencia.empresa}
                                        </h4>

                                        <p>
                                            {experiencia.descripcion}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* ================= HABILIDADES ================= */}

                <section
                    id="habilidades"
                    className="section skills-section"
                >

                    <div className="section-container">

                        <div className="section-heading reveal">

                            <span>05 / CONOCIMIENTOS</span>

                            <h2>
                                Lo que sé
                                <br />
                                <strong>hacer.</strong>
                            </h2>

                        </div>


                        <div className="skills-grid">

                            {habilidades.map((habilidad) => (

                                <article
                                    className="skill-card reveal"
                                    key={habilidad.titulo}
                                >

                                    <div className="skill-icon">
                                        {habilidad.icono}
                                    </div>

                                    <h3>
                                        {habilidad.titulo}
                                    </h3>

                                    <ul>

                                        {habilidad.items.map((item) => (
                                            <li key={item}>
                                                <span>↗</span>
                                                {item}
                                            </li>
                                        ))}

                                    </ul>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* ================= CONTACTO ================= */}

                <section
                    id="contacto"
                    className="contact-section"
                >

                    <div className="contact-glow"></div>

                    <div className="section-container">

                        <div className="contact-content reveal">

                            <span>
                                06 / CONTACTO
                            </span>

                            <h2>
                                ¿Tenés un proyecto
                                <br />
                                <strong>en mente?</strong>
                            </h2>

                            <p>
                                Si querés contactarme por servicios,
                                colaboraciones, proyectos o simplemente
                                para charlar sobre tecnología, escribime.
                            </p>


                            <div className="contact-buttons">

                                <a
                                    className="contact-button whatsapp"
                                    href="https://wa.me/5491136744107"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <span>☏</span>
                                    WhatsApp
                                    <strong>→</strong>
                                </a>


                                <a
                                    className="contact-button email"
                                    href="https://mail.google.com/mail/?view=cm&fs=1&to=franlog2010@gmail.com&su=Consulta%20servicios"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <span>✉</span>
                                    Email
                                    <strong>→</strong>
                                </a>

                            </div>

                        </div>

                    </div>

                </section>

            </main>


            {/* ================= FOOTER ================= */}

            <footer>

                <div className="footer-container">

                    <div className="footer-logo">
                        FY<span>.</span>
                    </div>

                    <p>
                        Diseñado y desarrollado por Franco Yapura.
                    </p>

                    <span>
                        © 2026
                    </span>

                </div>

            </footer>

        </div>
    );
}

export default App;
