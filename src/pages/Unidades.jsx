import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Unidades.module.css';

import imgSaude from '../assets/unidadeSaude.png';
import imgSantoAmaro from '../assets/unidadeSantoAmaro.png';
import imgPaulista from '../assets/unidadePaulista.png';
import imgPinheiros from '../assets/unidadePinheiros.png';
import imgVilaMadalena from '../assets/unidadeVilaMadalena.png';
import imgMoema from '../assets/unidadeMoema.png';
import imgTatuape from '../assets/unidadeTatuape.png';
import imgItaimBibi from '../assets/unidadeItaimBibi.png';
import imgSantana from '../assets/unidadeSantana.png';
import imgMorumbi from '../assets/unidadeMorumbi.png';
import imgPerdizes from '../assets/unidadePerdizes.png';
import imgLiberdade from '../assets/unidadeLiberdade.png';

const ITENS_POR_PAGINA = 3;

const unidadesData = [
    { id: 1, nome: "MaxFit Saúde", endereco: "Rua das Figueiras, 9999", bairro: "Saúde", preco: "9,90", imagem: imgSaude },
    { id: 2, nome: "MaxFit Santo Amaro", endereco: "Rua do Comércio, 8888", bairro: "Santo Amaro", preco: "9,90", imagem: imgSantoAmaro },
    { id: 3, nome: "MaxFit Paulista", endereco: "Alameda das Flores, 777", bairro: "Bela Vista", preco: "19,90", imagem: imgPaulista },
    { id: 4, nome: "MaxFit Pinheiros", endereco: "Rua dos Artistas, 666", bairro: "Pinheiros", preco: "9,90", imagem: imgPinheiros },
    { id: 5, nome: "MaxFit Vila Madalena", endereco: "Rua do Grafite, 555", bairro: "Vila Madalena", preco: "14,90", imagem: imgVilaMadalena },
    { id: 6, nome: "MaxFit Moema", endereco: "Av. das Árvores, 123", bairro: "Moema", preco: "9,90", imagem: imgMoema },
    { id: 7, nome: "MaxFit Tatuapé", endereco: "Rua do Metrô, 444", bairro: "Tatuapé", preco: "9,90", imagem: imgTatuape },
    { id: 8, nome: "MaxFit Itaim Bibi", endereco: "Av. Faria Lima, 1000", bairro: "Itaim Bibi", preco: "19,90", imagem: imgItaimBibi },
    { id: 9, nome: "MaxFit Santana", endereco: "Rua Voluntários, 222", bairro: "Santana", preco: "9,90", imagem: imgSantana },
    { id: 10, nome: "MaxFit Morumbi", endereco: "Rua Panamby, 88", bairro: "Morumbi", preco: "14,90", imagem: imgMorumbi },
    { id: 11, nome: "MaxFit Perdizes", endereco: "Rua da PUC, 333", bairro: "Perdizes", preco: "9,90", imagem: imgPerdizes },
    { id: 12, nome: "MaxFit Liberdade", endereco: "Rua Galvão Bueno, 150", bairro: "Liberdade", preco: "9,90", imagem: imgLiberdade },
];

const Unidades = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const planoVindoDePlanos = location.state?.planoSelecionado;
    const [busca, setBusca] = useState('');
    const [quantidade, setQuantidade] = useState(ITENS_POR_PAGINA);

    const handleEscolherUnidade = (unidade) => {
        localStorage.setItem('unidade_selecionada', JSON.stringify(unidade));
        navigate('/cadastro', {
            state: {
                planoNome: planoVindoDePlanos?.nome || "PLANO MAX",
                preco: planoVindoDePlanos?.preco || "159,90",
                unidadeNome: unidade.nome
            }
        });

        };

        const handleLocalizacao = () => {
            if ("geolocation" in navigator) {
                console.log("Solicitando acesso...");
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        alert("Localização detectada com sucesso!");
                        setBusca("Saúde");
                        setQuantidade(ITENS_POR_PAGINA);
                    },
                    (error) => {
                        console.error(error);
                        alert("Erro: Por favor, permita o acesso à localização.");
                    }
                );
            } else {
                alert("Seu navegador não suporta geolocalização.");
            }
        };

        const filtradas = unidadesData.filter(u =>
            u.nome.toLowerCase().includes(busca.toLowerCase()) ||
            u.bairro.toLowerCase().includes(busca.toLowerCase())
        );

        const carregarMais = () => {
            setQuantidade(prev => prev + ITENS_POR_PAGINA);
        };

        return (
            <div className={styles.pageLayout}>
                <aside className={styles.sidebar}>
                    <h2 className={styles.tituloFiltro}>Filtros</h2>
                    <button className={styles.btnLocation} onClick={handleLocalizacao}>
                        Habilitar localização
                    </button>

                    <div className={styles.filterGroup}>
                        <label>Estado</label>
                        <select className={styles.selectFiltro}><option>São Paulo</option></select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label>Nome da Unidade</label>
                        <input
                            className={styles.inputFiltro}
                            type="text"
                            placeholder="Ex: Paulista"
                            value={busca}
                            onChange={(e) => {
                                setBusca(e.target.value);
                                setQuantidade(ITENS_POR_PAGINA);
                            }}
                        />
                    </div>
                </aside>

                <main className={styles.mainContent}>
                    <div className={styles.grid}>
                        {filtradas.slice(0, quantidade).map(unidade => (
                            <div
                                key={unidade.id}
                                className={styles.card}
                                onClick={() => handleEscolherUnidade(unidade)}
                            >
                                <div className={styles.imageBox}>
                                    <img src={unidade.imagem} alt={unidade.nome} />
                                    <span className={styles.badgePreco}>A partir de R$ {unidade.preco}</span>
                                </div>

                                <div className={styles.cardInfo}>
                                    <h3>{unidade.nome}</h3>
                                    <p className={styles.enderecoText}>{unidade.endereco}</p>
                                    <p className={styles.bairroText}>{unidade.bairro}, SP</p>

                                    <button className={styles.btnPrimary}>Matricule-se</button>
                                    <button className={styles.btnSecondary}>Ver detalhes</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {quantidade < filtradas.length && (
                        <div className={styles.containerVerMais}>
                            <button className={styles.btnVerMais} onClick={carregarMais}>
                                Ver mais unidades
                            </button>
                        </div>
                    )}
                </main>
            </div>
        );
    };

    export default Unidades;