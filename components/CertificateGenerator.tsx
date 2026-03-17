
import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { User, CertificateRegistryRecord } from '../types';
import { ASSETS } from '../constants';
import { Download, Loader2, Lock, CheckCircle } from 'lucide-react';
import { saveCertificateToFirebase } from '../services/firebase';
import { generateCertificateId, saveCertificateRecord, getDeviceHash, getExistingCertificateRecord } from '../services/auth';

interface Props { 
  user: User; 
  courseName: string;
  courseId: string;
  completionDate: string;
  lang?: 'en' | 'es' | 'fr' | 'ht';
}

const CertificateGenerator: React.FC<Props> = ({ user, courseName, courseId, completionDate, lang = 'en' }) => {
  const certRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [certId, setCertId] = useState('');
  const currentScore = user?.quizScores?.[courseId] ?? 0;
  const isUnlocked = currentScore >= 70;

  useEffect(() => {
    // Check if certificate already exists in local registry to maintain ID consistency
    const existing = getExistingCertificateRecord(user.accessCode || user.idNumber, courseName);
    if (existing) {
      setCertId(existing.certId);
    } else if (isUnlocked) {
      // Temporary ID for UI until generation
      setCertId("Awaiting Generation...");
    } else {
      setCertId("Locked");
    }
  }, [courseId, user.accessCode, user.idNumber, courseName, isUnlocked]);

  const labels = {
    title: lang === 'es' ? 'Certificado' : 'Certificate',
    subtitle: lang === 'es' ? 'de Finalización' : 'of Completion',
    thisCertifies: lang === 'es' ? 'Esto certifica que' : 'This certifies that',
    completed: lang === 'es' ? 'ha completado con éxito el curso' : 'has successfully completed the course',
    issueDate: lang === 'es' ? 'Fecha de Emisión' : 'Issue Date',
    studentId: lang === 'es' ? 'ID del Estudiante' : 'Student ID',
    certId: lang === 'es' ? 'ID de Certificado' : 'Certificate ID',
    download: lang === 'es' ? 'Descargar PDF' : 'Download PDF',
    locked: lang === 'es' ? 'Bloqueado (Mínimo 70%)' : 'Locked (Minimum 70%)'
  };

  const downloadPDF = async () => {
    if (!certRef.current || isGenerating || !isUnlocked) return;
    setIsGenerating(true);

    try {
      let finalCertId = certId;
      const existing = getExistingCertificateRecord(user.accessCode || user.idNumber, courseName);

      // 1. Logic for NEW certificate registration
      if (!existing) {
        finalCertId = generateCertificateId();
        setCertId(finalCertId);

        const record: CertificateRegistryRecord = {
          certId: finalCertId,
          studentId: user.accessCode || user.idNumber,
          studentName: user.name,
          course: courseName,
          score: currentScore,
          issuedAt: new Date().toISOString(),
          deviceHash: getDeviceHash(),
          status: 'valid'
        };

        // Save locally for anti-fraud & offline verify
        saveCertificateRecord(record);

        // Optional: Also save to Firebase (existing logic preserved)
        saveCertificateToFirebase({ 
          certId: finalCertId, 
          student: user.name, 
          course: courseName, 
          level: 'Professional', 
          issueDate: completionDate, 
          hash: record.deviceHash, 
          createdAt: record.issuedAt 
        }).catch(() => {});
      } else {
        finalCertId = existing.certId;
      }

      await new Promise(r => requestAnimationFrame(r));
      const canvas = await html2canvas(certRef.current, { scale: 3, useCORS: true, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'in', format: [11, 14] });
      pdf.addImage(imgData, 'PNG', 0.5, 0.5, 10, 13);
      pdf.save(`Certificate-${user.accessCode || 'STUDENT'}-${courseId}.pdf`);
      
    } catch (err) {
      console.error(err);
      alert("Error generating PDF.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Standardized Verify URL for QR
  const verifyUrl = `${window.location.origin}/verify.html?cid=${certId}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyUrl)}`;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isUnlocked ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
            <CheckCircle size={20} />
          </div>
          <div>
            <div className="text-sm font-black text-[#003366] uppercase tracking-tight">{courseName}</div>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Score: {currentScore}%</div>
          </div>
        </div>
        <button onClick={downloadPDF} disabled={!isUnlocked || isGenerating} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg ${isUnlocked ? 'bg-[#003366] hover:bg-[#002244]' : 'bg-gray-300'}`}>
          {isGenerating ? <Loader2 size={14} className="animate-spin" /> : isUnlocked ? <Download size={14} /> : <Lock size={14} />}
          {isUnlocked ? labels.download : labels.locked}
        </button>
      </div>

      {isUnlocked && (
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
           <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Registry ID:</span>
           <span className="text-[10px] font-mono font-bold text-blue-600">{certId}</span>
        </div>
      )}

      {/* Hidden high-res capture container */}
      <div className="fixed -left-[9999px]">
        <div ref={certRef} className="bg-white text-center p-16 border-[12px] border-double border-[#003366]" style={{ width: '1056px', height: '1344px', minWidth: '1056px', minHeight: '1344px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <img src={ASSETS.LOGO} alt="Logo" className="w-32 h-32 mx-auto mb-6 object-contain" />
            <h1 className="text-7xl font-serif text-[#003366] mb-4 uppercase tracking-[0.2em] font-bold">{labels.title}</h1>
            <p className="text-3xl text-yellow-500 font-bold uppercase tracking-widest">{labels.subtitle}</p>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-12">
            <div>
              <p className="text-3xl text-gray-500 italic font-serif">{labels.thisCertifies}</p>
              <h2 className="text-6xl font-bold text-[#003366] border-b-2 border-gray-300 pb-4 inline-block px-12 font-serif">{user.name}</h2>
            </div>
            <div>
              <p className="text-3xl text-gray-500 italic font-serif">{labels.completed}</p>
              <h3 className="text-5xl font-bold text-gray-800 uppercase tracking-wide px-4">{courseName}</h3>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6">
            <img src={qrUrl} className="w-32 h-32" alt="Verify" />
            <div className="flex flex-col items-center">
              <img src={ASSETS.SIGNATURE} className="h-24 object-contain" alt="Sign" />
              <div className="h-0.5 w-80 bg-[#003366] mt-1" />
              <p className="font-bold text-2xl text-[#003366] font-serif">Director: Wanky Massenat</p>
            </div>
            <div className="text-base text-gray-600">
              <p><b>{labels.issueDate}:</b> {completionDate}</p>
              <p><b>{labels.studentId}:</b> {user.accessCode || user.idNumber}</p>
              <p><b>{labels.certId}:</b> {certId}</p>
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-[0.2em]">Official Document • Wanky Academy • wankyacademy.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CertificateGenerator;
