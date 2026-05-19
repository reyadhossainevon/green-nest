import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider'; 

const Register = () => {
    const { createUser, updateUser, signInWithGoogle } = useContext(AuthContext);
    const navigate = useNavigate();

    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // ─── 1. HANDLE STANDARD EMAIL REGISTRATION ───────────────────
    const handleRegister = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsSubmitting(true);

        const form = e.target;
        const fullName = form.fullName.value;
        const email = form.email.value;
        const password = form.password.value;

        if (password.length < 6) {
            setErrorMessage('Password must be at least 6 characters long.');
            setIsSubmitting(false);
            return;
        }

        try {
            await createUser(email, password);
            await updateUser(fullName);
            alert("Registration successful!");
            form.reset();
            navigate('/');
        } catch (error) {
            console.error("Registration Error:", error.message);
            setErrorMessage(error.message.replace("Firebase: ", ""));
        } finally {
            setIsSubmitting(false);
        }
    };

    // ─── 2. HANDLE GOOGLE AUTOMATIC AUTHENTICATION ───────────────
    const handleGoogleSignIn = () => {
        setErrorMessage('');
        
        signInWithGoogle()
            .then((result) => {
                console.log("Google Registered User:", result.user);
                alert(`Welcome to GreenNest, ${result.user.displayName}!`);
                navigate('/'); // Redirects to the homepage automatically
            })
            .catch((error) => {
                console.error("Google Auth Error:", error.message);
                setErrorMessage(error.message.replace("Firebase: ", ""));
            });
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-3xl shadow-md border border-stone-100 mt-6">
            <h2 className="text-2xl font-black text-stone-900 mb-1">Create Account</h2>
            <p className="text-stone-500 text-xs mb-6">Join GreenNest to collect and care for plants.</p>

            {errorMessage && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl mb-4 font-semibold">
                    ⚠️ {errorMessage}
                </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
                <div className="form-control w-full">
                    <label className="label py-1"><span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Full Name</span></label>
                    <input type="text" name="fullName" required placeholder="Reyad Hossain" className="w-full text-sm text-stone-800 bg-white rounded-xl border border-stone-200 px-4 h-12 focus:outline-hidden focus:border-emerald-600" />
                </div>

                <div className="form-control w-full">
                    <label className="label py-1"><span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Email Address</span></label>
                    <input type="email" name="email" required placeholder="reyadhasan266@gmail.com" className="w-full text-sm text-stone-800 bg-white rounded-xl border border-stone-200 px-4 h-12 focus:outline-hidden focus:border-emerald-600" />
                </div>

                <div className="form-control w-full">
                    <label className="label py-1"><span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Password</span></label>
                    <input type="password" name="password" required placeholder="Create password" className="w-full text-sm text-stone-800 bg-white rounded-xl border border-stone-200 px-4 h-12 focus:outline-hidden focus:border-emerald-600" />
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl py-3.5 h-auto min-h-0 border-none transition-transform active:scale-99 mt-2 disabled:bg-stone-200">
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>
            </form>

            {/* Visual Divider Line Layout Element */}
            <div className="divider my-5 text-stone-400 text-[11px] uppercase font-bold tracking-wider">OR</div>

            {/* Google Authentication Control Option Button */}
            <button 
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full btn btn-outline border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 text-stone-700 font-bold rounded-xl py-3 h-auto min-h-0 transition-all flex items-center justify-center gap-2"
            >
                {/* SVG Google Identity Vector Graphic Icon */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.432 2.06 15.66 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.745-.079-1.32-.174-1.886H12.24z"/>
                </svg>
                Continue with Google
            </button>

            <div className="mt-6 text-center text-xs text-stone-500">
                Already have an account?{' '}
                <Link to="/auth/login" className="text-stone-900 font-bold hover:underline">
                    Login instead
                </Link>
            </div>
        </div>
    );
};

export default Register;