import { Camera, Plus } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { SANS } from '../../lib/tokens';
import { BottomSheet, Divider, GoldBtn } from '../ui/SharedPrimitives';

interface AddTeamModalProps {
  open: boolean;
}

const FIELDS = [
  { id: 'atm-1', label: 'Full Name', placeholder: 'e.g. Diego Reyes', type: 'text' },
  { id: 'atm-2', label: 'Role', placeholder: 'e.g. Maintenance Technician', type: 'text' },
  { id: 'atm-3', label: 'Email Address', placeholder: 'team@skyline.com', type: 'email' },
  { id: 'atm-4', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
  { id: 'atm-5', label: 'Specialty', placeholder: 'e.g. Plumbing & HVAC', type: 'text' },
];

const DEPARTMENTS = ['Facilities', 'Management', 'Security', 'Hospitality', 'Finance'];

export const AddTeamModal = ({ open }: AddTeamModalProps) => {
  const { C, closeModal } = useAppContext();
  return (
    <BottomSheet open={open} onClose={closeModal} title="Add Team Member">
      <div className="p-5 space-y-4">
        <div className="flex flex-col items-center py-4">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mb-3"
            style={{ background: C.goldBg, border: `2px dashed ${C.goldBorder}` }}
          >
            <Camera size={24} style={{ color: C.gold }} />
          </div>
          <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
            Upload photo
          </p>
        </div>
        <Divider color={C.border} />
        {FIELDS.map(field => (
          <div key={field.id}>
            <label
              className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              {field.label}
            </label>
            <input
              type={field.type}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: C.espresso,
                fontFamily: SANS,
                transition: 'background 0.4s, border-color 0.4s',
              }}
            />
          </div>
        ))}
        <div>
          <label
            className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-2"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Department
          </label>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map(dept => (
              <button
                key={dept}
                className="px-3.5 py-2 rounded-full text-xs font-semibold"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
        <GoldBtn
          onClick={closeModal}
          className="w-full py-4 flex items-center justify-center gap-2 mt-2"
        >
          <Plus size={15} />
          <span>Add Team Member</span>
        </GoldBtn>
      </div>
    </BottomSheet>
  );
};
AddTeamModal.displayName = 'AddTeamModal';
