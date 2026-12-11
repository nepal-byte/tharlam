import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import ConfirmDialog from '../components/ConfirmDialog';
import { classList, sections } from '../lib/content';
import {
  fetchStudents,
  saveStudent as saveStudentDb,
  softDeleteStudent,
  useSchoolSettings,
  type AdminStudent,
} from '../lib/contentDb';
import { toLocalDateString } from '../../../shared/date';
import { downloadCsv, escapeHtml, printHtml } from '../lib/export';

import { Download, Plus, Search, Filter, Eye, Edit3, Trash2, X } from 'lucide-react';

type Student = AdminStudent;

export default function StudentDetails() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [classFilter, setClassFilter] = useState('All');
  const [sectionFilter, setSectionFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [exportNotice, setExportNotice] = useState('');
  const settings = useSchoolSettings();

  useEffect(() => {
    let mounted = true;
    fetchStudents()
      .then((s) => { if (mounted) setStudents(s); })
      .catch((err) => console.error('Could not load students:', err));
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') ?? '');
  }, [searchParams]);

  const filtered = students.filter(s => {
    const term = searchTerm.trim().toLowerCase();
    const matchSearch = !term ||
      s.name.toLowerCase().includes(term) ||
      s.rollNo.toLowerCase().includes(term) ||
      s.parentName.toLowerCase().includes(term);
    const matchClass = classFilter === 'All' || s.class === classFilter;
    const matchSection = sectionFilter === 'All' || s.section === sectionFilter;
    return matchSearch && matchClass && matchSection;
  });

  const getGradeColor = (grade: string) => {
    if (!grade) return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400';
    if (grade.startsWith('A')) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
    if (grade.startsWith('B')) return 'bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-200';
    if (grade.startsWith('C')) return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  };

  const handleDelete = async () => {
    if (!studentToDelete) return;
    try {
      await softDeleteStudent(studentToDelete.id);
      setStudents(await fetchStudents());
    } catch (err) {
      console.error('Could not delete student:', err);
    }
    if (selectedStudent?.id === studentToDelete.id) setSelectedStudent(null);
    setStudentToDelete(null);
  };

  const handleExport = () => {
    if (filtered.length === 0) {
      setExportNotice('There are no students matching the current filters to export.');
      window.setTimeout(() => setExportNotice(''), 4000);
      return;
    }
    downloadCsv(
      'students',
      ['Roll No', 'Full Name', 'Class', 'Section', 'Date of Birth', 'Gender', 'Parent/Guardian', 'Contact', 'Address', 'Grade', 'Admission Date'],
      filtered.map(s => [
        s.rollNo, s.name, s.class, s.section, s.dob, s.gender,
        s.parentName, s.parentContact, s.address, s.grade, s.admissionDate,
      ]),
    );
    setExportNotice(`Exported ${filtered.length} student record${filtered.length === 1 ? '' : 's'} to CSV.`);
    window.setTimeout(() => setExportNotice(''), 4000);
  };

  const handlePrint = (student: Student) => {
    const rows: [string, string][] = [
      ['Full Name', student.name],
      ['Roll Number', student.rollNo],
      ['Class & Section', `Class ${student.class}-${student.section}`],
      ['Date of Birth', student.dob],
      ['Gender', student.gender],
      ['Grade', student.grade || '—'],
      ['Parent/Guardian', student.parentName],
      ['Contact Number', student.parentContact],
      ['Address', student.address],
      ['Admission Date', student.admissionDate],
    ];

    const body = `
      <div class="header">
        <div class="avatar">${escapeHtml(student.avatar)}</div>
        <h1>${escapeHtml(student.name)}</h1>
        <p class="muted">${escapeHtml(settings.schoolName)} • ${escapeHtml(settings.schoolAddress)}</p>
        <p class="muted">Student Report • ${escapeHtml(student.rollNo)}</p>
      </div>
      <h2>Student Information</h2>
      <table>
        ${rows.map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join('')}
      </table>`;

    const opened = printHtml(`${student.name} — Student Report`, body);
    if (!opened) {
      setExportNotice('Please allow pop-ups in your browser to print the student report.');
      window.setTimeout(() => setExportNotice(''), 5000);
    }
  };

  const suggestedRollNo = (() => {
    const highest = students.reduce((max, student) => {
      const match = student.rollNo.match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
    return `TMS-${new Date().getFullYear()}-${String(highest + 1).padStart(3, '0')}`;
  })();

  const saveStudent = async (data: Partial<Student>) => {
    try {
      if (editingStudent) {
        await saveStudentDb({ ...(data as Omit<Student, 'id'>), id: editingStudent.id });
        setSelectedStudent(current =>
          current && current.id === editingStudent.id ? { ...current, ...data } : current,
        );
      } else {
        await saveStudentDb(data as Omit<Student, 'id'>);
      }
      setStudents(await fetchStudents());
    } catch (err) {
      console.error('Could not save student:', err);
    }
    setShowAddModal(false);
    setEditingStudent(null);
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Students' }]} />

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Student Management</h1>
          <p className="page-subtitle">View and manage all student records organized by class</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="btn btn-secondary"
          >
            <Download size={16} strokeWidth={1.75} />
            EXPORT
          </button>
          <button
            onClick={() => {
              setEditingStudent(null);
              setShowAddModal(true);
            }}
            className="btn btn-primary"
          >
            <Plus size={16} strokeWidth={1.75} />
            ADD STUDENT
          </button>
        </div>
      </div>

      {exportNotice && (
        <div className="alert alert-info mb-4">
          <p className="text-sm font-medium text-primary">{exportNotice}</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="card p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-black dark:text-white">{students.length}</p>
          <p className="text-xs text-body mt-0.5">Total Students</p>
        </div>
        <div className="card p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-black dark:text-white">{new Set(students.map(s => s.class)).size}</p>
          <p className="text-xs text-body mt-0.5">Classes</p>
        </div>
        <div className="card p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-black dark:text-white">{students.filter(s => String(s.grade ?? '').startsWith('A')).length}</p>
          <p className="text-xs text-body mt-0.5">Grade A Students</p>
        </div>
        <div className="card p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-black dark:text-white">{filtered.length}</p>
          <p className="text-xs text-body mt-0.5">Showing</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row gap-3 p-3 sm:p-4 border-b border-border dark:border-graydark">
          <div className="relative flex-1">
            <Search size={18} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-bodydark" />
            <input
              type="search"
              placeholder="Search by name, roll number, or parent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={16} strokeWidth={1.75} className="text-bodydark" />
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="text-sm min-w-[120px]"
            >
              <option value="All">All Classes</option>
              {classList.map(c => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="text-sm min-w-[100px]"
            >
              <option value="All">All Sections</option>
              {sections.map(s => (
                <option key={s} value={s}>Section {s}</option>
              ))}
            </select>
            {(searchTerm || classFilter !== 'All' || sectionFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setClassFilter('All');
                  setSectionFilter('All');
                }}
                className="btn btn-ghost btn-sm"
              >
                <X size={12} strokeWidth={1.75} /> CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto -mx-3 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-[800px] sm:min-w-full w-full text-left table-hover">
            <thead>
              <tr className="bg-gray/50 dark:bg-boxdark-2/50">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Roll No.</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Student</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden md:table-cell">Class</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden lg:table-cell">Parent/Guardian</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden xl:table-cell">Contact</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Grade</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border dark:divide-graydark">
              {filtered.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-gray/50 dark:hover:bg-boxdark-2/50 cursor-pointer"
                  onClick={() => setSelectedStudent(student)}
                >
                  <td className="px-5 py-4">
                    <span className="text-sm font-mono font-medium text-primary">{student.rollNo}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary/20 to-primary-light/20 flex items-center justify-center text-primary font-semibold text-xs">
                        {student.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black dark:text-white">{student.name}</p>
                        <p className="text-xs text-body">{student.gender} • DOB: {student.dob}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="text-sm text-black dark:text-white">Class {student.class}</span>
                    <span className="text-xs text-body ml-1">-{student.section}</span>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <p className="text-sm text-black dark:text-white">{student.parentName}</p>
                    <p className="text-xs text-body">{student.address}</p>
                  </td>
                  <td className="px-5 py-4 hidden xl:table-cell">
                    <span className="text-sm text-body">{student.parentContact}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`badge ${getGradeColor(student.grade)}`}>
                      {student.grade || '—'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}
                        className="icon-btn"
                        title="View"
                      >
                        <Eye size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingStudent(student);
                          setSelectedStudent(null);
                        }}
                        className="icon-btn icon-btn-edit"
                        title="Edit"
                      >
                        <Edit3 size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setStudentToDelete(student); }}
                        className="icon-btn icon-btn-danger"
                        title="Delete"
                      >
                        <Trash2 size={16} strokeWidth={1.75} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <p className="text-body">No students found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedStudent(null)}>
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-boxdark shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="card-header bg-gradient-to-r from-primary/5 to-primary-light/5">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {selectedStudent.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black dark:text-white">{selectedStudent.name}</h3>
                  <p className="text-sm font-mono font-medium text-primary">{selectedStudent.rollNo}</p>
                </div>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="icon-btn">
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-black dark:text-white">PERSONAL INFORMATION</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Full Name</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Roll Number</span>
                      <span className="text-sm font-mono font-medium text-primary">{selectedStudent.rollNo}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Class & Section</span>
                      <span className="text-sm font-medium text-black dark:text-white">Class {selectedStudent.class}-{selectedStudent.section}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Date of Birth</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.dob}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Gender</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.gender}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-sm text-body">Grade</span>
                      <span className={`badge ${getGradeColor(selectedStudent.grade)}`}>{selectedStudent.grade || '—'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-black dark:text-white">PARENT & CONTACT</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Parent/Guardian</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.parentName}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Contact Number</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.parentContact}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50 dark:border-graydark/50">
                      <span className="text-sm text-body">Address</span>
                      <span className="text-sm font-medium text-black dark:text-white text-right max-w-[180px]">{selectedStudent.address}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-sm text-body">Admission Date</span>
                      <span className="text-sm font-medium text-black dark:text-white">{selectedStudent.admissionDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-footer justify-end">
              <button
                onClick={() => setStudentToDelete(selectedStudent)}
                className="btn btn-danger"
              >
                <Trash2 size={16} strokeWidth={1.75} />
                DELETE
              </button>
              <button
                onClick={() => {
                  setEditingStudent(selectedStudent);
                  setSelectedStudent(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-body hover:text-black dark:hover:text-white rounded-lg hover:bg-gray dark:hover:bg-boxdark-2"
              >
                <Edit3 size={16} strokeWidth={1.75} />
                EDIT
              </button>
              <button
                onClick={() => handlePrint(selectedStudent)}
                className="btn btn-primary"
              >
                PRINT REPORT
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Student Modal */}
      {(showAddModal || editingStudent) && (
        <StudentFormModal
          key={editingStudent ? `edit-${editingStudent.id}` : 'new'}
          student={editingStudent}
          suggestedRollNo={suggestedRollNo}
          existingRollNos={students
            .filter(s => s.id !== editingStudent?.id)
            .map(s => s.rollNo)}
          onClose={() => { setShowAddModal(false); setEditingStudent(null); }}
          onSave={saveStudent}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(studentToDelete)}
        title="Delete Student?"
        message={
          studentToDelete
            ? `${studentToDelete.name} (${studentToDelete.rollNo}) will be permanently removed. This action cannot be undone.`
            : ''
        }
        confirmLabel="DELETE"
        onConfirm={handleDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </div>
  );
}

// Student Form Modal Component
function StudentFormModal({ student, suggestedRollNo, existingRollNos, onClose, onSave }: {
  student: Student | null;
  suggestedRollNo: string;
  existingRollNos: string[];
  onClose: () => void;
  onSave: (data: Partial<Student>) => void;
}) {
  const [formData, setFormData] = useState<Partial<Student>>(student || {
    name: '', rollNo: suggestedRollNo, class: '', section: '', dob: '', gender: '',
    parentName: '', parentContact: '', address: '', grade: '',
    admissionDate: toLocalDateString(), avatar: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed: Partial<Student> = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [
        key,
        typeof value === 'string' ? value.trim() : value,
      ]),
    ) as Partial<Student>;

    if (!trimmed.name || !trimmed.rollNo) {
      setError('Name and roll number are required.');
      return;
    }
    if (existingRollNos.some(roll => roll.toLowerCase() === trimmed.rollNo!.toLowerCase())) {
      setError(`Roll number "${trimmed.rollNo}" is already assigned to another student.`);
      return;
    }

    const avatar = trimmed.name
      ? trimmed.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : '';
    onSave({ ...trimmed, avatar });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-boxdark shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="card-header">
            <h3 className="text-lg font-bold text-black dark:text-white">
              {student ? 'Edit Student' : 'Add New Student'}
            </h3>
            <button type="button" onClick={onClose} className="icon-btn">
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
          <div className="p-6 space-y-6">
            {error && (
              <div className="alert alert-danger mb-4">
                {error}
              </div>
            )}
            <div>
              <h4 className="text-sm font-semibold text-black dark:text-white mb-3">PERSONAL INFORMATION</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Full Name *</label>
                  <input type="text" required value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Enter student name" className="w-full text-sm" />
                </div>
                <div>
                  <label className="field-label">Roll Number *</label>
                  <input type="text" required value={formData.rollNo || ''} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} placeholder="TMS-2024-XXX" className="w-full text-sm" />
                </div>
                <div>
                  <label className="field-label">Date of Birth *</label>
                  <input type="date" required value={formData.dob || ''} onChange={(e) => setFormData({...formData, dob: e.target.value})} className="w-full text-sm" />
                </div>
                <div>
                  <label className="field-label">Gender *</label>
                  <select required value={formData.gender || ''} onChange={(e) => setFormData({...formData, gender: e.target.value})} className="w-full text-sm">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">Class *</label>
                  <select required value={formData.class || ''} onChange={(e) => setFormData({...formData, class: e.target.value})} className="w-full text-sm">
                    <option value="">Select Class</option>
                    {classList.map(c => <option key={c} value={c}>Class {c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="field-label">Section *</label>
                  <select required value={formData.section || ''} onChange={(e) => setFormData({...formData, section: e.target.value})} className="w-full text-sm">
                    <option value="">Select Section</option>
                    {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="field-label">Grade</label>
                  <input type="text" value={formData.grade || ''} onChange={(e) => setFormData({...formData, grade: e.target.value.toUpperCase()})} placeholder="A+, A, B+, etc." className="w-full text-sm" />
                </div>
                <div>
                  <label className="field-label">Admission Date</label>
                  <input type="date" value={formData.admissionDate || ''} onChange={(e) => setFormData({...formData, admissionDate: e.target.value})} className="w-full text-sm" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-black dark:text-white mb-3">PARENT/GUARDIAN DETAILS</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Parent Name *</label>
                  <input type="text" required value={formData.parentName || ''} onChange={(e) => setFormData({...formData, parentName: e.target.value})} placeholder="Enter parent/guardian name" className="w-full text-sm" />
                </div>
                <div>
                  <label className="field-label">Contact Number *</label>
                  <input type="tel" required value={formData.parentContact || ''} onChange={(e) => setFormData({...formData, parentContact: e.target.value})} placeholder="+977-XXXXXXXXXX" className="w-full text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">Address *</label>
                  <input type="text" required value={formData.address || ''} onChange={(e) => setFormData({...formData, address: e.target.value})} placeholder="Enter full address" className="w-full text-sm" />
                </div>
              </div>
            </div>
          </div>
          <div className="card-footer justify-end">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              CANCEL
            </button>
            <button type="submit" className="btn btn-primary">
              {student ? 'UPDATE STUDENT' : 'SAVE STUDENT'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
