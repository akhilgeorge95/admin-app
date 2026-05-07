import { Camera, Plus } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { SANS } from '../../lib/tokens';
import { BottomSheet, Divider, GoldBtn } from '../ui/SharedPrimitives';

interface AddTenantModalProps {
  open: boolean;
}

const FIELDS = [
  { id: 'at-1', label: 'Full Name', placeholder: 'e.g. Sarah Jenkins', type: 'text' },
  { id: 'at-2', label: 'Email Address', placeholder: 'tenant@email.com', type: 'email' },
  { id: 'at-3', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
  { id: 'at-4', label: 'Unit', placeholder: 'e.g. Unit 402', type: 'text' },
  { id: 'at-5', label: 'Monthly Rent', placeholder: 'e.g. AED 4,200', type: 'text' },
  {
    id: 'at-6',
    label: 'Emergency Contact',
    placeholder: 'Contact name & number',
    type: 'text',
  },
];

export const AddTenantModal = ({ open }: AddTenantModalProps) => {
  const { C, closeModal } = useAppContext();
  return (
    <BottomSheet open={open} onClose={closeModal} title="Add New Tenant">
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
            className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Lease Period
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              placeholder="Start date"
              className="flex-1 px-3 py-3 rounded-xl text-sm outline-none"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: C.espresso,
                fontFamily: SANS,
              }}
            />
            <input
              type="date"
              placeholder="End date"
              className="flex-1 px-3 py-3 rounded-xl text-sm outline-none"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: C.espresso,
                fontFamily: SANS,
              }}
            />
          </div>
        </div>
        <GoldBtn
          onClick={closeModal}
          className="w-full py-4 flex items-center justify-center gap-2 mt-2"
        >
          <Plus size={15} />
          <span>Add Tenant</span>
        </GoldBtn>
      </div>
    </BottomSheet>
  );
};
AddTenantModal.displayName = 'AddTenantModal';
