import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import pt from 'react-phone-input-2/lang/pt.json';
import { FiLock, FiDollarSign } from 'react-icons/fi';
import styles from './Cadastro.module.css';

const Cadastro = () => {
    const [formData, setFormData] = useState({
        cpf: '',
        nome: '',
        email: '',
        sexo: '',
        nascimento: '',
        telefone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePhoneChange = (value) => {
        setFormData(prev => ({ ...prev, telefone: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Dados do Cadastro MaxFit:", formData);
        alert("Dados capturados com sucesso!");
    };

    return (
        <div className={styles.pageLayout}>
            <main className={styles.mainWrapper}>

                {/* COLUNA ESQUERDA: FORMULÁRIO + PAGAMENTOS */}
                <div className={styles.colunaEsquerda}>
                    <form onSubmit={handleSubmit}>
                        <h2 className={styles.tituloGigante}>MaxFit <span className={styles.vermelho}>Connect</span></h2>
                        <p className={styles.chamada}>Agora, vamos criar seu cadastro na MaxFit:</p>

                        <div className={styles.containerCampos}>
                            <div className={styles.itemCampo}>
                                <label>CPF</label>
                                <input type="text" name="cpf" placeholder="000.000.000-00" value={formData.cpf} onChange={handleChange} required />
                            </div>

                            <div className={styles.itemCampo}>
                                <label>Nome completo</label>
                                <input type="text" name="nome" placeholder="Digite seu nome completo" value={formData.nome} onChange={handleChange} required />
                            </div>

                            <div className={styles.itemCampo}>
                                <label>E-mail</label>
                                <input type="email" name="email" placeholder="ex: contato@maxfit.com" value={formData.email} onChange={handleChange} required />
                            </div>

                            <div className={styles.linhaDupla}>
                                <div className={styles.itemCampo}>
                                    <label>Sexo</label>
                                    <select name="sexo" value={formData.sexo} onChange={handleChange} required>
                                        <option value="">Toque para escolher</option>
                                        <option value="masculino">Masculino</option>
                                        <option value="feminino">Feminino</option>
                                    </select>
                                </div>
                                <div className={styles.itemCampo}>
                                    <label>Nascimento</label>
                                    <input type="text" name="nascimento" placeholder="00/00/0000" value={formData.nascimento} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className={styles.itemCampo}>
                                <label>DDD + CELULAR</label>
                                <PhoneInput
                                    country={'br'}
                                    localization={pt}
                                    value={formData.telefone}
                                    onChange={handlePhoneChange}
                                    containerClass={styles.phoneBox}
                                    inputProps={{ name: 'telefone', required: true }}
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.btnAcao}>CONTINUAR CADASTRO</button>
                    </form>

                    {/* SEÇÃO DE PAGAMENTOS */}
                    <div className={styles.secaoSegurancaPagamento}>
                        <div className={styles.containerBandeiras}>
                            <div className={styles.colunaBandeiras}>
                                <h4>Cartões de crédito</h4>
                                <div className={styles.listaLogos}>
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
                                </div>
                            </div>
                            <div className={styles.colunaBandeiras}>
                                <h4>Cartões de Débito</h4>
                                <div className={styles.listaLogos}>
                                    <img src="https://upload.wikimedia.org/wikipedia/pt/d/db/Logo_Ita%C3%BA.svg" alt="Itaú" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Bradesco_logo.svg" alt="Bradesco" />
                                </div>
                            </div>
                        </div>

                        <div className={styles.blocoAmbienteSeguro}>
                            <FiLock className={styles.iconeCadeado} size={24} />
                            <div className={styles.textoSeguro}>
                                <h5>AMBIENTE 100% SEGURO</h5>
                                <p>Seus dados estão protegidos por criptografia de ponta a ponta.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* COLUNA DIREITA: RESUMO */}
                <aside className={styles.colunaDireita}>
                    <h3 className={styles.tituloResumo}>Detalhes da compra</h3>

                    <div className={styles.cardDetalhe}>
                        <div className={styles.tagPretaCard}>PLANO BLACK</div>
                        <div className={styles.alertaBeneficio}>
                            <FiDollarSign className={styles.iconeCifrão} />
                            <p>Com o plano Black você pode treinar em várias academias e muito mais!</p>
                        </div>
                    </div>

                    <div className={styles.cardValores}>
                        <div className={styles.linhaValor}>
                            <span className={styles.rotuloValor}>1ª Mensalidade</span>
                            <strong className={styles.precoValor}>R$ 9,90</strong>
                        </div>
                        <div className={styles.linhaValor}>
                            <span className={styles.rotuloValor}>Mensalidades</span>
                            <strong className={styles.precoValor}>R$ 159,90/mês</strong>
                        </div>
                        <div className={styles.linhaValor}>
                            <span className={styles.rotuloValor}>Taxa de adesão</span>
                            <strong className={styles.precoValor}>R$ 0,00</strong>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default Cadastro;