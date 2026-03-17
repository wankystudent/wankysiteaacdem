
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Users, Shield, ShieldOff, LogOut, Search, CheckCircle, ChevronDown, Filter } from 'lucide-react';
import { getSession, authService } from '../services/auth';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';

const ProfessorDashboard: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourseCode, setSelectedCourseCode] = useState('INF-001');
  const [stats, setStats] = useState({ total: 0, active: 0, disabled: 0 });
  const navigate = useNavigate();
  const session = getSession();

  const courses = [
    { name: "Informatique", code: "INF-001" },
    { name: "Canva Mastery", code: "CAN-001" },
    { name: "WordPress", code: "WP-001" },
    { name: "Radio en Ligne", code: "RAD-001" },
    { name: "Réseaux Sociaux", code: "SOC-001" },
    { name: "Sublimation", code: "SUB-001" },
    { name: "Tableaux", code: "TAB-001" }
  ];

  useEffect(() => {
    if (!session || session.role !== 'professor') {
      navigate('/student');
      return;
    }
    loadStudents();
  }, [session, navigate, selectedCourseCode]);

  const loadStudents = async () => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('role', '==', 'student'), where('course_code', '==', selectedCourseCode));
      const querySnapshot = await getDocs(q);
      
      const filtered = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        name: doc.data().full_name,
        accessCode: doc.data().student_code,
        access: doc.data().is_active !== false
      }));

      setStudents(filtered);
      
      const active = filtered.filter((s: any) => s.access).length;
      setStats({
        total: filtered.length,
        active: active,
        disabled: filtered.length - active
      });
    } catch (e) {
      console.error("Failed to load students", e);
    }
  };

  const toggleAccess = async (studentId: string, currentAccess: boolean) => {
    try {
      const userRef = doc(db, 'users', studentId);
      await updateDoc(userRef, {
        is_active: !currentAccess,
        updated_at: new Date().toISOString()
      });
      loadStudents();
    } catch (e) {
      console.error("Failed to toggle access", e);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/student');
  };

  const filteredStudents = students.filter(s => 
    (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (s.accessCode || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50 px-4 font-body">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-[#003366] p-4 rounded-2xl text-white shadow-xl">
                <Users size={32} />
            </div>
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Professor Dashboard</h1>
                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{session?.name || 'Director'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm">
             <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-inner"><Users /></div>
                <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Students</p>
                    <p className="text-4xl font-black text-gray-800">{stats.total}</p>
                </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="p-4 bg-green-50 text-green-600 rounded-2xl shadow-inner"><CheckCircle /></div>
                <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Active Access</p>
                    <p className="text-4xl font-black text-gray-800">{stats.active}</p>
                </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="p-4 bg-red-50 text-red-600 rounded-2xl shadow-inner"><ShieldOff /></div>
                <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Disabled</p>
                    <p className="text-4xl font-black text-gray-800">{stats.disabled}</p>
                </div>
            </div>
        </div>

        {/* Course Filter & Search */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
            <div className="p-8 border-b border-gray-50 flex flex-col lg:flex-row justify-between items-center gap-6">
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="relative w-full sm:w-64 group">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#003366] transition-colors" size={18} />
                        <select 
                            value={selectedCourseCode}
                            onChange={(e) => setSelectedCourseCode(e.target.value)}
                            className="w-full pl-12 pr-10 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#003366] focus:bg-white transition-all appearance-none font-black text-xs uppercase tracking-widest cursor-pointer"
                        >
                            {courses.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>
                    
                    <div className="relative w-full sm:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#003366] transition-colors" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search name or code..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#003366] focus:bg-white transition-all font-bold text-sm"
                        />
                    </div>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Current List</p>
                   <p className="text-sm font-black text-[#003366] uppercase">{courses.find(c => c.code === selectedCourseCode)?.name}</p>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <tr>
                            <th className="p-8">Student Name</th>
                            <th className="p-8">Access Code</th>
                            <th className="p-8">Status</th>
                            <th className="p-8 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredStudents.map(student => (
                            <tr key={student.accessCode} className="hover:bg-gray-50 transition-colors group">
                                <td className="p-8 font-black text-gray-800 text-lg tracking-tight">
                                   <div className="flex items-center gap-3">
                                      {student.name}
                                      {!student.editableName && <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border border-blue-100">Official</span>}
                                   </div>
                                </td>
                                <td className="p-8">
                                   <span className="font-mono font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 uppercase text-xs tracking-widest">{student.accessCode}</span>
                                </td>
                                <td className="p-8">
                                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${student.access ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {student.access ? <CheckCircle size={14} /> : <ShieldOff size={14} />}
                                        {student.access ? 'Active' : 'Disabled'}
                                    </span>
                                </td>
                                <td className="p-8 text-center">
                                    <button 
                                        onClick={() => toggleAccess(student.id, student.access)}
                                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95 ${student.access ? 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white' : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white'}`}
                                    >
                                        {student.access ? 'Revoke Access' : 'Grant Access'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredStudents.length === 0 && (
                    <div className="p-24 text-center">
                       <Search size={64} className="mx-auto text-gray-100 mb-6" />
                       <p className="text-xl font-black text-gray-300 uppercase tracking-widest">No students match your search.</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessorDashboard;
