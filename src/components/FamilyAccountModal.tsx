import React, { useState } from 'react';
import { PRIMARY_GRADE_META } from '../data/primaryGradesCurriculum';
import { getDeviceLabel, getOrCreateDeviceId } from '../lib/firebase';
import type { AgeGroup, ChildProfile, PrimaryGrade } from '../types/quest';

interface FamilyAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  childrenProfiles: ChildProfile[];
  activeChildId: string;
  onSelectChild: (childId: string) => void;
  onRenameChild: (childId: string, newName: string) => void;
  onAddChild: (
    name: string,
    ageGroup: AgeGroup,
    primaryGrade: PrimaryGrade,
    avatarColor: string
  ) => void;
  onUpdateChildMode: (
    childId: string,
    ageGroup: AgeGroup,
    primaryGrade: PrimaryGrade
  ) => void;
  onDeleteChild: (childId: string) => void;
}

const AVATAR_COLORS = [
  { label: 'Violet', cls: 'bg-land-number' },
  { label: 'Ocean', cls: 'bg-land-plus' },
  { label: 'Forest', cls: 'bg-land-times' },
  { label: 'Coral', cls: 'bg-[#FF6B6B]' },
  { label: 'Gold', cls: 'bg-[#F59E0B]' },
  { label: 'Berry', cls: 'bg-[#EC4899]' },
];

export const FamilyAccountModal: React.FC<FamilyAccountModalProps> = ({
  isOpen,
  onClose,
  childrenProfiles,
  activeChildId,
  onSelectChild,
  onRenameChild,
  onAddChild,
  onUpdateChildMode,
  onDeleteChild,
}) => {
  const [newName, setNewName] = useState('');
  const [newAgeGroup, setNewAgeGroup] = useState<AgeGroup>('primary');
  const [newPrimaryGrade, setNewPrimaryGrade] = useState<PrimaryGrade>(1);
  const [newColor, setNewColor] = useState(AVATAR_COLORS[3].cls);
  const [showAddForm, setShowAddForm] = useState(false);

  const [editingChildId, setEditingChildId] = useState<string | null>(null);
  const [editingNameValue, setEditingNameValue] = useState('');

  const [copiedDeviceId, setCopiedDeviceId] = useState(false);
  const currentDeviceId = getOrCreateDeviceId();
  const currentDeviceLabel = getDeviceLabel();

  if (!isOpen) return null;

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddChild(trimmed.slice(0, 40), newAgeGroup, newPrimaryGrade, newColor);
    setNewName('');
    setShowAddForm(false);
  };

  const handleSaveRename = (e: React.FormEvent, childId: string) => {
    e.preventDefault();
    const trimmed = editingNameValue.trim().slice(0, 40);
    if (!trimmed) return;
    onRenameChild(childId, trimmed);
    setEditingChildId(null);
    setEditingNameValue('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-4 overflow-y-auto"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="family-modal-title"
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto my-auto rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline p-4 sm:p-6 shadow-xl flex flex-col gap-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                face
              </span>
            </div>
            <div>
              <h2
                id="family-modal-title"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                Learner Profiles
              </h2>
              <p className="text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Set your child&apos;s name, switch age groups, or add siblings — no login needed.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close learner profiles"
            className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Child Profiles Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Who is Playing? ({childrenProfiles.length})
            </h3>
            {!showAddForm && (
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-2 border-light-primary dark:border-dark-primary font-label text-xs sm:text-sm"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  person_add
                </span>
                <span>Add Learner</span>
              </button>
            )}
          </div>

          {/* Add Child Form */}
          {showAddForm && (
            <form
              onSubmit={handleCreateChild}
              className="p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-primary dark:border-dark-primary flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  New Learner Profile
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant underline"
                >
                  Cancel
                </button>
              </div>

              <div>
                <label
                  htmlFor="child-name-input"
                  className="block text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1"
                >
                  Child&apos;s Name
                </label>
                <input
                  id="child-name-input"
                  type="text"
                  required
                  maxLength={40}
                  placeholder="e.g. Tobi, Zuri, Daniel"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-base font-body"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setNewAgeGroup('nursery')}
                  className={`min-h-[44px] px-2.5 py-2 rounded-lg border-2 font-label text-xs sm:text-sm ${
                    newAgeGroup === 'nursery'
                      ? 'bg-[#FF6B6B] text-white border-[#D94848]'
                      : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline'
                  }`}
                >
                  Age 3–5
                </button>
                {([1, 2, 3] as PrimaryGrade[]).map((grade) => {
                  const meta = PRIMARY_GRADE_META[grade];
                  const isSelected = newAgeGroup === 'primary' && newPrimaryGrade === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => {
                        setNewAgeGroup('primary');
                        setNewPrimaryGrade(grade);
                      }}
                      className={`min-h-[44px] px-2.5 py-2 rounded-lg border-2 font-label text-xs sm:text-sm ${
                        isSelected
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge'
                          : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline'
                      }`}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c.cls}
                      type="button"
                      onClick={() => setNewColor(c.cls)}
                      aria-label={`Select ${c.label} badge`}
                      className={`w-8 h-8 rounded-full ${c.cls} border-2 ${
                        newColor === c.cls
                          ? 'border-light-on-surface dark:border-white scale-110'
                          : 'border-transparent opacity-75'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-md"
                >
                  Save Profile
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-col gap-2.5">
            {childrenProfiles.map((child) => {
              const isActive = child.id === activeChildId;
              const isEditingThis = editingChildId === child.id;
              const primaryStars = Object.values(child.progress.levelStars).reduce(
                (a, b) => a + b,
                0
              );
              const nurseryStars = Object.values(child.progress.nurseryStars).reduce(
                (a, b) => a + b,
                0
              );

              return (
                <div
                  key={child.id}
                  className={`p-3 rounded-xl border-2 flex flex-col gap-3 ${
                    isActive
                      ? 'bg-light-primary-container/60 dark:bg-dark-primary-container/60 border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectChild(child.id);
                        onClose();
                      }}
                      className="flex items-center gap-3 text-left flex-1 min-w-0"
                    >
                      <div
                        className={`w-11 h-11 rounded-full ${child.avatarColor} text-white font-display text-lg flex items-center justify-center shrink-0 border-2 border-white shadow-xs`}
                      >
                        {child.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate flex items-center gap-2">
                          <span className="truncate">{child.name}</span>
                          {isActive && (
                            <span className="text-xs font-label px-2 py-0.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0">
                              Playing
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {child.ageGroup === 'nursery'
                            ? 'Age 3–5'
                            : PRIMARY_GRADE_META[child.primaryGrade ?? 3].label}{' '}
                          • {primaryStars + nurseryStars} stars • {child.progress.collectedBricks.length} bricks
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center justify-between sm:justify-end gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingChildId(isEditingThis ? null : child.id);
                          setEditingNameValue(child.name);
                        }}
                        className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline text-xs font-label text-light-on-surface dark:text-dark-on-surface"
                      >
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                          edit
                        </span>
                        <span>Rename</span>
                      </button>

                      {childrenProfiles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteChild(child.id)}
                          aria-label={`Remove ${child.name}`}
                          className="w-9 h-9 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline text-error flex items-center justify-center shrink-0"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inline Rename Input */}
                  {isEditingThis && (
                    <form
                      onSubmit={(e) => handleSaveRename(e, child.id)}
                      className="flex items-center gap-2 pt-2 border-t border-light-outline/60 dark:border-dark-outline/60"
                    >
                      <input
                        type="text"
                        required
                        maxLength={40}
                        value={editingNameValue}
                        onChange={(e) => setEditingNameValue(e.target.value)}
                        placeholder="Enter child's name"
                        className="flex-1 min-h-[40px] px-3 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                      />
                      <button
                        type="submit"
                        className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-xs"
                      >
                        Save Name
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingChildId(null)}
                        className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        Cancel
                      </button>
                    </form>
                  )}

                  {/* Age Group Selector */}
                  <div
                    role="group"
                    aria-label={`Set age group for ${child.name}`}
                    className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateChildMode(child.id, 'nursery', child.primaryGrade ?? 3)
                      }
                      className={`min-h-[36px] px-2 py-1 rounded-md text-xs font-label ${
                        child.ageGroup === 'nursery'
                          ? 'bg-[#FF6B6B] text-white'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      Age 3–5
                    </button>
                    {([1, 2, 3] as PrimaryGrade[]).map((grade) => {
                      const isGradeSelected =
                        child.ageGroup === 'primary' && (child.primaryGrade ?? 3) === grade;
                      return (
                        <button
                          key={grade}
                          type="button"
                          onClick={() => onUpdateChildMode(child.id, 'primary', grade)}
                          className={`min-h-[36px] px-2 py-1 rounded-md text-xs font-label ${
                            isGradeSelected
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {PRIMARY_GRADE_META[grade].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Browser Device ID Helper */}
        <section className="p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="font-label text-xs text-light-on-surface dark:text-dark-on-surface">
              This Browser&apos;s Device ID ({currentDeviceLabel})
            </p>
            <p className="text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {currentDeviceId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (navigator.clipboard?.writeText) {
                void navigator.clipboard.writeText(currentDeviceId).then(() => {
                  setCopiedDeviceId(true);
                  window.setTimeout(() => setCopiedDeviceId(false), 2000);
                });
              }
            }}
            className="inline-flex items-center justify-center gap-1 min-h-[36px] px-3 py-1 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline font-label text-xs text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              {copiedDeviceId ? 'check' : 'content_copy'}
            </span>
            <span>{copiedDeviceId ? 'Copied!' : 'Copy Device ID'}</span>
          </button>
        </section>
      </div>
    </div>
  );
};
