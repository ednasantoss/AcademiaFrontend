import { FaInstagram, FaFacebook, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { Link } from 'react-router-dom';
import React, { useEffect, useRef } from "react";
import styles from "./Home.module.css";
import banner from "/src/assets/predio.jpg";

export default function Home() {
    const animatedElements = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.animate);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        animatedElements.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const setRef = (el) => {
        if (el && !animatedElements.current.includes(el)) {
            animatedElements.current.push(el);
        }
    };

    const areas = [
        { title: "Recepção", image: "./src/assets/areaRecepcao.png" },
        { title: "Funcional", image: "./src/assets/areaFuncional.png" },
        { title: "Cardio", image: "./src/assets/areaCardio.png" },
        { title: "Musculação Superior", image: "./src/assets/areaMusculacaoSuperiores.png" },
        { title: "Musculação Inferior", image: "./src/assets/areaMusculacaoInferiores.png" },
        { title: "Lutas", image: "./src/assets/areaLutas.png" },
        { title: "Dança", image: "./src/assets/areaDanca.png" },
        { title: "Yoga / Pilates", image: "./src/assets/areaPilatesYoga.png" },
        { title: "CrossFit", image: "./src/assets/areaCrossfit.png" },
        { title: "Massagem", image: "./src/assets/areaMassagem.png" },
        { title: "Área Aquática", image: "./src/assets/areaAquatica.png" },
        { title: "Vestiários", image: "./src/assets/areaVestiario.png" },
    ];

    return (
        <div className={styles.homeWrapper}>
            {/* HERO */}
            <header className={styles.headerHero}>
                <section className={styles.hero} style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${banner})` }}>
                    <div className={styles.heroContent} ref={setRef}>
                        <h1 className={styles.titleBanner}>Treine do Seu Jeito, Quando Quiser</h1>
                        <p>Planos flexíveis, unidades modernas e tecnologia para acompanhar sua evolução.</p>
                        <Link to="/planos" className={styles.btnPrimary}>
                            Conheça Nossos Planos
                        </Link>
                    </div>
                </section>
            </header>

            <main>
                {/* 1. PORQUE TREINAR - Centralizado e Legível */}
                <section className={styles.features}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitleDark}>Porque treinar com a gente?</h2>
                        <div className={styles.featuresGrid}>
                            <div className={styles.featureItem} ref={setRef}>
                                <div className={styles.featureIcon}>🏋️</div>
                                <h3>Estrutura Moderna</h3>
                                <p>Equipamentos de última geração para todos os níveis.</p>
                            </div>
                            <div className={styles.featureItem} ref={setRef}>
                                <div className={styles.featureIcon}>📱</div>
                                <h3>Tecnologia</h3>
                                <p>Acompanhe seu progresso direto pelo app.</p>
                            </div>
                            <div className={styles.featureItem} ref={setRef}>
                                <div className={styles.featureIcon}>🌐</div>
                                <h3>Unidades</h3>
                                <p>Treine perto de você em São Paulo.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. ESTRUTURA GALERIA */}
                <section className={styles.gallery}>
                    <h2 className={styles.sectionTitle}>Conheça Nossa Estrutura</h2>
                    <div className={styles.galleryGrid}>
                        {areas.map((area, i) => (
                            <div key={i} className={styles.galleryCard} ref={setRef}>
                                <img src={area.image} alt={area.title} />
                                <div className={styles.overlay}><h3>{area.title}</h3></div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. AULAS EXCLUSIVAS */}
                <section className={styles.classes}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitle}>Aulas e treinos exclusivos</h2>
                        <div className={styles.classesGrid}>
                            <div className={`${styles.classCard} ${styles.animate}`} ref={setRef}>
                                <h3 className={styles.redHighlight}>FitDance</h3>
                                <p>💃 Aulas divertidas para mexer o corpo.</p>
                                <span>Duração: 60 min | Intensidade: Alta</span>
                            </div>
                            <div className={styles.classCard} ref={setRef}>
                                <h3 className={styles.redHighlight}>Smart Cross</h3>
                                <p>🏋️ Treino funcional coletivo.</p>
                                <span>Duração: 30 min | Intensidade: Alta</span>
                            </div>
                            <div className={styles.classCard} ref={setRef}>
                                <h3 className={styles.redHighlight}>Body Combat</h3>
                                <p>🥋 Artes marciais e condicionamento.</p>
                                <span>Duração: 45 min | Intensidade: Alta</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Planos da Academia */}
                <section id="planos" className={styles.plansSection}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitle}>Nossos Planos</h2>
                        <div className={styles.plansGrid}>

                            {/* Plano Essential */}
                            <div className={styles.planCard} ref={setRef}>
                                <h3>Essential</h3>
                                <div className={styles.price}>R$99<span>/mês</span></div>
                                <ul>
                                    <li>Musculação e Biomecânica</li>
                                    <li>Acesso em Horário Livre</li>
                                    <li className={styles.disabled}>Área Aquática</li>
                                </ul>
                                <Link to="/planos" className={styles.btnPlan}>Assinar</Link>
                            </div>

                            {/* Plano Max Pro */}
                            <div className={`${styles.planCard} ${styles.planFeatured}`} ref={setRef}>
                                <div className={styles.badge}>Destaque</div>
                                <h3>Max Pro</h3>
                                <div className={styles.price}>R$129<span>/mês</span></div>
                                <ul>
                                    <li><strong>Tudo do Essential</strong></li>
                                    <li>Acesso à Área Aquática</li>
                                    <li>Aulas Coletivas</li>
                                </ul>
                                <Link to="/planos" className={styles.btnPlanPrimary}>Assinar</Link>
                            </div>

                            {/* Plano Max VIP */}
                            <div className={styles.planCard} ref={setRef}>
                                <h3>Max VIP</h3>
                                <div className={styles.price}>R$189<span>/mês</span></div>
                                <ul>
                                    <li><strong>Acesso Total</strong></li>
                                    <li>Recovery & Massagem</li>
                                    <li>Plano Nutricional</li>
                                </ul>
                                <Link to="/planos" className={styles.btnPlan}>Assinar</Link>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 5. APP SECTION - Texto e Mockup restaurados */}
                <section className={styles.appSection}>
                    <div className={styles.containerFlex}>
                        <div className={styles.appText} ref={setRef}>
                            <h2>Tecnologia que acompanha sua evolução</h2>
                            <p>Com o app <strong>MaxFit Connect</strong>, você gerencia seus treinos, cargas e progresso em tempo real.</p>
                            <button className={styles.btnDownload}>Baixe o App</button>
                        </div>
                        <div className={styles.appImage} ref={setRef}>
                            <img src="./src/assets/MockupSmartphone.png" alt="Smartphone App" />
                        </div>
                    </div>
                </section>

                {/* 6. EQUIPE - Grid 3x3x3 com todos os 9 profissionais */}
                <section className={styles.teamSection}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitle}>Nossa Equipe de Especialistas</h2>
                        <div className={styles.teamGrid}>

                            {/* 1. Bruno Oliveira */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutorBrunoOliveira.png" alt="Bruno Oliveira" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Bruno Oliveira</h3>
                                    <span className={styles.coachRole}>Treinamento Funcional</span>
                                    <p>Especialista em biomecânica e performance adaptada.</p>
                                </div>
                            </div>

                            {/* 2. Rafael Mendes */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutorRafaelMendes.png" alt="Rafael Mendes" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Rafael Mendes</h3>
                                    <span className={styles.coachRole}>Musculação</span>
                                    <p>Mestre em fisiologia focado em hipertrofia avançada.</p>
                                </div>
                            </div>

                            {/* 3. Akemi Tanaka */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutoraAkemiTanaka.png" alt="Akemi Tanaka" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Akemi Tanaka</h3>
                                    <span className={styles.coachRole}>Yoga e Pilates</span>
                                    <p>Especialista em mobilidade e equilíbrio mental.</p>
                                </div>
                            </div>

                            {/* 4. Diego Santos */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutorDiegoSantos.png" alt="Diego Santos" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Diego Santos</h3>
                                    <span className={styles.coachRole}>Powerlifting</span>
                                    <p>Treinador de atletas de elite, focado em força bruta.</p>
                                </div>
                            </div>

                            {/* 5. Juliana Alves */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutoraJulianaAlves.png" alt="Juliana Alves" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Juliana Alves</h3>
                                    <span className={styles.coachRole}>HIIT e Dança</span>
                                    <p>Especialista em queima calórica e ritmos divertidos.</p>
                                </div>
                            </div>

                            {/* 6. Carla Souza */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutoraCarlaSouza.png" alt="Carla Souza" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Carla Souza</h3>
                                    <span className={styles.coachRole}>Artes Marciais</span>
                                    <p>Faixa preta dedicada ao condicionamento físico de combate.</p>
                                </div>
                            </div>

                            {/* 7. Mariana Rodrigues */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutoraMarianaRodrigues.png" alt="Mariana Rodrigues" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Mariana Rodrigues</h3>
                                    <span className={styles.coachRole}>Wellness e Saúde</span>
                                    <p>Focada em longevidade e transformação de hábitos.</p>
                                </div>
                            </div>

                            {/* 8. Marcos Viana */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutorMarcosViana.png" alt="Marcos Viana" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Marcos Viana</h3>
                                    <span className={styles.coachRole}>Natação</span>
                                    <p>Especialista em condicionamento e resistência cardiovascular.</p>
                                </div>
                            </div>

                            {/* 9. Beatriz Soares */}
                            <div className={styles.teamCard} ref={setRef}>
                                <div className={styles.coachImgWrapper}>
                                    <img src="./src/assets/InstrutoraBeatrizSoares.png" alt="Beatriz Soares" />
                                </div>
                                <div className={styles.coachInfo}>
                                    <h3>Beatriz Soares</h3>
                                    <span className={styles.coachRole}>Massagem e Recovery</span>
                                    <p>Especialista em liberação miofascial e relaxamento.</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 7. TESTEMUNHAS - Centralizado e Organizado */}
                <section className={styles.testimonials}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitleDark}>O que nossos alunos dizem</h2>
                        <div className={styles.testimonialGrid}>
                            <div className={styles.testimony} ref={setRef}>
                                <p>"A melhor infraestrutura da região. O app facilita muito!"</p>
                                <strong>- João Silva, 42 anos</strong>
                            </div>
                            <div className={styles.testimony} ref={setRef}>
                                <p>"As aulas de FitDance são incríveis. Recomendo!"</p>
                                <strong>- Maria Oliveira, 26 anos</strong>
                            </div>
                            <div className={styles.testimony} ref={setRef}>
                                <p>"Flexibilidade total de unidades. Nota 10!"</p>
                                <strong>- Ricardo Souza, 30 anos</strong>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className={styles.footer}>
                <div className={styles.containerFooter}>
                    {/* Logo */}
                    <div className={styles.footerBrand}>
                        <img src="/src/assets/logo.png" alt="MaxFit Connect" />
                    </div>

                    {/* Colunas de navegação */}
                    <div className={styles.footerColumns}>
                        <div className={styles.footerColumn}>
                            <h4>Conheça</h4>
                            <ul>
                                <li><a href="/sobre">Sobre nós</a></li>
                                <li><a href="/unidades">Unidades</a></li>
                                <li><a href="/espaco">Nosso Espaço</a></li>
                                <li><a href="/programas">Programas</a></li>
                                <li><a href="/aulas">Aulas</a></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Veja Também</h4>
                            <ul>
                                <li><a href="/blog">Blog</a></li>
                                <li><a href="/contato">Contato</a></li>
                                <li><a href="/indique">Indique um amigo</a></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Saiba Mais</h4>
                            <ul>
                                <li><a href="/contratos">Contratos</a></li>
                                <li><a href="/trabalhe">Trabalhe Conosco</a></li>
                                <li><a href="/denuncias">Canal de Denúncias</a></li>
                                <li><a href="/franquia">Seja um Franqueado</a></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Entre em Contato</h4>
                            <p>📍 São Paulo, SP</p>
                            <p>📞 (11) 99999-9999</p>
                            <p>✉️ contato@maxfitconnect.com.br</p>
                            <div className={styles.footerSocial}>
                                <div className={styles.footerSocial}>
                                    <a href="https://instagram.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaInstagram /> Instagram
                                    </a>
                                    <a href="https://facebook.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaFacebook /> Facebook
                                    </a>
                                    <a href="https://wa.me/seunumeroaqui" target="_blank" rel="noreferrer">
                                        <FaWhatsapp /> WhatsApp
                                    </a>
                                    <a href="https://tiktok.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaTiktok /> TikTok
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Links rápidos */}
                    <div className={styles.footerLinks}>
                        <a href="/privacidade">Privacidade</a>
                        <a href="/termos">Termos</a>
                        <a href="/contato">Contato</a>
                    </div>

                    {/* Copyright */}
                    <p className={styles.copy}>© 2025 MaxFit Connect. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
}
