
import React, { useState, useEffect } from 'react';
import { authService } from '../services/auth';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { User, TranslationDictionary, Language } from '../types';
import { 
  ShieldCheck, Loader2, LayoutDashboard, BookOpen, 
  DollarSign, Award, LogOut, Lock, AlertCircle, 
  Mail, KeyRound, Fingerprint, ChevronRight, UserPlus,
  ArrowLeft, Video, CreditCard, UserCircle, Settings, 
  Download, Clock, CheckCircle, Smartphone
} from 'lucide-react';
import ExamSystem from './ExamSystem';
import IDGenerator from './IDGenerator';
import CertificateGenerator from './CertificateGenerator';

interface Props { t: TranslationDictionary; lang: Language; }

const StudentPortal: React.FC<Props> = ({ t, lang }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [authMode, setAuthMode] = useState<'code' | 'email'>('code');
  const [authForm, setAuthForm] = useState({ 
    code: '', pin: '', email: '', password: '', fullName: '', confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLate, setIsLate] = useState(false);
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const profile = await authService.getCurrentProfile();
      if (profile) {
        setUser(profile);
        fetchPayments(profile.id as string);
        checkPaymentStatus(profile.id as string);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchPayments = async (userId: string) => {
    try {
      const paymentsRef = collection(db, 'payments');
      const q = query(paymentsRef, where('user_id', '==', userId), orderBy('year', 'desc'), orderBy('month', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPayments(data);
    } catch (err) {
      console.error("Error fetching payments:", err);
      setPayments([]);
    }
  };

  const checkPaymentStatus = async (userId: string) => {
    try {
      const paymentsRef = collection(db, 'payments');
      const q = query(paymentsRef, where('user_id', '==', userId), where('status', '==', 'late'));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) setIsLate(true);
    } catch (err) {
      console.error("Error checking payment status:", err);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegistering) {
        if (authForm.password !== authForm.confirmPassword) throw new Error("Passwords do not match.");
        const result = await authService.signUpEmail(authForm.email, authForm.password, authForm.fullName);
        if (result.error) throw result.error;
        alert("Account created! Log in to link your code.");
        setIsRegistering(false);
      } else {
        let result;
        if (authMode === 'code') {
          result = await authService.loginWithCode(authForm.code, authForm.pin);
        } else {
          result = await authService.loginEmail(authForm.email, authForm.password);
        }
        if (result.error) throw result.error;
        const profile = result.profile || await authService.getCurrentProfile();
        setUser(profile);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center bg-gray-50"><Loader2 className="animate-spin text-[#003366]" size={48} /></div>;

  if (!user) return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-brand-light flex items-center justify-center font-body">
      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl w-full max-w-md border-t-8 border-[#003366] relative overflow-hidden">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-50 text-[#003366] rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner border border-blue-100">
            {isRegistering ? <UserPlus size={40} /> : <ShieldCheck size={40} />}
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">{isRegistering ? 'New Student' : 'Student Portal'}</h2>
          <p className="text-gray-400 text-sm font-medium mt-2">{isRegistering ? 'Create your institutional account' : 'Welcome back to Wanky Academy'}</p>
        </div>

        {!isRegistering && (
          <div className="flex p-1 bg-gray-100 rounded-2xl mb-8">
             <button onClick={() => setAuthMode('code')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authMode === 'code' ? 'bg-white text-[#003366] shadow-sm' : 'text-gray-400'}`}>Code Login</button>
             <button onClick={() => setAuthMode('email')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authMode === 'email' ? 'bg-white text-[#003366] shadow-sm' : 'text-gray-400'}`}>Email Login</button>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          {isRegistering ? (
            <>
              <input type="text" placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-bold" value={authForm.fullName} onChange={e => setAuthForm({...authForm, fullName: e.target.value})} required />
              <input type="email" placeholder="Email" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-bold" value={authForm.email} onChange={e => setAuthForm({...authForm, email: e.target.value})} required />
              <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none" value={authForm.password} onChange={e => setAuthForm({...authForm, password: e.target.value})} required />
              <input type="password" placeholder="Confirm Password" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none" value={authForm.confirmPassword} onChange={e => setAuthForm({...authForm, confirmPassword: e.target.value})} required />
            </>
          ) : authMode === 'code' ? (
            <>
              <input type="text" placeholder="WA-INF-2025-XXXX" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-mono text-center uppercase" value={authForm.code} onChange={e => setAuthForm({...authForm, code: e.target.value})} required />
              <input type="password" maxLength={4} placeholder="PIN (4 digits)" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none text-center tracking-[1em]" value={authForm.pin} onChange={e => setAuthForm({...authForm, pin: e.target.value})} required />
            </>
          ) : (
            <>
              <input type="email" placeholder="Email" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-bold" value={authForm.email} onChange={e => setAuthForm({...authForm, email: e.target.value})} required />
              <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none" value={authForm.password} onChange={e => setAuthForm({...authForm, password: e.target.value})} required />
            </>
          )}
          
          {error && <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100 flex items-center gap-3"><AlertCircle size={18} /> {error}</div>}

          <button type="submit" className="w-full bg-[#003366] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-[#002244] transition-all transform active:scale-95 flex items-center justify-center gap-3">
            {isRegistering ? 'Register Now' : 'Enter Portal'} <ChevronRight size={18} />
          </button>
        </form>

        <button onClick={() => setIsRegistering(!isRegistering)} className="w-full mt-6 text-gray-400 font-bold text-xs hover:text-[#003366]">{isRegistering ? 'Already have an account? Login' : 'No account? Register here'}</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 bg-gray-50 flex font-body">
       <aside className="w-72 bg-white border-r border-gray-100 p-8 flex flex-col justify-between hidden lg:flex">
          <div className="space-y-4">
             <div className="mb-10 text-center">
                <div className="w-20 h-20 rounded-3xl bg-[#003366] text-white flex items-center justify-center mx-auto mb-4 font-black text-2xl shadow-xl overflow-hidden">
                   {user.avatar_url ? <img src={user.avatar_url} className="w-full h-full object-cover" /> : user.name.charAt(0)}
                </div>
                <h3 className="font-black text-gray-900 truncate">{user.name}</h3>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{user.role}</p>
             </div>

             {[
               { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20}/> },
               { id: 'courses', label: 'My Courses', icon: <BookOpen size={20}/> },
               { id: 'payments', label: 'Payments', icon: <DollarSign size={20}/> },
               { id: 'exam', label: 'Final Exam', icon: <Award size={20}/> },
               { id: 'id-card', label: 'Student ID', icon: <UserCircle size={20}/> },
               { id: 'settings', label: 'Settings', icon: <Settings size={20}/> },
             ].map(item => (
               <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === item.id ? 'bg-[#003366] text-white shadow-xl translate-x-2' : 'text-gray-400 hover:bg-blue-50 hover:text-[#003366]'}`}>
                 {item.icon} {item.label}
               </button>
             ))}
          </div>
          
          <button onClick={() => authService.logout().then(() => window.location.reload())} className="w-full flex items-center justify-center gap-4 p-4 text-red-500 font-black uppercase text-[10px] tracking-widest hover:bg-red-50 rounded-2xl transition-all">
             <LogOut size={20}/> Logout
          </button>
       </aside>

       <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
          {activeTab === 'dashboard' && (
             <div className="animate-in fade-in duration-500 max-w-5xl">
                <header className="mb-12">
                   <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-4">Welcome back, {user.name}</h1>
                   <div className="flex flex-wrap gap-4">
                      <span className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest">ID: {user.idNumber}</span>
                      <span className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-[10px] font-black text-blue-600 uppercase tracking-widest">Course: {user.courseCode || 'N/A'}</span>
                   </div>
                </header>

                <div className="grid lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-2 bg-[#003366] rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                      <div className="relative z-10">
                        <span className="bg-[#FFD700] text-[#003366] px-4 py-1 rounded-full text-[9px] font-black uppercase mb-8 inline-block shadow-lg">Current Module</span>
                        <h2 className="text-5xl font-black mb-4 tracking-tighter leading-none">{user.courseCode || 'Informatics'}</h2>
                        <p className="text-blue-100 mb-12 max-w-sm font-medium text-lg leading-relaxed">Continue your digital journey and earn your certification.</p>
                        <button onClick={() => setActiveTab('courses')} className="bg-white text-[#003366] px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl">Resume Class</button>
                      </div>
                      <BookOpen size={250} className="absolute right-[-60px] bottom-[-60px] text-white/5 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
                   </div>

                   <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col justify-between">
                      <h3 className="text-xl font-black text-gray-900 mb-2">Certifications</h3>
                      <div className="py-8 text-center text-gray-200">
                         <Award size={80} className="mx-auto" />
                      </div>
                      <button onClick={() => setActiveTab('exam')} className="w-full bg-gray-50 text-gray-800 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100">View Progress</button>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'courses' && (
             <div className="max-w-5xl space-y-12 animate-in slide-in-from-bottom-4">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-3xl flex gap-4">
                   <AlertCircle className="text-yellow-600 shrink-0" />
                   <p className="text-sm text-yellow-800 font-medium">⚠️ This video content comes from external educational sources. Wanky Academy provides educational curation and professional certification pathways. Content remains the property of original creators.</p>
                </div>
                <div className="aspect-video bg-black rounded-[3rem] shadow-2xl overflow-hidden">
                   <iframe className="w-full h-full" src="https://www.youtube.com/embed/videoseries?list=PLhPq9kX3w0HzODWOWaDxIeVcIi91xyUxL" />
                </div>
             </div>
          )}

          {activeTab === 'payments' && (
             <div className="max-w-4xl space-y-8 animate-in fade-in">
                <h2 className="text-3xl font-black text-gray-900">Payment History</h2>
                <div className="grid gap-4">
                   {['January', 'February', 'March', 'April', 'Registration'].map((label, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-2xl ${idx < 2 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                               <CreditCard size={24} />
                            </div>
                            <div>
                               <p className="font-black text-gray-800 uppercase tracking-widest text-xs">{label} Payment</p>
                               <p className="text-xs text-gray-400 font-bold">{idx < 2 ? 'PAID ON 05/2025' : 'PENDING - DUE 15TH'}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-4">
                            <p className="font-black text-gray-800">$1,500.00</p>
                            {idx < 2 ? <CheckCircle className="text-green-500" /> : <button className="bg-[#003366] text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-800">Pay Now</button>}
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {activeTab === 'exam' && (
             <ExamSystem courseCode={user.courseCode || 'INF-001'} onComplete={(score) => alert('Exam Finished: ' + score)} />
          )}

          {activeTab === 'id-card' && (
             <IDGenerator user={user} t={t.id_card} lang={lang} />
          )}

          {activeTab === 'settings' && (
             <div className="max-w-2xl bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 animate-in zoom-in-95">
                <h2 className="text-2xl font-black text-gray-900 mb-8">Account Settings</h2>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                      <input type="text" value={user.name} className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-bold" readOnly={user.code_locked} />
                      {user.code_locked && <p className="text-[10px] text-gray-400 italic">Locked by Administration</p>}
                   </div>
                   <div className="pt-6 border-t border-gray-100">
                      <button className="bg-[#003366] text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg">Save Changes</button>
                   </div>
                </div>
             </div>
          )}
       </main>
    </div>
  );
};

export default StudentPortal;
