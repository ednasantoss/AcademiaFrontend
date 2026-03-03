import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import styles from './Planos.module.css';

const Planos = () => {
    // 1. Lógica do FAQ (no topo da função)
    const [aberto, setAberto] = useState(null);

    const perguntas = [
        { q: "Quais documentos preciso para treinar?", a: "Apenas um documento com foto." },
        { q: "Posso cancelar meu plano a qualquer momento?", a: "Sim! Planos mensais não têm carência. Planos anuais seguem regras de contrato." },
        { q: "A academia abre aos feriados?", a: "Sim! Funcionamos em horários especiais que são divulgados em nossas redes sociais." },
        { q: "Posso treinar em qualquer unidade?", a: "Com os planos Max Pro e Max Vip você pode aproveitar todas as unidades do Brasil." }
    ];

    // 2. Dados dos Planos
    const lista = [
        {
            nome: "ESSENTIAL",
            preco: "99",
            img: "./src/assets/planoEssential.png",
            itens: ["Musculação", "Lutas", "Área de Cardio Completa", "Treino Funcional", "Vestiários Premium", "Acesso à unidade escolhida"]
        },
        {
            nome: "MAX PRO",
            preco: "129",
            destaque: true,
            img: "./src/assets/planoMaxPro.png",
            itens: ["Tudo do Essential", "CrossFit e Lutas", "Dança, Yoga e Pilates", "Área Aquática inclusa", "Sessão de Massagem (3x no mês)", "Leve até 3 convidados por mês", "Acesso a todas as unidades"]
        },
        {
            nome: "MAX VIP",
            preco: "189",
            classeEspecial: styles.cardVipAjuste,
            img: "./src/assets/planoMaxVip.png",
            itens: ["Tudo do Max Pro", "Área de Massagem ilimitada", "Recovery Pós-Treino", "Consultoria Nutricional", "Leve até 2 acompanhantes grátis", "Acesso a todas as Unidades"]
        }
    ];

    return (
        <div className={styles.bgGeral}>
            <div className={styles.planosContainer}>
                <h1 className={styles.tituloPrincipal}>Supere Seus Limites</h1>

                <div className={styles.gridPlanos}>
                    {lista.map((p, i) => (
                        <div
                            key={i}
                            className={`${styles.cardPlano} ${p.destaque ? styles.cardDestaque : ''} ${p.classeEspecial || ''} `}
                            style={{ backgroundImage: `url(${p.img})` }}
                        >
                            {p.destaque && <span className={styles.tagRecomendado}>RECOMENDADO</span>}
                            <div className={styles.conteudoCard}>
                                <div>
                                    <h2 className={styles.nomePlano}>{p.nome}</h2>
                                    <div className={styles.preco}>
                                        <span className={styles.simbolo}>R$</span>
                                        {p.preco}
                                        <span className={styles.mes}>/mês*</span>
                                    </div>
                                    <ul className={styles.beneficios}>
                                        {p.itens.map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Procure essa parte no seu lista.map */}
                                <Link
                                    to="/unidades"
                                    className={`${styles.botaoAssinar} ${p.destaque ? styles.botaoDestaque : ''}`}
                                    style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}
                                >
                                    COMEÇAR AGORA
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <p className={styles.notaRodape}>
                *Os valores exibidos referem-se a planos anuais com débito recorrente.
                Consulte taxas de adesão e manutenção anual na unidade escolhida.
            </p>

            {/* SEÇÃO FAQ ORGANIZADA */}
            <section className={styles.faqSection}>
                <h2 className={styles.tituloFaq}>Dúvidas Frequentes</h2>
                <div className={styles.faqContainer}>
                    {perguntas.map((item, i) => (
                        <div key={i} className={styles.faqItem} onClick={() => setAberto(aberto === i ? null : i)}>
                            <div className={styles.faqPergunta}>
                                <h3>{item.q}</h3>
                                <span>{aberto === i ? '−' : '+'}</span>
                            </div>
                            <div className={`${styles.faqResposta} ${aberto === i ? styles.show : ''}`}>
                                <p>{item.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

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
                                <li><Link to="/sobre">Sobre nós</Link></li>
                                <li><Link to="/unidades">Unidades</Link></li>
                                <li><Link to="/espaco">Nosso Espaço</Link></li>
                                <li><Link to="/programas">Programas</Link></li>
                                <li><Link to="/aulas">Aulas</Link></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Veja Também</h4>
                            <ul>
                                <li><Link to="/blog">Blog</Link></li>
                                <li><Link to="/contato">Contato</Link></li>
                                <li><Link to="/indique">Indique um amigo</Link></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Saiba Mais</h4>
                            <ul>
                                <li><Link to="/contratos">Contratos</Link></li>
                                <li><Link to="/trabalhe">Trabalhe Conosco</Link></li>
                                <li><Link to="/denuncias">Canal de Denúncias</Link></li>
                                <li><Link to="/franquia">Seja um Franqueado</Link></li>
                            </ul>
                        </div>

                        <div className={styles.footerColumn}>
                            <h4>Entre em Contato</h4>
                            <p>📍 São Paulo, SP</p>
                            <p>📞 (11) 99999-9999</p>
                            <p>✉️ contato@maxfitconnect.com.br</p>
                            <div className={styles.footerSocial}>
                                <div className={styles.footerSocial}>
                                    <Link to="https://instagram.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaInstagram /> Instagram
                                    </Link>
                                    <Link to="https://facebook.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaFacebook /> Facebook
                                    </Link>
                                    <Link to="https://wa.me/seunumeroaqui" target="_blank" rel="noreferrer">
                                        <FaWhatsapp /> WhatsApp
                                    </Link>
                                    <Link to="https://tiktok.com/maxfitconnect" target="_blank" rel="noreferrer">
                                        <FaTiktok /> TikTok
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Links rápidos */}
                    <div className={styles.footerLinks}>
                        <Link to="/privacidade">Privacidade</Link>
                        <Link to="/termos">Termos</Link>
                        <Link to="/contato">Contato</Link>
                    </div>

                    {/* Copyright */}
                    <p className={styles.copy}>© 2025 MaxFit Connect. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Planos;