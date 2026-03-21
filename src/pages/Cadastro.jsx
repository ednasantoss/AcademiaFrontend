import { useState, useEffect } from 'react';
import PhoneInput from 'react-phone-input-2';
import { useNavigate } from 'react-router-dom';
import { AiFillBank } from 'react-icons/ai';
import { FiArrowLeft, FiLock, FiDollarSign, FiEye, FiEyeOff } from 'react-icons/fi';
import { SiVisa, SiMastercard, SiPaypal } from 'react-icons/si';
import 'react-phone-input-2/lib/style.css';
import pt from 'react-phone-input-2/lang/pt.json';
import styles from './Cadastro.module.css';

const aplicarMascaraCPF = (value) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
};

const aplicarMascaraData = (value) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .replace(/(\/\d{4})\d+?$/, '$1');
};

const validarCPFReal = (cpf) => {
    const limpo = cpf.replace(/\D/g, '');
    if (limpo.length !== 11 || /^(\d)\1{10}$/.test(limpo)) return false;

    let soma = 0, resto;
    for (let i = 1; i <= 9; i++) soma += parseInt(limpo.substring(i - 1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if ((resto === 10) || (resto === 11)) resto = 0;
    if (resto !== parseInt(limpo.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(limpo.substring(i - 1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if ((resto === 10) || (resto === 11)) resto = 0;
    if (resto !== parseInt(limpo.substring(10, 11))) return false;

    return true;
};

const Cadastro = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [errors, setErrors] = useState({});
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const [dadosResumo, setDadosResumo] = useState({
        planoNome: '',
        preco: '',
        unidadeNome: ''
    });

    const [formData, setFormData] = useState({
        cpf: '',
        nome: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        genero: '',
        nascimento: '',
        telefone: ''
    });

    const planoStorage = localStorage.getItem('plano_selecionado');
    const unidadeStorage = localStorage.getItem('unidade_selecionada');

    useEffect(() => {
        if (planoStorage) {
            const planoData = JSON.parse(planoStorage);
            const unidadeData = unidadeStorage ? JSON.parse(unidadeStorage) : null;

            setDadosResumo({
                planoNome: planoData.nome,
                preco: planoData.preco,
                unidadeNome: unidadeData?.nome || 'Unidade não selecionada'
            });
        }

        const handleEsc = (event) => {
            if (event.key === 'Escape') setShowModal(false);
        };

        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [planoStorage, unidadeStorage]);

    const { planoNome, preco, unidadeNome } = dadosResumo;

    // Requisitos de senha
    const senhaTemMinimo = formData.senha.length >= 5;
    const senhasIguais = formData.senha === formData.confirmarSenha && formData.confirmarSenha.length > 0;

    const handleChange = (e) => {
        const { name, value } = e.target;
        let valorFormatado = value;
        if (name === 'cpf') valorFormatado = aplicarMascaraCPF(value);
        if (name === 'nascimento') valorFormatado = aplicarMascaraData(value);
        setFormData(prev => ({ ...prev, [name]: valorFormatado }));
        // Limpa erro do campo ao digitar
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handlePhoneChange = (value) => {
        setFormData(prev => ({ ...prev, telefone: value }));
    };

    const finalizarCadastro = () => {
        localStorage.removeItem('plano_selecionado');
        localStorage.removeItem('unidade_selecionada');
        navigate('/', {
            state: {
                usuario: formData.nome,
                plano: planoNome
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let proximosErros = {};

        if (!validarCPFReal(formData.cpf)) {
            proximosErros.cpf = 'CPF inválido. Confira os números.';
        }

        if (!formData.nome.trim().includes(' ')) {
            proximosErros.nome = 'Insira seu nome completo (nome e sobrenome).';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            proximosErros.email = 'Insira um e-mail válido.';
        }

        if (formData.senha.length < 5) {
            proximosErros.senha = 'A senha deve ter pelo menos 5 caracteres.';
        }

        if (formData.senha !== formData.confirmarSenha) {
            proximosErros.confirmarSenha = 'As senhas não coincidem.';
        }

        if (formData.nascimento.length < 10) {
            proximosErros.nascimento = 'Data incompleta (DD/MM/AAAA).';
        } else {
            const [dia, mes, ano] = formData.nascimento.split('/').map(Number);
            const dataNasc = new Date(ano, mes - 1, dia);
            const hoje = new Date();
            let idadeCalculada = hoje.getFullYear() - dataNasc.getFullYear();
            const m = hoje.getMonth() - dataNasc.getMonth();
            if (m < 0 || (m === 0 && hoje.getDate() < dataNasc.getDate())) idadeCalculada--;

            if (isNaN(dataNasc.getTime()) || idadeCalculada < 14) {
                proximosErros.nascimento = 'A idade mínima é 14 anos.';
            }
        }

        if (formData.telefone.length < 10) {
            proximosErros.telefone = 'Número de telefone inválido.';
        }

        setErrors(proximosErros);
        if (Object.keys(proximosErros).length > 0) return;

        // ── Envia para o backend ──────────────────────────────────────────
        try {
            const response = await fetch('http://localhost:3001/api/cadastro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: formData.nome,
                    email: formData.email,
                    senha: formData.senha,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                // E-mail já cadastrado ou outro erro do servidor
                setErrors({ email: data.error || 'Erro ao criar conta.' });
                return;
            }

            setShowModal(true);
        } catch {
            setErrors({ geral: 'Não foi possível conectar ao servidor.' });
        }
    };

    return (
        <div className={styles.pageLayout}>
            <div className={styles.topBar}>
                <button type="button" onClick={() => navigate(-1)} className={styles.btnVoltar}>
                    <FiArrowLeft /> Voltar
                </button>
            </div>

            <main className={styles.mainWrapper}>
                <div className={styles.colunaEsquerda}>
                    <form onSubmit={handleSubmit}>
                        <h2 className={styles.tituloGigante}>{planoNome}</h2>
                        <p className={styles.chamada}>Agora, vamos criar seu cadastro na MaxFit:</p>

                        <div className={styles.containerCampos}>

                            {/* CPF */}
                            <div className={styles.itemCampo}>
                                <label>CPF</label>
                                <input type="text" name="cpf" placeholder="000.000.000-00" value={formData.cpf} onChange={handleChange} required />
                                {errors.cpf && <span className={styles.erroMsg}>{errors.cpf}</span>}
                            </div>

                            {/* Nome */}
                            <div className={styles.itemCampo}>
                                <label>Nome completo</label>
                                <input type="text" name="nome" placeholder="Digite seu nome completo" value={formData.nome} onChange={handleChange} required />
                                {errors.nome && <span className={styles.erroMsg}>{errors.nome}</span>}
                            </div>

                            {/* E-mail */}
                            <div className={styles.itemCampo}>
                                <label>E-mail</label>
                                <input type="email" name="email" placeholder="ex: contato@maxfit.com" value={formData.email} onChange={handleChange} required />
                                {errors.email && <span className={styles.erroMsg}>{errors.email}</span>}
                            </div>

                            {/* ── SENHA ── */}
                            <div className={styles.itemCampo}>
                                <label>Crie sua senha</label>
                                <div className={styles.senhaWrapper}>
                                    <input
                                        type={mostrarSenha ? 'text' : 'password'}
                                        name="senha"
                                        placeholder="Mínimo 5 caracteres"
                                        value={formData.senha}
                                        onChange={handleChange}
                                        className={errors.senha ? styles.inputErro : ''}
                                        required
                                        autoComplete="new-password"
                                    />
                                    <button
                                        type="button"
                                        className={styles.btnToggleSenha}
                                        onClick={() => setMostrarSenha(prev => !prev)}
                                        aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                                    >
                                        {mostrarSenha ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                                {/* Requisito visual */}
                                <span className={`${styles.requisito} ${senhaTemMinimo ? styles.requisitoOk : ''}`}>
                                    {senhaTemMinimo ? '✔' : '○'} Mínimo 5 caracteres
                                </span>
                                {errors.senha && <span className={styles.erroMsg}>{errors.senha}</span>}
                            </div>

                            {/* ── CONFIRMAR SENHA ── */}
                            <div className={styles.itemCampo}>
                                <label>Confirme sua senha</label>
                                <div className={styles.senhaWrapper}>
                                    <input
                                        type={mostrarConfirmarSenha ? 'text' : 'password'}
                                        name="confirmarSenha"
                                        placeholder="Repita a senha"
                                        value={formData.confirmarSenha}
                                        onChange={handleChange}
                                        className={errors.confirmarSenha ? styles.inputErro : ''}
                                        required
                                        autoComplete="new-password"
                                    />
                                    <button
                                        type="button"
                                        className={styles.btnToggleSenha}
                                        onClick={() => setMostrarConfirmarSenha(prev => !prev)}
                                        aria-label={mostrarConfirmarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                                    >
                                        {mostrarConfirmarSenha ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                                {/* Requisito visual — só aparece quando o campo tem algo */}
                                {formData.confirmarSenha.length > 0 && (
                                    <span className={`${styles.requisito} ${senhasIguais ? styles.requisitoOk : styles.requisitoErro}`}>
                                        {senhasIguais ? '✔ Senhas coincidem' : '✖ Senhas não coincidem'}
                                    </span>
                                )}
                                {errors.confirmarSenha && <span className={styles.erroMsg}>{errors.confirmarSenha}</span>}
                            </div>

                            {/* Gênero + Nascimento */}
                            <div className={styles.linhaDupla}>
                                <div className={styles.itemCampo}>
                                    <label>Gênero</label>
                                    <select name="genero" value={formData.genero} onChange={handleChange} required>
                                        <option value="">Toque para escolher</option>
                                        <option value="masculino">Masculino</option>
                                        <option value="feminino">Feminino</option>
                                        <option value="nao-binario">Não-Binário</option>
                                        <option value="prefiro-nao-responder">Prefiro não responder</option>
                                    </select>
                                </div>
                                <div className={styles.itemCampo}>
                                    <label>Nascimento</label>
                                    <input type="text" name="nascimento" placeholder="00/00/0000" value={formData.nascimento} onChange={handleChange} required />
                                    {errors.nascimento && <span className={styles.erroMsg}>{errors.nascimento}</span>}
                                </div>
                            </div>

                            {/* Telefone */}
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
                                {errors.telefone && <span className={styles.erroMsg}>{errors.telefone}</span>}
                            </div>

                            {/* Erro geral (servidor offline) */}
                            {errors.geral && (
                                <div className={styles.erroGeral}>{errors.geral}</div>
                            )}
                        </div>

                        <div className={styles.footerFormulario}>
                            <div className={styles.textoPrivacidade}>
                                <p>
                                    Utilizamos seus dados pessoais para o cadastro em nossa plataforma, que nos permite lhe prestar nossos serviços.
                                    Para mais informações, acesse nosso <a href="#">Aviso de Privacidade</a>.
                                </p>
                                <p>
                                    <strong>Importante:</strong> apenas comunicações de Marketing podem ser desativadas.
                                </p>
                            </div>
                        </div>

                        <button type="submit" className={styles.btnAcao}>CONTINUAR CADASTRO</button>
                    </form>

                    <div className={styles.secaoSegurancaPagamento}>
                        <div className={styles.containerBandeiras}>
                            <div className={styles.colunaBandeiras}>
                                <h4>Cartões de crédito</h4>
                                <div className={styles.listaLogos}>
                                    <SiVisa className={styles.iconVisa} />
                                    <SiMastercard className={styles.iconMaster} />
                                    <SiPaypal className={styles.iconPaypal} />
                                </div>
                            </div>
                            <div className={styles.colunaBandeiras}>
                                <h4>Cartões de Débito</h4>
                                <div className={styles.listaLogos}>
                                    <AiFillBank className={styles.iconDebito} title="Banco do Brasil" />
                                    <AiFillBank className={styles.iconDebito} title="Itaú" />
                                    <AiFillBank className={styles.iconDebito} title="Inter" />
                                </div>
                            </div>
                        </div>

                        <div className={styles.blocoAmbienteSeguro}>
                            <FiLock className={styles.iconeCadeado} />
                            <div className={styles.textoSeguro}>
                                <h5>AMBIENTE 100% SEGURO</h5>
                                <p>Seus dados estão protegidos por criptografia de ponta a ponta.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resumo da compra */}
                <aside className={styles.colunaDireita}>
                    <div className={styles.cardResumo}>
                        <h3 className={styles.tituloResumo}>Detalhes da compra</h3>
                        <div className={styles.blocoUnidade}>
                            <strong>{unidadeNome}</strong>
                            <p>Rua Augusta, 1585 - São Paulo, São Paulo</p>
                            <a href="/unidades" className={styles.linkVerAcademia}>Ver academia</a>
                        </div>
                        <div className={styles.blocoPlano}>
                            <div className={styles.tagPlano}>{planoNome}</div>
                        </div>
                        <div className={styles.linhaPreco}>
                            <span>Mensalidade (3 meses por R$ 12,90/mês*)</span>
                            <strong>R$ {preco},90</strong>
                        </div>
                        <div className={styles.linhaPreco}>
                            <span>Taxa de adesão</span>
                            <strong>R$ 0,00</strong>
                        </div>
                        <p className={styles.textoInformativoRodape}>
                            Uma cobrança é gerada a cada mês. Portanto, em 1 ano você terá pago R$ {parseFloat(String(preco).replace(',', '.')) * 12} sem comprometer o limite do seu cartão.
                        </p>
                    </div>
                </aside>
            </main>

            {/* Modal de sucesso */}
            {showModal && (
                <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.btnClose} onClick={() => setShowModal(false)}>&times;</button>
                        <div className={styles.modalIcon}>✅</div>
                        <h3>Matrícula Confirmada!</h3>
                        <p>Bem-vindo à família <strong>MaxFit</strong>, {formData.nome.split(' ')[0]}!</p>
                        <button onClick={finalizarCadastro} className={styles.btnAcao}>IR PARA HOME</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cadastro;