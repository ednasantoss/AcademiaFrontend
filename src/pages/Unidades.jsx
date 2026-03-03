import React, { useState } from 'react';
import styles from './Unidades.module.css';

// 1. IMPORTAÇÕES DAS IMAGENS
import imgSaude from '../assets/unidadeSaude.png';
import imgSantoAmaro from '../assets/unidadeSantoAmaro.png';

// 2. ÍCONES SVG (Definidos corretamente para não quebrar)
const IconWifi = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>;
const IconCar = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect><path d="M7 21h0"></path><path d="M17 21h0"></path><path d="M14 3v4"></path><path d="M20 7h-8"></path></svg>;
const IconShower = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><path d="M7 4a5 5 0 0 1 10 0v16"></path><path d="M15 19l2 2"></path><path d="M17 15l2 2"></path><path d="M19 11l2 2"></path></svg>;
const IconAir = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><path d="M20 12.18V5.82"></path><path d="M4 12.18V5.82"></path><path d="M12 20v-8"></path><path d="M17 20v-5"></path><path d="M7 20v-5"></path></svg>;

const unidadesData = [
    {
        id: 1,
        nome: "Saúde",
        endereco: "Av. Saúde, XXXX - São Paulo - SP",
        imagem: imgSaude,
        preco: "9,90",
    },
    {
        id: 2,
        nome: "Santo Amaro",
        endereco: "Av. Santo Amaro, XXXX - São Paulo - SP",
        imagem: imgSantoAmaro,
        preco: "9,90",
    }
];

const Unidades = () => {
    const [busca, setBusca] = useState('');

    const filtradas = unidadesData.filter(u =>
        u.nome.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div className={styles.container}>
            <section className={styles.topo}>
                <h1>E aí, onde você quer treinar?</h1>
                <input
                    className={styles.inputBusca}
                    placeholder="Digite o bairro ou cidade"
                    onChange={(e) => setBusca(e.target.value)}
                />
            </section>

            <div className={styles.grid}>
                {filtradas.map(unidade => (
                    <div key={unidade.id} className={styles.card}>

                        <div className={styles.imageContainer}>
                            <img src={unidade.imagem} alt={unidade.nome} />
                            <div className={styles.tagPreco}>
                                <span>A partir de</span>
                                <div className={styles.valorPromocional}>
                                    <small>R$</small> {unidade.preco}
                                </div>
                                <small className={styles.detalhePromo}>nos 3 primeiros meses*</small>
                            </div>
                        </div>

                        <div className={styles.info}>
                            <h3>{unidade.nome}</h3>
                            <p>{unidade.endereco}</p>

                            {/* DIFERENCIAIS: Dentro da info para alinhar bem */}
                            <div className={styles.diferenciais}>
                                <div className={styles.iconItem} title="Wi-fi"><IconWifi /></div>
                                <div className={styles.iconItem} title="Estacionamento"><IconCar /></div>
                                <div className={styles.iconItem} title="Chuveiro"><IconShower /></div>
                                <div className={styles.iconItem} title="Ar-condicionado"><IconAir /></div>
                            </div>

                            <button className={styles.btnMatricula}>Matricule-se</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Unidades;