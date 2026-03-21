import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';
import styles from './Login.module.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', senha: '' });
    const [errors, setErrors] = useState({});
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [nomeUsuario, setNomeUsuario] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validar = () => {
        const proximosErros = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {
            proximosErros.email = 'Insira um e-mail válido.';
        }
        if (formData.senha.length < 6) {
            proximosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
        }

        setErrors(proximosErros);
        return Object.keys(proximosErros).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validar()) return;

        setLoading(true);
        try {
            const response = await fetch('http://localhost:3001/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    senha: formData.senha,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors({ geral: data.error || 'E-mail ou senha inválidos.' });
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('usuario_nome', data.name);
            setNomeUsuario(data.name);
            setShowModal(true);
        } catch {
            setErrors({ geral: 'Não foi possível conectar ao servidor.' });
        } finally {
            setLoading(false);
        }
    };

    const finalizarLogin = () => {
        navigate('/', {
            state: { usuario: nomeUsuario }
        });
    };

    return (
        <div className={styles.pageLayout}>
            <main className={styles.mainWrapper}>

                {/* Formulário */}
                <div className={styles.colunaFormulario}>
                    <form onSubmit={handleSubmit} noValidate>
                        <h2 className={styles.tituloGigante}>LOGIN</h2>
                        <p className={styles.chamada}>Acesse sua conta MaxFit Connect:</p>

                        <div className={styles.containerCampos}>

                            {/* E-mail */}
                            <div className={styles.itemCampo}>
                                <label htmlFor="email">
                                    <FiMail className={styles.labelIcon} /> E-MAIL
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="ex: contato@maxfit.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={errors.email ? styles.inputErro : ''}
                                    required
                                    autoComplete="email"
                                />
                                {errors.email && (
                                    <span className={styles.erroMsg}>{errors.email}</span>
                                )}
                            </div>

                            {/* Senha */}
                            <div className={styles.itemCampo}>
                                <label htmlFor="senha">
                                    <FiLock className={styles.labelIcon} /> SENHA
                                </label>
                                <div className={styles.senhaWrapper}>
                                    <input
                                        id="senha"
                                        type={mostrarSenha ? 'text' : 'password'}
                                        name="senha"
                                        placeholder="••••••••"
                                        value={formData.senha}
                                        onChange={handleChange}
                                        className={errors.senha ? styles.inputErro : ''}
                                        required
                                        autoComplete="current-password"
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
                                {errors.senha && (
                                    <span className={styles.erroMsg}>{errors.senha}</span>
                                )}
                            </div>

                            {/* Erro geral (credenciais inválidas / servidor offline) */}
                            {errors.geral && (
                                <div className={styles.erroGeral}>{errors.geral}</div>
                            )}
                        </div>

                        <button
                            type="submit"
                            className={styles.btnAcao}
                            disabled={loading}
                        >
                            {loading ? 'ENTRANDO...' : 'ENTRAR'}
                        </button>

                        <p className={styles.linkCadastro}>
                            Ainda não tem conta?{' '}
                            <a href="/cadastro" className={styles.linkDestaque}>
                                Faça seu cadastro
                            </a>
                        </p>
                    </form>
                </div>

                {/* Painel lateral */}
                <aside className={styles.colunaDireita}>
                    <div className={styles.painelDestaque}>
                        <div className={styles.painelIcone}>💪</div>
                        <h3 className={styles.painelTitulo}>Bem-vindo de volta!</h3>
                        <p className={styles.painelTexto}>
                            Acesse sua conta e continue acompanhando sua evolução, treinos e plano ativo.
                        </p>
                        <ul className={styles.painelLista}>
                            <li>✅ Acompanhe seus treinos</li>
                            <li>✅ Gerencie seu plano</li>
                            <li>✅ Acesse o MaxFit Connect</li>
                        </ul>
                    </div>
                </aside>
            </main>

            {/* Modal de sucesso — mesmo padrão do Cadastro.jsx */}
            {showModal && (
                <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.btnClose} onClick={() => setShowModal(false)}>
                            &times;
                        </button>
                        <div className={styles.modalIcon}>🎉</div>
                        <h3>Login Realizado!</h3>
                        <p>Bem-vindo de volta, <strong>{nomeUsuario.split(' ')[0]}</strong>!</p>
                        <button onClick={finalizarLogin} className={styles.btnAcao}>
                            IR PARA HOME
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Login;