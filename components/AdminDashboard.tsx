
import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, updateDoc, doc, orderBy } from 'firebase/firestore';
import { 
  Users, DollarSign, Calendar, MessageCircle, 
  Search, CheckCircle, XCircle, Loader2, Filter,
  TrendingUp, Award, ClipboardList, ShieldAlert,
  BarChart, Download, Plus, MoreVertical, LogOut
} from 'lucide-react';
import { Profile, Payment, Attendance, Enrollment } from '../types';
import { getSession, authService } from '../services/auth';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [students, setStudents] = useState<Profile[]>([]);
  const [localStudents, setLocalStudents] = useState<any[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const session = getSession();

  useEffect(() => {
    if (!session || (session.role !== 'admin' && session.role !== 'professor')) {
      navigate('/student');
      return;
    }
    fetchInitialData();
    fetchLocalData();
  }, [session, navigate]);

  const fetchLocalData = async () => {
    try {
      const response = await fetch('/api/admin/local-students');
      const data = await response.json();
      setLocalStudents(data);
    } catch (error) {
      console.error("Error fetching local data:", error);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/student');
  };

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const studentsQuery = query(collection(db, 'users'), where('role', '==', 'student'));
      const paymentsQuery = query(collection(db, 'payments'), orderBy('created_at', 'desc'));
      const attendanceQuery = query(collection(db, 'attendance'), orderBy('date', 'desc'));

      const [studentsSnap, paymentsSnap, attendanceSnap] = await Promise.all([
        getDocs(studentsQuery),
        getDocs(paymentsQuery),
        getDocs(attendanceQuery)
      ]);

      setStudents(studentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Profile)));
      setPayments(paymentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Payment)));
      setAttendance(attendanceSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Attendance)));
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const markPaymentPaid = async (paymentId: string) => {
    try {
      const paymentRef = doc(db, 'payments', paymentId);
      await updateDoc(paymentRef, { 
        status: 'paid', 
        paid_at: new Date().toISOString() 
      });
      fetchInitialData();
    } catch (error) {
      console.error("Error updating payment:", error);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-[#003366]" size={64} /></div>;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-[#003366] text-white rounded-2xl flex items-center justify-center shadow-2xl">
                 <ClipboardList size={32} />
              </div>
              <div>
                 <h1 className="text-4xl font-black text-gray-900 tracking-tight">WA Central Admin</h1>
                 <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Management Console v3.0</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm">
                 <LogOut size={18} /> Logout
              </button>
              <nav className="flex items-center gap-2 bg-white p-2 rounded-3xl shadow-lg border border-gray-100 overflow-x-auto max-w-full">
                 {[
                   { id: 'overview', label: 'Overview', icon: <TrendingUp size={16}/> },
                   { id: 'students', label: 'Students', icon: <Users size={16}/> },
                   { id: 'local', label: 'Local List', icon: <ClipboardList size={16}/> },
                   { id: 'payments', label: 'Payments', icon: <DollarSign size={16}/> },
                   { id: 'attendance', label: 'Attendance', icon: <Calendar size={16}/> }
                 ].map(tab => (
                   <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-[#003366] text-white shadow-xl' : 'text-gray-400 hover:bg-gray-50'}`}>
                     {tab.icon} {tab.label}
                   </button>
                 ))}
              </nav>
           </div>
        </header>

        {activeTab === 'overview' && (
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-4">
              {[
                { label: 'Active Students', value: students.length, trend: '+4%', icon: <Users />, color: 'text-blue-600' },
                { label: 'Collection Rate', value: '82%', trend: '+12%', icon: <DollarSign />, color: 'text-green-600' },
                { label: 'Attendance Avg', value: '94%', trend: '-2%', icon: <Calendar />, color: 'text-purple-600' },
                { label: 'Certs Issued', value: '42', trend: '+15%', icon: <Award />, color: 'text-yellow-600' }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between">
                   <div className="flex justify-between items-start mb-4">
                      <div className={`p-4 rounded-2xl bg-gray-50 ${stat.color}`}>{stat.icon}</div>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{stat.trend}</span>
                   </div>
                   <div>
                      <p className="text-4xl font-black text-gray-800 mb-1">{stat.value}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                   </div>
                </div>
              ))}
              
              <div className="md:col-span-2 lg:col-span-3 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 min-h-[400px]">
                 <div className="flex justify-between items-center mb-10">
                    <h3 className="text-xl font-black text-gray-800">Registration Analytics</h3>
                    <div className="flex gap-2">
                       <button className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100"><Download size={18} /></button>
                       <button className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100"><MoreVertical size={18} /></button>
                    </div>
                 </div>
                 <div className="flex items-center justify-center h-64 text-gray-200">
                    <BarChart size={120} />
                    <p className="absolute text-gray-400 font-bold uppercase tracking-widest text-xs">Visualizing performance data...</p>
                 </div>
              </div>

              <div className="bg-[#003366] p-10 rounded-[3rem] text-white shadow-2xl flex flex-col justify-between relative overflow-hidden">
                 <div className="relative z-10">
                    <h3 className="text-lg font-black mb-6 uppercase tracking-widest">Late Notices</h3>
                    <p className="text-4xl font-black mb-4">12</p>
                    <p className="text-xs text-blue-200 font-bold leading-relaxed mb-10">Students are overdue for March tuition. Automated reminders sent.</p>
                    <button className="w-full bg-white text-[#003366] py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all">Review List</button>
                 </div>
                 <ShieldAlert size={150} className="absolute right-[-30px] bottom-[-30px] opacity-10 rotate-12" />
              </div>
           </div>
        )}

        {activeTab === 'students' && (
           <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in">
              <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                 <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Search by name or code..." className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#003366] outline-none font-bold text-sm" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                 </div>
                 <div className="flex gap-4">
                    <button 
                      onClick={async () => {
                        if (window.confirm('Are you sure you want to import the first 13 students?')) {
                          try {
                            const response = await fetch('/api/admin/import-initial-students', { method: 'POST' });
                            const data = await response.json();
                            alert(`Import completed: ${data.message || 'Success'}`);
                            fetchInitialData();
                          } catch (error) {
                            console.error("Error importing students:", error);
                            alert("Error importing students. Check console.");
                          }
                        }
                      }}
                      className="px-6 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                    >
                      Import Initial 13
                    </button>
                    <button 
                      onClick={async () => {
                        if (window.confirm('Are you sure you want to populate the remaining students (14-100)?')) {
                          try {
                            const response = await fetch('/api/admin/create-remaining-students', { method: 'POST' });
                            const data = await response.json();
                            alert(`Migration completed: ${data.message || 'Success'}`);
                            fetchInitialData();
                          } catch (error) {
                            console.error("Error populating students:", error);
                            alert("Error populating students. Check console.");
                          }
                        }
                      }}
                      className="px-6 py-4 bg-amber-50 text-amber-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-amber-600 hover:text-white transition-all"
                    >
                      Populate 14-100
                    </button>
                    <button className="px-6 py-4 bg-gray-50 rounded-2xl font-black uppercase text-[10px] tracking-widest text-gray-500 hover:bg-gray-100"><Filter size={16} className="inline mr-2"/> Filter</button>
                    <button className="px-8 py-4 bg-[#003366] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-blue-800"><Plus size={16} className="inline mr-2"/> Add Student</button>
                 </div>
              </div>
              <table className="w-full text-left">
                 <thead className="bg-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    <tr>
                       <th className="p-8">Student</th>
                       <th className="p-8">Course</th>
                       <th className="p-8">Status</th>
                       <th className="p-8 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    {students.filter(s => s.full_name.toLowerCase().includes(searchTerm.toLowerCase())).map(s => (
                       <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                          <td className="p-8 flex items-center gap-4">
                             <div className="w-12 h-12 rounded-xl bg-[#003366] text-white flex items-center justify-center font-black">{s.full_name.charAt(0)}</div>
                             <div>
                                <p className="font-black text-gray-800">{s.full_name}</p>
                                <p className="text-[10px] font-bold text-blue-600 tracking-widest">{s.student_code || 'UNLINKED'}</p>
                             </div>
                          </td>
                          <td className="p-8">
                             <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{s.course_code || 'NONE'}</span>
                          </td>
                          <td className="p-8">
                             <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span className="text-[10px] font-black uppercase tracking-widest">Active</span>
                             </div>
                          </td>
                          <td className="p-8 text-right">
                             <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><MoreVertical size={18}/></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        )}

        {activeTab === 'local' && (
           <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in">
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                 <div>
                    <h3 className="text-xl font-black text-gray-800">Local Students List</h3>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Source: students_data.json</p>
                 </div>
                 <button 
                   onClick={async () => {
                     if (window.confirm('Import these 13 students to Firebase?')) {
                       try {
                         const response = await fetch('/api/admin/import-initial-students', { method: 'POST' });
                         const data = await response.json();
                         alert(`Import completed: ${data.message}`);
                         fetchInitialData();
                       } catch (error) {
                         alert("Import failed");
                       }
                     }
                   }}
                   className="px-8 py-4 bg-[#003366] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-blue-800"
                 >
                   Sync to Firebase
                 </button>
              </div>
              <table className="w-full text-left">
                 <thead className="bg-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    <tr>
                       <th className="p-8">Name</th>
                       <th className="p-8">Email</th>
                       <th className="p-8">Code</th>
                       <th className="p-8">PIN</th>
                       <th className="p-8">Status</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    {localStudents.map((s, i) => {
                       const isImported = students.some(fs => fs.student_code === s.student_code);
                       return (
                          <tr key={i} className="hover:bg-gray-50 transition-colors">
                             <td className="p-8 font-black text-gray-800">{s.full_name}</td>
                             <td className="p-8 text-sm text-gray-500">{s.email}</td>
                             <td className="p-8 font-mono font-bold text-blue-600">{s.student_code}</td>
                             <td className="p-8 font-mono text-gray-400">{s.pin}</td>
                             <td className="p-8">
                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${isImported ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                                   {isImported ? 'Imported' : 'Pending'}
                                </span>
                             </td>
                          </tr>
                       );
                    })}
                 </tbody>
              </table>
           </div>
        )}

        {activeTab === 'payments' && (
           <div className="grid lg:grid-cols-3 gap-8 animate-in fade-in">
              <div className="lg:col-span-2 bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
                 <div className="p-8 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                    <h3 className="font-black uppercase tracking-widest text-xs text-gray-400">Recent Transactions</h3>
                    <button className="text-blue-600 font-black text-[10px] uppercase tracking-widest">View All</button>
                 </div>
                 <div className="divide-y divide-gray-50">
                    {payments.map(p => (
                       <div key={p.id} className="p-8 flex items-center justify-between hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                             <div className={`p-3 rounded-2xl ${p.status === 'paid' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}><DollarSign size={20}/></div>
                             <div>
                                <p className="font-black text-gray-800 uppercase tracking-widest text-[10px]">{p.type} - Month {p.month}</p>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">ID: {p.user_id.slice(0,8)}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="font-black text-gray-800">${p.amount}</p>
                             <p className={`text-[9px] font-black uppercase tracking-widest ${p.status === 'paid' ? 'text-green-500' : 'text-red-500'}`}>{p.status}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
              
              <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100">
                 <h3 className="text-lg font-black text-gray-800 mb-8 border-b pb-4">Quick Record</h3>
                 <form className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Code</label>
                       <input type="text" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#003366] font-bold" placeholder="WA-INF-..." />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Month</label>
                       <select className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold appearance-none">
                          <option>January</option>
                          <option>February</option>
                          <option>March</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</label>
                       <input type="number" defaultValue={1500} className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold" />
                    </div>
                    <button className="w-full bg-[#003366] text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">Post Payment</button>
                 </form>
              </div>
           </div>
        )}

        {activeTab === 'attendance' && (
           <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in">
              <div className="p-8 bg-[#003366] text-white flex justify-between items-center">
                 <div>
                    <h3 className="text-xl font-black tracking-tight">Saturday Sessions</h3>
                    <p className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em] mt-1">Course Informatics: Dec - Apr</p>
                 </div>
                 <button className="bg-white text-[#003366] px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg">Export Report</button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 p-8">
                 {[1, 2, 3, 4, 5, 6, 7, 8].map(session => (
                    <div key={session} className="p-6 rounded-[2rem] border-2 border-gray-50 hover:border-blue-100 transition-all cursor-pointer group">
                       <div className="flex justify-between items-start mb-6">
                          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-[#003366] group-hover:text-white transition-colors"><Calendar size={18}/></div>
                          <span className="text-[9px] font-black bg-gray-100 px-3 py-1 rounded-full uppercase text-gray-500">Completed</span>
                       </div>
                       <p className="font-black text-gray-800 text-sm">Sat, Dec {6 + (session-1)*7}, 2025</p>
                       <p className="text-[9px] font-black text-gray-400 uppercase mt-1">Session #{session}</p>
                    </div>
                 ))}
                 <div className="p-6 rounded-[2rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-[#003366] hover:text-[#003366] transition-all cursor-pointer">
                    <Plus size={32} className="mb-2"/>
                    <p className="text-[10px] font-black uppercase tracking-widest">Manual Session</p>
                 </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
