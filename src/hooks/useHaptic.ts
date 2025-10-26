// Haptic Feedback Hook

import { useCallback } from 'react';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { usePreferencesStore } from '../stores/preferencesStore';

type HapticType =
  | 'impactLight'
  | 'impactMedium'
  | 'impactHeavy'
  | 'notificationSuccess'
  | 'notificationWarning'
  | 'notificationError'
  | 'selection';

export const useHaptic = () => {
  const hapticEnabled = usePreferencesStore((state) => state.hapticFeedback);

  const trigger = useCallback(
    (type: HapticType = 'impactLight') => {
      if (hapticEnabled) {
        ReactNativeHapticFeedback.trigger(type, {
          enableVibrateFallback: true,
          ignoreAndroidSystemSettings: false,
        });
      }
    },
    [hapticEnabled]
  );

  return { trigger };
};
