import React, { useState, useEffect } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import pt from 'react-phone-input-2/lang/pt.json';
import styles from './Cadastro.module.css';

const Cadastro = () => {
    const [unidade, setUnidade] = useState({
        nome: "Carregando...",
        endereco: "",
        bairro: "",
        preco: "0,00",
        plano: "Plano Black",
        mensalidadeNormal: "159,90",
        descricaoPlano: "Aproveite todos os benefícios!"
    });

    useEffect(() => {
        const dados = localStorage.getItem('unidade_selecionada');
        if (dados) setUnidade(JSON.parse(dados));
    }, []);

    return (
        <div className={styles.pageLayout}>
            <div className={styles.mainWrapper}>

                {/* ESQUERDA: FORMULÁRIO */}
                <div className={styles.colunaEsquerda}>
                    <div className={styles.cardForm}>
                        <h2 className={styles.tituloPrincipal}>Crie seu cadastro:</h2>
                        <form className={styles.formulario}>
                            <div className={styles.campo}>
                                <label className={styles.labelForte}>CPF</label>
                                <input type="text" placeholder="000.000.000-00" className={styles.inputStyle} />
                            </div>
                            <div className={styles.campo}>
                                <label className={styles.labelForte}>NOME COMPLETO</label>
                                <input type="text" className={styles.inputStyle} />
                            </div>
                            <div className={styles.campo}>
                                <label className={styles.labelForte}>E-MAIL</label>
                                <input type="email" className={styles.inputStyle} />
                            </div>
                            <div className={styles.duasColunas}>
                                <div className={styles.campo}>
                                    <label className={styles.labelForte}>GÊNERO</label>
                                    <select className={styles.inputStyle}>
                                        <option>Toque para escolher</option>
                                        <option>Feminino</option>
                                        <option>Masculino</option>
                                    </select>
                                </div>
                                <div className={styles.campo}>
                                    <label className={styles.labelForte}>NASCIMENTO</label>
                                    <input type="text" placeholder="00/00/0000" className={styles.inputStyle} />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className={styles.rodapeAcoes}>
                        <button className={styles.btnContinuar}>Continuar cadastro</button>
                        <div className={styles.pagamentos}>
                            <p className={styles.txtPagamento}>Cartões de crédito e débito aceitos:</p>
                            <div className={styles.gridCartoes}>VISA | MASTERCARD | ELO | ITAÚ</div>
                        </div>
                        <div className={styles.seloSeguranca}>🔒 AMBIENTE 100% SEGURO</div>
                    </div>
                </div>

                {/* DIREITA: RESUMO (FIXO) */}
                <aside className={styles.colunaDireita}>
                    <div className={styles.resumoSticky}>
                        <h3 className={styles.resumoTitulo}>Detalhes da compra</h3>

                        <div className={styles.boxBranco}>
                            <strong className={styles.txtPretoBold}>{unidade.nome}</strong>
                            <p className={styles.txtCinza}>{unidade.endereco}</p>
                        </div>

                        <div className={styles.boxPreto}>
                            {unidade.plano}
                        </div>

                        <div className={styles.boxVerde}>
                            <p>✨ {unidade.descricaoPlano}</p>
                        </div>

                        <div className={styles.detalhePrecos}>
                            <div className={styles.linhaPreco}>
                                <span>1ª Mensalidade</span>
                                <strong>R$ {unidade.preco}</strong>
                            </div>
                            <div className={styles.linhaPreco} style={{ marginTop: '15px' }}>
                                <span>Mensalidades</span>
                                <strong>R$ {unidade.mensalidadeNormal}/mês</strong>
                            </div>
                        </div>
                    </div>
                </aside>

            </div>
        </div>
    );
};

export default Cadastro;