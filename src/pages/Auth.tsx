
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import './Auth.css';

export function Auth() {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ email: '', password: '', name: '' });
    const [error, setError] = useState<string | null>(null);
    const [isReset, setIsReset] = useState(false);
    const [isUpdatePassword, setIsUpdatePassword] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const [isShy, setIsShy] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            if (isShy || !containerRef.current) return;
            const { left, top, width, height } = containerRef.current.getBoundingClientRect();
            const x = (e.clientX - (left + width / 2)) / (width / 2);
            const y = (e.clientY - (top + height / 2)) / (height / 2);
            containerRef.current.style.setProperty('--mouse-x', x.toFixed(2));
            containerRef.current.style.setProperty('--mouse-y', y.toFixed(2));
        };
        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, [isShy]);

    useEffect(() => {
        let s = 0;
        const p = form.password;
        if (p.length >= 6) s++;
        if (/[A-Z]/.test(p)) s++;
        if (/[0-9]/.test(p)) s++;
        if (/[^A-Za-z0-9]/.test(p)) s++;
        setPasswordStrength(s);
    }, [form.password]);

    useEffect(() => {
        const checkUser = async () => {
            const params = new URLSearchParams(window.location.search);
            if (params.get('view') === 'update_password') {
                setIsUpdatePassword(true);
                return;
            }
        };
        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, _session) => {
            if (event === 'PASSWORD_RECOVERY') {
                setIsUpdatePassword(true);
            }
        });
        return () => subscription.unsubscribe();
    }, [navigate]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault(); setError(null);

        if (isUpdatePassword) {
            if (form.password.length < 6) {
                setError('Password must be at least 6 characters');
                return;
            }
            setLoading(true);
            try {
                const { error } = await supabase.auth.updateUser({ password: form.password });
                if (error) throw error;
                alert('Password updated successfully!');
                navigate('/app');
            } catch (err: any) { setError(err.message); } finally { setLoading(false); }
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setError('Please enter a valid email address');
            return;
        }
        if (!isReset && form.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            if (isReset) {
                const { error } = await supabase.auth.resetPasswordForEmail(form.email, {
                    redirectTo: `${window.location.origin}/login?view=update_password`
                });
                if (error) throw error;
                alert('Check your email for the password reset link!');
                setIsReset(false);
            } else {
                if (isLogin) {
                    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
                    if (error) throw error;
                    navigate('/app');
                } else {
                    const { data, error } = await supabase.auth.signUp({
                        email: form.email,
                        password: form.password,
                        options: { data: { full_name: form.name }, emailRedirectTo: window.location.origin }
                    });
                    if (error) throw error;
                    if (data.session) navigate('/app');
                    else alert('Check your email for the confirmation link!');
                }
            }
        } catch (err: any) { setError(err.message); } finally { setLoading(false); }
    };

    const googleLogin = async () => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: { redirectTo: `${window.location.origin}/app`, queryParams: { access_type: 'offline', prompt: 'select_account' } }
            });
            if (error) throw error;
        } catch (err: any) { setError(err.message); setLoading(false); }
    };

    return (
        <div className="auth-container">
            <div className="illustration-panel">
                <div className={`blobs-container ${isShy ? 'is-shy' : ''}`} ref={containerRef}>
                    <div className="blob purple-blob" style={{ transform: 'translate(calc(var(--mouse-x, 0) * -10px), calc(var(--mouse-y, 0) * -10px)) rotate(-10deg)' }}><div className="face face-purple" style={{ transform: 'translate(calc(var(--mouse-x, 0) * 4px), calc(var(--mouse-y, 0) * 4px))' }}><div className="eye" /><div className="eye" /><div className="mouth" /></div></div>
                    <div className="blob orange-blob" style={{ transform: 'translate(calc(var(--mouse-x, 0) * -5px), calc(var(--mouse-y, 0) * -5px))' }}><div className="face face-orange" style={{ transform: 'translate(calc(var(--mouse-x, 0) * 6px), calc(var(--mouse-y, 0) * 6px))' }}><div className="eye" /><div className="eye" /><div className="mouth" /></div></div>
                    <div className="blob yellow-blob" style={{ transform: 'translate(calc(var(--mouse-x, 0) * -15px), calc(var(--mouse-y, 0) * -15px))' }}><div className="face face-yellow" style={{ transform: 'translate(calc(var(--mouse-x, 0) * 8px), calc(var(--mouse-y, 0) * 8px))' }}><div className="eye" /><div className="eye" /><div className="mouth" /></div></div>
                    <div className="blob black-blob" style={{ transform: 'translate(calc(var(--mouse-x, 0) * -8px), calc(var(--mouse-y, 0) * -8px)) rotate(-5deg)' }}><div className="face face-black" style={{ transform: 'translate(calc(var(--mouse-x, 0) * 12px), calc(var(--mouse-y, 0) * 12px))' }}><div className="eye-w" /><div className="eye-w" /><div className="mouth-w" /></div></div>
                </div>
            </div>
            <div className="form-panel">
                <div className="form-wrapper">
                    <div className="mb-8 text-center sm:text-left">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{isUpdatePassword ? 'Update Password' : (isReset ? 'Reset Password' : (isLogin ? 'Welcome back!' : 'Create an account'))}</h1>
                        <p className="text-gray-500">{isUpdatePassword ? 'Enter your new password' : (isReset ? 'Enter your email to receive instructions' : (isLogin ? 'Please enter your details' : 'Start your 30-day free trial'))}</p>
                    </div>
                    {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
                    <form onSubmit={handleAuth} className="space-y-5">
                        {!isLogin && !isReset && !isUpdatePassword && <div><label className="block text-sm font-medium text-gray-700 mb-1">Name</label><input type="text" placeholder="Enter your name" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors bg-transparent" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>}
                        {!isUpdatePassword && <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="email" placeholder="anna@gmail.com" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors bg-transparent" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>}
                        {!isReset && <div>
                            <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors bg-transparent pr-10" onFocus={() => setIsShy(true)} onBlur={() => setIsShy(false)} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-0 bottom-2 text-gray-400 hover:text-gray-600">{showPass ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                            </div>
                            {(isUpdatePassword || !isLogin) && (
                                <div className="mt-2">
                                    <div className="flex gap-1 h-1 mb-1">{[1, 2, 3, 4].map((level) => (<div key={level} className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= level ? (passwordStrength <= 2 ? 'bg-red-400' : passwordStrength === 3 ? 'bg-yellow-400' : 'bg-green-400') : 'bg-gray-200'}`} />))}</div>
                                    <p className="text-xs text-gray-500 text-right">{passwordStrength === 0 ? 'Enter password' : passwordStrength <= 2 ? 'Weak' : passwordStrength === 3 ? 'Medium' : 'Strong'}</p>
                                </div>
                            )}
                        </div>}
                        {!isReset && !isUpdatePassword && <div className="flex items-center justify-between"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" /><span className="text-sm text-gray-500">Remember for 30 days</span></label><button type="button" onClick={() => setIsReset(true)} className="text-sm text-gray-500 hover:text-black">Forgot password?</button></div>}
                        <button type="submit" disabled={loading} className="w-full bg-black text-white py-3 rounded-full font-medium hover:bg-gray-800 transition-all transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Processing...' : (isUpdatePassword ? 'Update Password' : (isReset ? 'Send Instructions' : (isLogin ? 'Log In' : 'Sign Up')))}</button>
                    </form>
                    {!isReset && !isUpdatePassword && <div className="mt-3">
                        <button type="button" onClick={googleLogin} disabled={loading} className="w-full bg-gray-100 text-gray-700 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"><svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>Log in with Google</button>
                    </div>}
                    <div className="mt-8 text-center text-sm text-gray-500">
                        {isReset || isUpdatePassword ? (
                            <button onClick={() => { setIsReset(false); setIsUpdatePassword(false); navigate('/login'); }} className="font-medium text-black hover:underline bg-transparent border-none cursor-pointer">Back to Log In</button>
                        ) : (
                            <>
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-black hover:underline bg-transparent border-none cursor-pointer">{isLogin ? "Sign Up" : "Log In"}</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
