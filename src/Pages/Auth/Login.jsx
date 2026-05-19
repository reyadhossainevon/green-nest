import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import app from '../../Firebase/Firebase.config';

const auth = getAuth(app);

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Get the destination the user came from, default back to landing page root "/"
    const from = location.state?.from?.pathname || "/";

    const handleLogin = (e) => {
        e.preventDefault();
        setErrorMessage('');
        setLoading(true);

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log("Logged in user:", result.user);
                alert(`Welcome back, ${result.user.displayName || 'User'}!`);
                form.reset();
                navigate(from, { replace: true }); // Send them straight to their destination
            })
            .catch((error) => {
                console.error(error.code);
                // When details don't match, instruct them to register or check entry fields
                if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
                    setErrorMessage("Account matching these credentials not found. Please register first if you don't have an account!");
                    alert("This account does not exist or credentials do not match. Please register first!");
                } else {
                    setErrorMessage(error.message.replace("Firebase: ", ""));
                }
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md border border-stone-100 mt-10">
            <h2 className="text-2xl font-black text-stone-900 mb-1">Login to Account</h2>
            <p className="text-stone-500 text-xs mb-6">Welcome back to GreenNest.</p>

            {errorMessage && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl mb-4 font-semibold">
                    ⚠️ {errorMessage}
                </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
                <div className="form-control w-full">
                    <label className="label py-1"><span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Email Address</span></label>
                    <input type="email" name="email" required placeholder="yourname@gmail.com" className="w-full text-sm text-stone-800 bg-white rounded-xl border border-stone-200 px-4 h-12 focus:outline-hidden focus:border-emerald-600" />
                </div>
                <div className="form-control w-full">
                    <label className="label py-1"><span className="label-text font-bold text-[11px] uppercase tracking-wider text-stone-500">Password</span></label>
                    <input type="password" name="password" required placeholder="Enter password" className="w-full text-sm text-stone-800 bg-white rounded-xl border border-stone-200 px-4 h-12 focus:outline-hidden focus:border-emerald-600" />
                </div>

                <button type="submit" disabled={loading} className="w-full btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl py-3.5 border-none mt-2">
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>

            <div className="mt-6 text-center text-xs text-stone-500">
                Don't have an account? <Link to="/auth/register" className="text-stone-900 font-bold hover:underline">Register instead</Link>
            </div>
        </div>
    );
};

export default Login;