import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface StudentData {
  full_name: string;
  nickname: string;
  date_of_birth: string;
  gender: string;
  address: string;
  previous_education: string;
}

interface ParentData {
  father_name: string;
  father_occupation: string;
  father_phone: string;
  mother_name: string;
  mother_occupation: string;
  mother_phone: string;
  guardian_email: string;
}

interface DocumentData {
  birth_certificate: File | null;
  family_card: File | null;
  photo: File | null;
}

export default function AdmissionPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [studentData, setStudentData] = useState<StudentData>({
    full_name: '',
    nickname: '',
    date_of_birth: '',
    gender: '',
    address: '',
    previous_education: '',
  });

  const [parentData, setParentData] = useState<ParentData>({
    father_name: '',
    father_occupation: '',
    father_phone: '',
    mother_name: '',
    mother_occupation: '',
    mother_phone: '',
    guardian_email: '',
  });

  const [documentData, setDocumentData] = useState<DocumentData>({
    birth_certificate: null,
    family_card: null,
    photo: null,
  });

  const steps = [
    { number: 1, title: 'Data Siswa' },
    { number: 2, title: 'Data Orang Tua' },
    { number: 3, title: 'Upload Dokumen' },
  ];

  const validateStep1 = () => {
    return (
      studentData.full_name &&
      studentData.date_of_birth &&
      studentData.gender &&
      studentData.address
    );
  };

  const validateStep2 = () => {
    return (
      parentData.father_name &&
      parentData.mother_name &&
      parentData.guardian_email
    );
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateStep1()) {
      alert('Mohon lengkapi data siswa yang wajib diisi');
      return;
    }
    if (currentStep === 2 && !validateStep2()) {
      alert('Mohon lengkapi data orang tua yang wajib diisi');
      return;
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      const { data: student, error: studentError } = await supabase
        .from('students')
        .insert([studentData])
        .select()
        .single();

      if (studentError) throw studentError;

      const { data: parent, error: parentError } = await supabase
        .from('parents')
        .insert([{ ...parentData, student_id: student.id }])
        .select()
        .single();

      if (parentError) throw parentError;

      await supabase.from('admissions').insert([
        {
          student_id: student.id,
          parent_id: parent.id,
          admission_year: new Date().getFullYear(),
          program_type: 'Tahfidz Al-Qur\'an',
          status: 'pending',
        },
      ]);

      setSuccess(true);
    } catch (error) {
      console.error('Error submitting admission:', error);
      alert('Terjadi kesalahan saat mengirim pendaftaran. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-[#1B2B1A] mb-4">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Terima kasih telah mendaftar. Tim kami akan segera menghubungi Anda melalui email{' '}
              <strong>{parentData.guardian_email}</strong> untuk proses selanjutnya.
            </p>
            <button
              onClick={() => (window.location.href = '/')}
              className="bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B2B1A] mb-4">
            Pendaftaran Santri Baru
          </h1>
          <p className="text-gray-600">
            Lengkapi formulir di bawah ini untuk mendaftar sebagai santri baru
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 sm:p-12">
            <div className="flex items-center justify-between mb-12">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                        currentStep >= step.number
                          ? 'bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {currentStep > step.number ? (
                        <Check className="w-6 h-6" />
                      ) : (
                        step.number
                      )}
                    </div>
                    <span
                      className={`text-sm mt-2 font-medium hidden sm:block ${
                        currentStep >= step.number ? 'text-[#1E7A2F]' : 'text-gray-500'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded transition-all ${
                        currentStep > step.number ? 'bg-[#1E7A2F]' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#1B2B1A] mb-6">
                  Data Siswa
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={studentData.full_name}
                      onChange={(e) =>
                        setStudentData({ ...studentData, full_name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                      placeholder="Masukkan nama lengkap"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Panggilan
                    </label>
                    <input
                      type="text"
                      value={studentData.nickname}
                      onChange={(e) =>
                        setStudentData({ ...studentData, nickname: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                      placeholder="Masukkan nama panggilan"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Lahir <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={studentData.date_of_birth}
                      onChange={(e) =>
                        setStudentData({ ...studentData, date_of_birth: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={studentData.gender}
                      onChange={(e) =>
                        setStudentData({ ...studentData, gender: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                      required
                    >
                      <option value="">Pilih jenis kelamin</option>
                      <option value="male">Laki-laki</option>
                      <option value="female">Perempuan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat Lengkap <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={studentData.address}
                    onChange={(e) =>
                      setStudentData({ ...studentData, address: e.target.value })
                    }
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                    placeholder="Masukkan alamat lengkap"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pendidikan Sebelumnya
                  </label>
                  <input
                    type="text"
                    value={studentData.previous_education}
                    onChange={(e) =>
                      setStudentData({
                        ...studentData,
                        previous_education: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                    placeholder="Contoh: SD/MI, SMP/MTs"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#1B2B1A] mb-6">
                  Data Orang Tua / Wali
                </h3>

                <div className="bg-[#FAFBF9] p-6 rounded-xl">
                  <h4 className="font-semibold text-[#1B2B1A] mb-4">Data Ayah</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Ayah <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={parentData.father_name}
                        onChange={(e) =>
                          setParentData({ ...parentData, father_name: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Masukkan nama ayah"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pekerjaan Ayah
                      </label>
                      <input
                        type="text"
                        value={parentData.father_occupation}
                        onChange={(e) =>
                          setParentData({
                            ...parentData,
                            father_occupation: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Masukkan pekerjaan"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        No. Telepon Ayah
                      </label>
                      <input
                        type="tel"
                        value={parentData.father_phone}
                        onChange={(e) =>
                          setParentData({ ...parentData, father_phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Contoh: 081234567890"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAFBF9] p-6 rounded-xl">
                  <h4 className="font-semibold text-[#1B2B1A] mb-4">Data Ibu</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Ibu <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={parentData.mother_name}
                        onChange={(e) =>
                          setParentData({ ...parentData, mother_name: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Masukkan nama ibu"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pekerjaan Ibu
                      </label>
                      <input
                        type="text"
                        value={parentData.mother_occupation}
                        onChange={(e) =>
                          setParentData({
                            ...parentData,
                            mother_occupation: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Masukkan pekerjaan"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        No. Telepon Ibu
                      </label>
                      <input
                        type="tel"
                        value={parentData.mother_phone}
                        onChange={(e) =>
                          setParentData({ ...parentData, mother_phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                        placeholder="Contoh: 081234567890"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Wali <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={parentData.guardian_email}
                    onChange={(e) =>
                      setParentData({ ...parentData, guardian_email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                    placeholder="email@contoh.com"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Email ini akan digunakan untuk komunikasi proses pendaftaran
                  </p>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#1B2B1A] mb-6">
                  Upload Dokumen
                </h3>

                <div className="bg-[#FAFBF9] p-6 rounded-xl space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Upload dokumen dalam format JPG, PNG, atau PDF (Maksimal 2MB per file)
                  </p>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Akta Kelahiran
                    </label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        setDocumentData({
                          ...documentData,
                          birth_certificate: e.target.files?.[0] || null,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kartu Keluarga
                    </label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        setDocumentData({
                          ...documentData,
                          family_card: e.target.files?.[0] || null,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pas Foto 3x4
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setDocumentData({
                          ...documentData,
                          photo: e.target.files?.[0] || null,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F] bg-white"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-[#1B2B1A] mb-2">
                    Konfirmasi Data
                  </h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>
                      <strong>Nama Siswa:</strong> {studentData.full_name}
                    </p>
                    <p>
                      <strong>Tanggal Lahir:</strong> {studentData.date_of_birth}
                    </p>
                    <p>
                      <strong>Nama Ayah:</strong> {parentData.father_name}
                    </p>
                    <p>
                      <strong>Nama Ibu:</strong> {parentData.mother_name}
                    </p>
                    <p>
                      <strong>Email:</strong> {parentData.guardian_email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-12">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  currentStep === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Kembali
              </button>

              {currentStep < 3 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Selanjutnya
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {submitting ? 'Mengirim...' : 'Kirim Pendaftaran'}
                  <Check className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
