import { AlertCircle, CreditCard, Wrench, Users, UserCheck } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SANS } from '../../lib/tokens';
import { BottomSheet } from '../ui/SharedPrimitives';
import { useNotifications, type AdminNotification } from '../../api/notifications';

interface NotificationsModalProps {
  open: boolean;
}

export const NotificationsModal = ({ open }: NotificationsModalProps) => {
  const { C, closeModal } = useAppContext();
  const { cardStyle } = useStyleHelpers();
  const { data: ADMIN_NOTIFICATIONS = [] } = useNotifications({ enabled: open });
  const notifColors: Record<
    AdminNotification['type'],
    { color: string; bg: string; icon: React.ReactNode }
  > = {
    alert: { color: C.roseText, bg: C.roseBg, icon: <AlertCircle size={14} /> },
    payment: { color: C.emeraldText, bg: C.emeraldBg, icon: <CreditCard size={14} /> },
    maintenance: { color: C.amberText, bg: C.amberBg, icon: <Wrench size={14} /> },
    team: { color: C.violetText, bg: C.violetBg, icon: <Users size={14} /> },
    tenant: { color: C.skyText, bg: C.skyBg, icon: <UserCheck size={14} /> },
  };
  return (
    <BottomSheet open={open} onClose={closeModal} title="Notifications">
      <div className="p-5 space-y-3">
        {ADMIN_NOTIFICATIONS.map(notif => {
          const nc = notifColors[notif.type];
          return (
            <div
              key={notif.id}
              className="rounded-2xl p-4"
              style={
                notif.read
                  ? cardStyle
                  : {
                      background: C.goldBg,
                      border: `1px solid ${C.goldBorder}`,
                      transition: 'background 0.4s',
                    }
              }
            >
              <div className="flex items-center gap-3">
                <div
                  className="p-2 rounded-xl flex-shrink-0"
                  style={{ background: nc.bg, color: nc.color }}
                >
                  {nc.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className="text-sm font-semibold leading-snug"
                      style={{ color: C.espresso, fontFamily: SANS, transition: 'color 0.4s' }}
                    >
                      {notif.title}
                    </p>
                    {!notif.read && (
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                        style={{ background: C.gold }}
                      />
                    )}
                  </div>
                  <p
                    className="text-[11px] mt-1 leading-relaxed"
                    style={{ color: C.sienna, fontFamily: SANS }}
                  >
                    {notif.description}
                  </p>
                  <p
                    className="text-[10px] mt-1.5 font-medium"
                    style={{ color: C.sienna, opacity: 0.6, fontFamily: SANS }}
                  >
                    {notif.time}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BottomSheet>
  );
};
NotificationsModal.displayName = 'NotificationsModal';
