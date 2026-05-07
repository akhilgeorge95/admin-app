import { useAppContext } from '../../contexts/AppContext';
import { goldGrad, SANS } from '../../lib/tokens';
import { BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import { useTenants } from '../../api/tenants';
import type { AdminTab } from '../../types/admin';

interface FiltersModalProps {
  open: boolean;
  activeTab: AdminTab;
  filterStatus: string;
  setFilterStatus: (s: string) => void;
  filterPriority: string;
  setFilterPriority: (s: string) => void;
  filterProperty: string;
  setFilterProperty: (s: string) => void;
}

export const FiltersModal = ({
  open,
  activeTab,
  filterStatus,
  setFilterStatus,
  filterPriority,
  setFilterPriority,
  filterProperty,
  setFilterProperty,
}: FiltersModalProps) => {
  const { C, closeModal } = useAppContext();
  const { data: TENANTS = [] } = useTenants({ enabled: open });
  return (
    <BottomSheet open={open} onClose={closeModal} title="Filter & Sort">
      <div className="p-5 space-y-5">
        {activeTab === 'tenants' && (
          <div>
            <p
              className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Tenant Status
            </p>
            <div className="flex flex-wrap gap-2">
              {['All', 'Current', 'Late', 'Delinquent', 'Vacating'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className="px-4 py-2 rounded-full text-xs font-semibold"
                  style={
                    filterStatus === s
                      ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                      : {
                          background: C.card,
                          color: C.umber,
                          border: `1px solid ${C.border}`,
                          fontFamily: SANS,
                          transition: 'background 0.4s',
                        }
                  }
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-5">
              <p
                className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                Property
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', ...Array.from(new Set(TENANTS.map(t => t.property)))].map(prop => (
                  <button
                    key={prop}
                    onClick={() => setFilterProperty(prop)}
                    className="px-4 py-2 rounded-full text-xs font-semibold"
                    style={
                      filterProperty === prop
                        ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                        : {
                            background: C.card,
                            color: C.umber,
                            border: `1px solid ${C.border}`,
                            fontFamily: SANS,
                            transition: 'background 0.4s',
                          }
                    }
                  >
                    {prop === 'All' ? 'All Properties' : prop}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'maintenance' && (
          <div className="space-y-5">
            <div>
              <p
                className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                Request Status
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', 'Open', 'In Progress', 'Escalated', 'Resolved'].map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterStatus(s)}
                    className="px-4 py-2 rounded-full text-xs font-semibold"
                    style={
                      filterStatus === s
                        ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                        : {
                            background: C.card,
                            color: C.umber,
                            border: `1px solid ${C.border}`,
                            fontFamily: SANS,
                            transition: 'background 0.4s',
                          }
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p
                className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                Priority
              </p>
              <div className="flex flex-wrap gap-2">
                {['All', 'High', 'Medium', 'Low'].map(p => (
                  <button
                    key={p}
                    onClick={() => setFilterPriority(p)}
                    className="px-4 py-2 rounded-full text-xs font-semibold"
                    style={
                      filterPriority === p
                        ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                        : {
                            background: C.card,
                            color: C.umber,
                            border: `1px solid ${C.border}`,
                            fontFamily: SANS,
                            transition: 'background 0.4s',
                          }
                    }
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        <GoldBtn
          onClick={closeModal}
          className="w-full py-3.5 flex items-center justify-center gap-2"
        >
          <span>Apply Filters</span>
        </GoldBtn>
        <button
          onClick={() => {
            setFilterStatus('All');
            setFilterPriority('All');
            setFilterProperty('All');
            closeModal();
          }}
          className="w-full py-3 rounded-xl text-sm font-medium"
          style={{
            background: C.elevated,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'color 0.4s',
          }}
        >
          Clear All
        </button>
      </div>
    </BottomSheet>
  );
};
FiltersModal.displayName = 'FiltersModal';
